import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import mongoose from 'mongoose';
import {
  DEFAULT_SERVICES,
  calculateEstimate,
  computeWarrantyExpiry,
  generateBookingCode,
  maskPhone,
  type BookingInput,
  type BookingRecord,
  type BookingStatus,
  type RepairService,
  type ReviewInput,
  type ReviewRecord,
} from '../src/lib/repairLogic.ts';
import { AdminConfigModel, BookingModel, ReviewModel, ServiceModel } from './models.ts';

interface StoredAdminCredential {
  passwordSalt: string;
  passwordHash: string;
}

interface LocalStoreData {
  services: RepairService[];
  bookings: BookingRecord[];
  reviews: ReviewRecord[];
  adminCredential?: StoredAdminCredential | null;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'proline-db.json');

// Sample internal ticket entries used solely to demonstrate the live tracking flow
const SEED_BOOKINGS: BookingRecord[] = [
  {
    _id: 'seed-booking-2050',
    code: 'PL-2050',
    customerName: 'Sample Ticket',
    phoneMasked: '••• 0001',
    deviceModel: 'iPhone 15 Pro',
    brand: 'iphone',
    serviceId: 'oled-display',
    serviceTitle: 'Screen Replacement',
    urgency: 'express',
    estimateMinAed: 330,
    estimateMaxAed: 840,
    estimatedMinutes: 40,
    warrantyMonths: 6,
    warrantyExpiresAt: computeWarrantyExpiry('2026-12-21T08:20:00.000Z', 6),
    status: 'repairing',
    notes: 'Demo check-in record for screen replacement.',
    technicianNote: 'Display assembly fitted on bench; final check pending.',
    createdAt: '2026-12-21T08:20:00.000Z',
    updatedAt: '2026-12-21T08:42:00.000Z',
  },
  {
    _id: 'seed-booking-4190',
    code: 'PL-4190',
    customerName: 'Sample Ticket',
    phoneMasked: '••• 0002',
    deviceModel: 'Galaxy S24 Ultra',
    brand: 'samsung',
    serviceId: 'battery-cell',
    serviceTitle: 'Battery Replacement',
    urgency: 'standard',
    estimateMinAed: 150,
    estimateMaxAed: 330,
    estimatedMinutes: 60,
    warrantyMonths: 6,
    warrantyExpiresAt: computeWarrantyExpiry('2026-12-20T14:10:00.000Z', 6),
    status: 'ready',
    notes: 'Demo check-in record for battery replacement.',
    technicianNote: 'Device passed final checks and is ready for pickup.',
    createdAt: '2026-12-20T14:10:00.000Z',
    updatedAt: '2026-12-20T15:05:00.000Z',
  },
];

// Never seed fabricated customer names or invented testimonials
const SEED_REVIEWS: ReviewRecord[] = [];

let useMongo = false;
let localStore: LocalStoreData = {
  services: DEFAULT_SERVICES,
  bookings: SEED_BOOKINGS,
  reviews: SEED_REVIEWS,
  adminCredential: null,
};

function normalizeBookingRecord(doc: Record<string, unknown>): BookingRecord {
  const createdAt = doc.createdAt
    ? new Date(String(doc.createdAt)).toISOString()
    : new Date().toISOString();
  const warrantyMonths = Number(doc.warrantyMonths ?? 3);
  return {
    _id: String(doc._id ?? crypto.randomUUID()),
    code: String(doc.code ?? ''),
    customerName: String(doc.customerName ?? ''),
    phoneMasked: String(doc.phoneMasked ?? '••••'),
    deviceModel: String(doc.deviceModel ?? ''),
    brand: (doc.brand as BookingRecord['brand']) ?? 'iphone',
    serviceId: String(doc.serviceId ?? ''),
    serviceTitle: String(doc.serviceTitle ?? ''),
    urgency: (doc.urgency as BookingRecord['urgency']) ?? 'standard',
    estimateMinAed: Number(doc.estimateMinAed ?? 0),
    estimateMaxAed: Number(doc.estimateMaxAed ?? 0),
    estimatedMinutes: Number(doc.estimatedMinutes ?? 60),
    warrantyMonths,
    warrantyExpiresAt: doc.warrantyExpiresAt
      ? String(doc.warrantyExpiresAt)
      : computeWarrantyExpiry(createdAt, warrantyMonths),
    status: (doc.status as BookingStatus) ?? 'received',
    notes: String(doc.notes ?? ''),
    technicianNote: String(doc.technicianNote ?? ''),
    createdAt,
    updatedAt: doc.updatedAt ? new Date(String(doc.updatedAt)).toISOString() : createdAt,
  };
}

