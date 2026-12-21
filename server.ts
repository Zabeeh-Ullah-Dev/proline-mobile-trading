import express, { type NextFunction, type Request, type Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import {
  calculateEstimate,
  sanitizePlainString,
  validateAdminStatusUpdate,
  validateBookingInput,
  validatePasswordInput,
  validateReviewInput,
  type DeviceBrand,
  type UrgencyTier,
} from './src/lib/repairLogic.ts';
import {
  createBooking,
  createReview,
  findBookingByCode,
  getAdminCredential,
  getAllBookings,
  getReviews,
  getServices,
  initDatabase,
  setAdminCredentialOnce,
  updateBookingStatus,
} from './server/db.ts';
import {
  checkLoginRateLimit,
  clearFailedLogins,
  hashPassword,
  recordFailedLogin,
  signSessionToken,
  verifyPlainSecret,
  verifyScryptPassword,
  verifySessionToken,
} from './server/auth.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getClientKey(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req.ip || 'local';
}

function requireStaffAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  const token =
    typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : undefined;
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Staff sign-in required.' });
    return;
  }
  next();
}

async function startServer() {
  await initDatabase();

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/services', async (_req, res) => {
    try {
      const services = await getServices();
      res.json({ services });
    } catch {
      res.status(500).json({ error: 'Unable to load repair services.' });
    }
  });

  app.post('/api/diagnostics/estimate', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown>;
      const serviceId = sanitizePlainString(body?.serviceId, 48);
      const brand = body?.brand as DeviceBrand;
      const urgency = body?.urgency as UrgencyTier;
      const deviceModel = sanitizePlainString(body?.deviceModel, 80);

      if (!['iphone', 'samsung', 'pixel', 'other'].includes(brand)) {
        res.status(400).json({ error: 'Invalid device brand.' });
        return;
      }
      if (!['standard', 'express'].includes(urgency)) {
        res.status(400).json({ error: 'Invalid turnaround tier.' });
        return;
      }

      const services = await getServices();
      const service = services.find((s) => s.id === serviceId);
      if (!service) {
        res.status(404).json({ error: 'Selected repair service was not found.' });
        return;
      }

      const estimate = calculateEstimate(service, brand, urgency, deviceModel);
      res.json({ estimate });
    } catch {
      res.status(500).json({ error: 'Unable to calculate estimate.' });
    }
  });

  app.post('/api/bookings', async (req, res) => {
    try {
      const services = await getServices();
      const validation = validateBookingInput(
        req.body,
        services.map((s) => s.id)
      );
      if (!validation.ok) {
        res.status(400).json({ error: validation.error });
        return;
      }
      const booking = await createBooking(validation.data);
      res.status(201).json({ booking });
    } catch {
      res.status(500).json({ error: 'Unable to save booking. Please try again.' });
    }
  });

  app.get('/api/bookings/:code', async (req, res) => {
    try {
      const code = String(req.params.code ?? '').trim().toUpperCase();
      if (!/^PL-\d{4}$/.test(code)) {
        res.status(400).json({ error: 'Enter a booking code formatted like PL-2050.' });
        return;
      }
      const booking = await findBookingByCode(code);
      if (!booking) {
        res.status(404).json({ error: `No repair ticket found for ${code}.` });
        return;
      }
      res.json({ booking });
    } catch {
      res.status(500).json({ error: 'Unable to look up repair status.' });
    }
  });

  app.get('/api/reviews', async (_req, res) => {
    try {
      const reviews = await getReviews();
      res.json({ reviews });
    } catch {
      res.status(500).json({ error: 'Unable to load customer notes.' });
    }
  });

  app.post('/api/reviews', async (req, res) => {
    try {
      const validation = validateReviewInput(req.body);
      if (!validation.ok) {
        res.status(400).json({ error: validation.error });
        return;
      }
      const review = await createReview(validation.data);
      res.status(201).json({ review });
    } catch {
      res.status(500).json({ error: 'Unable to save your review.' });
    }
  });

  // Protected staff authentication & technician board routes
  app.get('/api/admin/status', async (_req, res) => {
    try {
      const envPassword = process.env.ADMIN_PASSWORD?.trim();
      if (envPassword) {
        res.json({ configured: true, source: 'env' });
        return;
      }
      const stored = await getAdminCredential();
      if (stored) {
        res.json({ configured: true, source: 'setup' });
        return;
      }
      res.json({ configured: false, source: 'none' });
    } catch {
      res.status(500).json({ error: 'Unable to check staff panel status.' });
    }
  });

  app.post('/api/admin/setup', async (req, res) => {
    try {
      const envPassword = process.env.ADMIN_PASSWORD?.trim();
      if (envPassword) {
        res.status(409).json({ error: 'Staff password is already managed by server settings.' });
        return;
      }
      const validation = validatePasswordInput((req.body as Record<string, unknown>)?.password);
      if (!validation.ok) {
        res.status(400).json({ error: validation.error });
        return;
      }
      const { salt, hash } = hashPassword(validation.password);
      const saved = await setAdminCredentialOnce(salt, hash);
      if (!saved) {
        res.status(409).json({ error: 'Staff password has already been claimed.' });
        return;
      }
      const token = signSessionToken();
      res.status(201).json({ token });
    } catch {
      res.status(500).json({ error: 'Unable to complete staff setup.' });
    }
  });

  app.post('/api/admin/login', async (req, res) => {
    try {
      const key = getClientKey(req);
      const limit = checkLoginRateLimit(key);
      if (!limit.allowed) {
        res
          .status(429)
          .json({ error: `Too many attempts. Try again in ${limit.retrySeconds} seconds.` });
        return;
      }

      const password = String((req.body as Record<string, unknown>)?.password ?? '').trim();
      if (!password) {
        res.status(400).json({ error: 'Enter the staff password.' });
        return;
      }

      const envPassword = process.env.ADMIN_PASSWORD?.trim();
      let valid = false;

      if (envPassword) {
        valid = verifyPlainSecret(password, envPassword);
      } else {
        const stored = await getAdminCredential();
        if (!stored) {
          res.status(400).json({ error: 'Complete first-time staff password setup first.' });
          return;
        }
        valid = verifyScryptPassword(password, stored.passwordSalt, stored.passwordHash);
      }

      if (!valid) {
        recordFailedLogin(key);
        res.status(401).json({ error: 'Incorrect staff password.' });
        return;
      }

      clearFailedLogins(key);
      res.json({ token: signSessionToken() });
    } catch {
      res.status(500).json({ error: 'Unable to sign in.' });
    }
  });

  app.get('/api/admin/bookings', requireStaffAuth, async (_req, res) => {
    try {
      const bookings = await getAllBookings();
      res.json({ bookings });
    } catch {
      res.status(500).json({ error: 'Unable to load repair queue.' });
    }
  });

  app.patch('/api/admin/bookings/:code', requireStaffAuth, async (req, res) => {
    try {
      const code = String(req.params.code ?? '').trim().toUpperCase();
      if (!/^PL-\d{4}$/.test(code)) {
        res.status(400).json({ error: 'Invalid ticket code format.' });
        return;
      }
      const validation = validateAdminStatusUpdate(req.body);
      if (!validation.ok) {
        res.status(400).json({ error: validation.error });
        return;
      }
      const updated = await updateBookingStatus(
        code,
        validation.status,
        validation.technicianNote
      );
      if (!updated) {
        res.status(404).json({ error: `Ticket ${code} was not found.` });
        return;
      }
      res.json({ booking: updated });
    } catch {
      res.status(500).json({ error: 'Unable to update ticket status.' });
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distPath = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.use((req, res) => {
      if (req.method === 'GET' || req.method === 'HEAD') {
        res.sendFile(path.join(distPath, 'index.html'));
        return;
      }
      res.status(404).end();
    });
  }

  const port = Number(process.env.PORT) || 3000;
  const host = '0.0.0.0';
  app.listen(port, host, () => {
    console.log(`Proline Mobile Trading listening at http://${host}:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