function ensureLocalStore(): LocalStoreData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      const initial: LocalStoreData = {
        services: DEFAULT_SERVICES,
        bookings: SEED_BOOKINGS,
        reviews: SEED_REVIEWS,
        adminCredential: null,
      };
      fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<LocalStoreData>;
    return {
      services:
        Array.isArray(parsed.services) && parsed.services.length > 0
          ? parsed.services
          : DEFAULT_SERVICES,
      bookings: Array.isArray(parsed.bookings)
        ? parsed.bookings.map((b) => normalizeBookingRecord(b as unknown as Record<string, unknown>))
        : SEED_BOOKINGS,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : SEED_REVIEWS,
      adminCredential: parsed.adminCredential ?? null,
    };
  } catch {
    return {
      services: DEFAULT_SERVICES,
      bookings: SEED_BOOKINGS,
      reviews: SEED_REVIEWS,
      adminCredential: null,
    };
  }
}

function persistLocalStore(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpPath = `${STORE_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(localStore, null, 2), 'utf8');
    fs.renameSync(tmpPath, STORE_PATH);
  } catch (err) {
    console.warn('Could not persist local store:', err instanceof Error ? err.message : err);
  }
}

export async function initDatabase(): Promise<'mongodb' | 'local-json'> {
  const uri = process.env.MONGODB_URI?.trim();
  if (uri) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
      useMongo = true;
      await seedMongoIfEmpty();
      console.log('Connected to MongoDB');
      return 'mongodb';
    } catch (err) {
      console.warn(
        'MongoDB unavailable, using persistent local JSON store:',
        err instanceof Error ? err.message : err
      );
      useMongo = false;
    }
  }
  localStore = ensureLocalStore();
  return 'local-json';
}

async function seedMongoIfEmpty(): Promise<void> {
  const serviceCount = await ServiceModel.countDocuments();
  if (serviceCount === 0) {
    await ServiceModel.insertMany(DEFAULT_SERVICES);
  }
  const bookingCount = await BookingModel.countDocuments();
  if (bookingCount === 0) {
    await BookingModel.insertMany(SEED_BOOKINGS.map(({ _id: _omit, ...rest }) => rest));
  }
}

export async function getServices(): Promise<RepairService[]> {
  if (useMongo) {
    const docs = await ServiceModel.find().sort({ index: 1 }).lean();
    if (docs.length > 0) {
      return docs.map((d) => ({
        id: String(d.id),
        index: String(d.index),
        slug: String(d.slug),
        title: String(d.title),
        shortTitle: String(d.shortTitle),
        description: String(d.description),
        baseMinAed: Number(d.baseMinAed),
        baseMaxAed: Number(d.baseMaxAed),
        standardMinutes: Number(d.standardMinutes),
        expressMinutes: Number(d.expressMinutes),
        warrantyMonths: Number(d.warrantyMonths),
        problemPhrase: String(d.problemPhrase),
        componentTier: String(d.componentTier),
        featured: Boolean(d.featured),
        hotspot: d.hotspot
          ? {
              x: Number(d.hotspot.x),
              y: Number(d.hotspot.y),
              layer: String(d.hotspot.layer),
            }
          : undefined,
      }));
    }
  }
  return localStore.services;
}

export async function findBookingByCode(code: string): Promise<BookingRecord | null> {
  const normalized = code.trim().toUpperCase();
  if (!/^PL-\d{4}$/.test(normalized)) {
    return null;
  }

  if (useMongo) {
    const doc = await BookingModel.findOne({ code: normalized }).lean();
    if (!doc) return null;
    return normalizeBookingRecord(doc as unknown as Record<string, unknown>);
  }

  return localStore.bookings.find((b) => b.code.toUpperCase() === normalized) ?? null;
}

export async function getAllBookings(): Promise<BookingRecord[]> {
  if (useMongo) {
    const docs = await BookingModel.find().sort({ createdAt: -1 }).limit(100).lean();
    return docs.map((d) => normalizeBookingRecord(d as unknown as Record<string, unknown>));
  }
  return [...localStore.bookings].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createBooking(input: BookingInput): Promise<BookingRecord> {
  const services = await getServices();
  const service = services.find((s) => s.id === input.serviceId) ?? services[0];
  const estimate = calculateEstimate(service, input.brand, input.urgency, input.deviceModel);

  let code = generateBookingCode();
  for (let i = 0; i < 8; i += 1) {
    const existing = await findBookingByCode(code);
    if (!existing) break;
    code = generateBookingCode();
  }

  const now = new Date().toISOString();
  const payload = {
    code,
    customerName: input.customerName,
    phoneMasked: maskPhone(input.phone),
    deviceModel: input.deviceModel,
    brand: input.brand,
    serviceId: service.id,
    serviceTitle: service.title,
    urgency: input.urgency,
    estimateMinAed: estimate.minAed,
    estimateMaxAed: estimate.maxAed,
    estimatedMinutes: estimate.estimatedMinutes,
    warrantyMonths: service.warrantyMonths,
    warrantyExpiresAt: computeWarrantyExpiry(now, service.warrantyMonths),
    status: 'received' as const,
    notes: input.notes ?? '',
    technicianNote: '',
  };

  if (useMongo) {
    const created = await BookingModel.create(payload);
    return normalizeBookingRecord(created.toObject() as unknown as Record<string, unknown>);
  }

  const record: BookingRecord = {
    _id: crypto.randomUUID(),
    ...payload,
    createdAt: now,
    updatedAt: now,
  };
  localStore.bookings.unshift(record);
  persistLocalStore();
  return record;
}

export async function updateBookingStatus(
  code: string,
  status: BookingStatus,
  technicianNote?: string
): Promise<BookingRecord | null> {
  const normalized = code.trim().toUpperCase();
  if (!/^PL-\d{4}$/.test(normalized)) return null;

  const now = new Date().toISOString();

  if (useMongo) {
    const update: Record<string, unknown> = { status };
    if (technicianNote !== undefined) {
      update.technicianNote = technicianNote;
    }
    const updated = await BookingModel.findOneAndUpdate(
      { code: normalized },
      { $set: update },
      { new: true }
    ).lean();
    if (!updated) return null;
    return normalizeBookingRecord(updated as unknown as Record<string, unknown>);
  }

  const target = localStore.bookings.find((b) => b.code.toUpperCase() === normalized);
  if (!target) return null;
  target.status = status;
  if (technicianNote !== undefined) {
    target.technicianNote = technicianNote;
  }
  target.updatedAt = now;
  persistLocalStore();
  return { ...target };
}

export async function getAdminCredential(): Promise<StoredAdminCredential | null> {
  if (useMongo) {
    const doc = await AdminConfigModel.findOne({ key: 'primary' }).lean();
    if (!doc) return null;
    return {
      passwordSalt: String(doc.passwordSalt),
      passwordHash: String(doc.passwordHash),
    };
  }
  return localStore.adminCredential ?? null;
}

export async function setAdminCredentialOnce(
  salt: string,
  hash: string
): Promise<boolean> {
  if (useMongo) {
    const existing = await AdminConfigModel.findOne({ key: 'primary' }).lean();
    if (existing) return false;
    await AdminConfigModel.create({
      key: 'primary',
      passwordSalt: salt,
      passwordHash: hash,
    });
    return true;
  }
  if (localStore.adminCredential) return false;
  localStore.adminCredential = { passwordSalt: salt, passwordHash: hash };
  persistLocalStore();
  return true;
}

export async function getReviews(): Promise<ReviewRecord[]> {
  if (useMongo) {
    const docs = await ReviewModel.find().sort({ createdAt: -1 }).limit(24).lean();
    return docs.map((d) => ({
      _id: String(d._id),
      authorName: String(d.authorName),
      deviceModel: String(d.deviceModel),
      serviceTitle: String(d.serviceTitle),
      rating: Number(d.rating),
      comment: String(d.comment),
      turnaroundLabel: String(d.turnaroundLabel ?? 'Customer note'),
      createdAt: new Date(d.createdAt).toISOString(),
    }));
  }
  return [...localStore.reviews]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 24);
}

export async function createReview(input: ReviewInput): Promise<ReviewRecord> {
  const now = new Date().toISOString();
  const payload = {
    authorName: input.authorName,
    deviceModel: input.deviceModel,
    serviceTitle: input.serviceTitle,
    rating: input.rating,
    comment: input.comment,
    turnaroundLabel: input.turnaroundLabel || 'Customer note',
  };

  if (useMongo) {
    const created = await ReviewModel.create(payload);
    return {
      _id: String(created._id),
      ...payload,
      createdAt: created.createdAt ? new Date(created.createdAt).toISOString() : now,
    };
  }

  const record: ReviewRecord = {
    _id: crypto.randomUUID(),
    ...payload,
    createdAt: now,
  };
  localStore.reviews.unshift(record);
  persistLocalStore();
  return record;
}
