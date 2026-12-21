export type DeviceBrand = 'iphone' | 'samsung' | 'pixel' | 'other';
export type UrgencyTier = 'standard' | 'express';
export type AppLocale = 'en' | 'ar';
export type BookingStatus =
  | 'received'
  | 'diagnostics'
  | 'repairing'
  | 'quality_check'
  | 'ready';

export interface DeviceModelOption {
  name: string;
  multiplier: number;
  tierLabel: string;
}

export interface RepairService {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  baseMinAed: number;
  baseMaxAed: number;
  standardMinutes: number;
  expressMinutes: number;
  warrantyMonths: number;
  problemPhrase: string;
  componentTier: string;
  featured?: boolean;
  hotspot?: { x: number; y: number; layer: string };
}

export interface DiagnosticEstimate {
  serviceId: string;
  serviceTitle: string;
  brand: DeviceBrand;
  urgency: UrgencyTier;
  deviceModel: string;
  modelTierLabel: string;
  minAed: number;
  maxAed: number;
  estimatedMinutes: number;
  turnaroundLabel: string;
  warrantyMonths: number;
  warrantyLabel: string;
  componentTier: string;
  whatsappText: string;
  whatsappUrl: string;
}

export interface BookingInput {
  customerName: string;
  phone: string;
  deviceModel: string;
  brand: DeviceBrand;
  serviceId: string;
  urgency: UrgencyTier;
  notes?: string;
}

export interface BookingRecord {
  _id: string;
  code: string;
  customerName: string;
  phoneMasked: string;
  deviceModel: string;
  brand: DeviceBrand;
  serviceId: string;
  serviceTitle: string;
  urgency: UrgencyTier;
  estimateMinAed: number;
  estimateMaxAed: number;
  estimatedMinutes: number;
  warrantyMonths: number;
  warrantyExpiresAt: string;
  status: BookingStatus;
  notes: string;
  technicianNote: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewInput {
  authorName: string;
  deviceModel: string;
  serviceTitle: string;
  rating: number;
  comment: string;
  turnaroundLabel?: string;
}

export interface ReviewRecord {
  _id: string;
  authorName: string;
  deviceModel: string;
  serviceTitle: string;
  rating: number;
  comment: string;
  turnaroundLabel: string;
  createdAt: string;
}

export const WHATSAPP_NUMBER = '971564012170';
export const SHOP_PHONE_DISPLAY = '+971 56 401 2170';
export const SHOP_ADDRESS = "25 Al Hudaiba Rd, Al Bada', Dubai, UAE";
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Proline%20Mobile%20Trading%2C%2025%20Al%20Hudaiba%20Rd%2C%20Al%20Bada%2C%20Dubai%2C%20UAE';
export const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/search/?api=1&query=Proline%20Mobile%20Trading%2C%2025%20Al%20Hudaiba%20Rd%2C%20Al%20Bada%2C%20Dubai%2C%20UAE';
export const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Proline+Mobile+Trading,+25+Al+Hudaiba+Rd,+Al+Bada,+Dubai,+UAE&t=&z=16&ie=UTF8&iwloc=&output=embed';

export const VERIFIED_RATING = '4.9';
export const VERIFIED_REVIEW_COUNT = 459;

export const REPAIR_FINDER_OPTIONS: Array<{
  id: string;
  serviceId: string;
  label: string;
  problemText: string;
}> = [
  {
    id: 'cracked-screen',
    serviceId: 'oled-display',
    label: 'Cracked screen',
    problemText: 'a cracked or unresponsive screen',
  },
  {
    id: 'battery-problem',
    serviceId: 'battery-cell',
    label: 'Battery problem',
    problemText: 'a battery problem',
  },
  {
    id: 'charging-problem',
    serviceId: 'charging-port',
    label: 'Charging problem',
    problemText: 'a charging port problem',
  },
  {
    id: 'water-damage',
    serviceId: 'liquid-recovery',
    label: 'Water damage',
    problemText: 'water or liquid damage',
  },
  {
    id: 'camera-issue',
    serviceId: 'camera-optics',
    label: 'Camera issue',
    problemText: 'a camera or lens issue',
  },
  {
    id: 'software-problem',
    serviceId: 'logic-board',
    label: 'Software problem',
    problemText: 'a software problem',
  },
  {
    id: 'other',
    serviceId: 'oled-display',
    label: 'Other',
    problemText: 'a phone issue that needs inspection',
  },
];

export const MODEL_TIERS: Record<DeviceBrand, DeviceModelOption[]> = {
  iphone: [
    { name: 'iPhone 16 Pro Max', multiplier: 1.34, tierLabel: 'Flagship Pro Tier' },
    { name: 'iPhone 16 Pro', multiplier: 1.28, tierLabel: 'Flagship Pro Tier' },
    { name: 'iPhone 15 Pro Max', multiplier: 1.22, tierLabel: 'Pro Series Tier' },
    { name: 'iPhone 15 Pro', multiplier: 1.16, tierLabel: 'Pro Series Tier' },
    { name: 'iPhone 14 Pro', multiplier: 1.06, tierLabel: 'Standard Pro Tier' },
    { name: 'iPhone 14 / 13', multiplier: 0.92, tierLabel: 'Core Series Tier' },
    { name: 'iPhone 12 / 11', multiplier: 0.82, tierLabel: 'Classic Series Tier' },
  ],
  samsung: [
    { name: 'Galaxy S24 Ultra', multiplier: 1.28, tierLabel: 'Ultra Flagship Tier' },
    { name: 'Galaxy S24 / S24+', multiplier: 1.12, tierLabel: 'Flagship S Tier' },
    { name: 'Galaxy S23 Ultra', multiplier: 1.16, tierLabel: 'Ultra Series Tier' },
    { name: 'Galaxy Z Fold / Flip', multiplier: 1.42, tierLabel: 'Foldable Tier' },
    { name: 'Galaxy A55 / A54', multiplier: 0.78, tierLabel: 'A-Series Tier' },
  ],
  pixel: [
    { name: 'Pixel 9 Pro XL', multiplier: 1.22, tierLabel: 'Pro XL Tier' },
    { name: 'Pixel 9 / 9 Pro', multiplier: 1.1, tierLabel: 'Current Flagship' },
    { name: 'Pixel 8 Pro', multiplier: 1.02, tierLabel: 'Pro Series Tier' },
    { name: 'Pixel 8 / 7a', multiplier: 0.85, tierLabel: 'Core Pixel Tier' },
  ],
  other: [
    { name: 'Xiaomi 14 Ultra', multiplier: 1.08, tierLabel: 'Flagship Android' },
    { name: 'OnePlus 12 / 13', multiplier: 1.02, tierLabel: 'Flagship Android' },
    { name: 'Huawei Pura / Mate', multiplier: 1.04, tierLabel: 'Flagship Series' },
    { name: 'Oppo / Vivo / Honor', multiplier: 0.84, tierLabel: 'Standard Android' },
  ],
};

export const BOOKING_STAGES: Array<{
  key: BookingStatus;
  label: string;
  detail: string;
}> = [
  { key: 'received', label: 'Received', detail: 'Checked in at Al Satwa workshop' },
  { key: 'diagnostics', label: 'Diagnostics', detail: 'Careful device inspection' },
  { key: 'repairing', label: 'In Repair', detail: 'Component work on the bench' },
  { key: 'quality_check', label: 'Final Check', detail: 'Functional check before handover' },
  { key: 'ready', label: 'Ready', detail: 'Available for pickup' },
];

export const DEFAULT_SERVICES: RepairService[] = [
  {
    id: 'oled-display',
    index: '01',
    slug: 'screen-replacement',
    title: 'Screen Replacement',
    shortTitle: 'Screen',
    description:
      'Display glass and screen assembly replacements for cracked, dim, or unresponsive smartphones.',
    baseMinAed: 240,
    baseMaxAed: 680,
    standardMinutes: 90,
    expressMinutes: 40,
    warrantyMonths: 6,
    problemPhrase: 'a cracked or unresponsive screen',
    componentTier: 'Display Assembly',
    featured: true,
    hotspot: { x: 37, y: 41, layer: 'Display' },
  },
  {
    id: 'battery-cell',
    index: '02',
    slug: 'battery-replacement',
    title: 'Battery Replacement',
    shortTitle: 'Battery',
    description:
      'Replacement batteries for devices experiencing rapid drain, shutdowns, or swelling.',
    baseMinAed: 120,
    baseMaxAed: 260,
    standardMinutes: 60,
    expressMinutes: 25,
    warrantyMonths: 6,
    problemPhrase: 'a battery problem',
    componentTier: 'Power Cell',
    hotspot: { x: 56, y: 49, layer: 'Battery' },
  },
  {
    id: 'charging-port',
    index: '03',
    slug: 'charging-port-repair',
    title: 'Charging Port Repair',
    shortTitle: 'Charging Port',
    description:
      'Port inspection, cleaning, and flex-assembly replacement when cables fail to seat or charge reliably.',
    baseMinAed: 95,
    baseMaxAed: 240,
    standardMinutes: 75,
    expressMinutes: 35,
    warrantyMonths: 3,
    problemPhrase: 'a charging port issue',
    componentTier: 'I/O & Port',
    hotspot: { x: 31, y: 65, layer: 'Charging Port' },
  },
  {
    id: 'liquid-recovery',
    index: '04',
    slug: 'water-damage-recovery',
    title: 'Water Damage Recovery',
    shortTitle: 'Water Damage',
    description:
      'Careful internal inspection, cleaning, and drying for smartphones exposed to liquids or moisture.',
    baseMinAed: 190,
    baseMaxAed: 550,
    standardMinutes: 180,
    expressMinutes: 90,
    warrantyMonths: 1,
    problemPhrase: 'water or liquid damage',
    componentTier: 'Moisture Recovery',
  },
  {
    id: 'camera-optics',
    index: '05',
    slug: 'camera-repair',
    title: 'Camera Repair',
    shortTitle: 'Camera',
    description:
      'Rear lens glass and camera module replacements for blurry photos, focus issues, or impact cracks.',
    baseMinAed: 150,
    baseMaxAed: 490,
    standardMinutes: 80,
    expressMinutes: 40,
    warrantyMonths: 3,
    problemPhrase: 'a camera or lens issue',
    componentTier: 'Camera Module',
    hotspot: { x: 66, y: 24, layer: 'Camera' },
  },
  {
    id: 'logic-board',
    index: '06',
    slug: 'software-troubleshooting',
    title: 'Software Troubleshooting',
    shortTitle: 'Software',
    description:
      'Diagnostics for boot loops, update failures, system freezes, and deeper board-level faults.',
    baseMinAed: 120,
    baseMaxAed: 480,
    standardMinutes: 120,
    expressMinutes: 60,
    warrantyMonths: 3,
    problemPhrase: 'a software problem',
    componentTier: 'System Diagnostics',
    hotspot: { x: 45, y: 66, layer: 'Diagnostics' },
  },
];

const BRAND_MULTIPLIERS: Record<DeviceBrand, number> = {
  iphone: 1.12,
  samsung: 1.05,
  pixel: 1.0,
  other: 0.9,
};

export const BRAND_LABELS: Record<DeviceBrand, string> = {
  iphone: 'iPhone',
  samsung: 'Samsung',
  pixel: 'Pixel',
  other: 'Other',
};

export function resolveModelTier(
  brand: DeviceBrand,
  deviceModel?: string
): { multiplier: number; tierLabel: string } {
  const options = MODEL_TIERS[brand] ?? [];
  const normalized = (deviceModel ?? '').trim().toLowerCase();
  if (normalized) {
    const exact = options.find((opt) => opt.name.toLowerCase() === normalized);
    if (exact) return { multiplier: exact.multiplier, tierLabel: exact.tierLabel };

    const partial = options.find((opt) => {
      const tokens = opt.name
        .toLowerCase()
        .split(/[\s/]+/)
        .filter((t) => t.length >= 2);
      return tokens.length >= 2 && tokens.every((t) => normalized.includes(t));
    });
    if (partial) return { multiplier: partial.multiplier, tierLabel: partial.tierLabel };
  }
  return {
    multiplier: BRAND_MULTIPLIERS[brand] ?? 1.0,
    tierLabel: `${BRAND_LABELS[brand]} Standard Tier`,
  };
}

export function roundToTen(value: number): number {
  return Math.max(50, Math.round(value / 10) * 10);
}

export function formatTurnaround(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.round((minutes / 60) * 10) / 10;
  return `${hours} hr${hours === 1 ? '' : 's'}`;
}

export function computeWarrantyExpiry(isoDate: string, warrantyMonths: number): string {
  const base = new Date(isoDate);
  if (Number.isNaN(base.getTime())) {
    const fallback = new Date();
    fallback.setMonth(fallback.getMonth() + Math.max(1, warrantyMonths));
    return fallback.toISOString();
  }
  base.setMonth(base.getMonth() + Math.max(1, warrantyMonths));
  return base.toISOString();
}

export function formatShortDate(isoDate: string, locale: AppLocale = 'en'): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-AE' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function buildRepairFinderMessage(problemText: string, modelInput?: string): string {
  const trimmed = (modelInput ?? '').trim();
  const modelText = trimmed.length > 0 ? trimmed : '[Phone Model]';
  return `Hello Proline Mobile Trading, I need help with ${problemText} on my ${modelText}. Please share repair details and availability at Al Satwa.`;
}

export function calculateEstimate(
  service: RepairService,
  brand: DeviceBrand,
  urgency: UrgencyTier,
  deviceModel?: string
): DiagnosticEstimate {
  const { multiplier, tierLabel } = resolveModelTier(brand, deviceModel);
  const urgencyPremium = urgency === 'express' ? 50 : 0;

  const minAed = roundToTen(service.baseMinAed * multiplier + urgencyPremium);
  const maxAed = roundToTen(service.baseMaxAed * multiplier + urgencyPremium);
  const estimatedMinutes =
    urgency === 'express' ? service.expressMinutes : service.standardMinutes;

  const modelLabel =
    deviceModel && deviceModel.trim().length > 0
      ? deviceModel.trim()
      : `${BRAND_LABELS[brand]} device`;

  const whatsappText = `Hello Proline Mobile Trading, I need help with ${service.problemPhrase} on my ${modelLabel}. Please confirm inspection details and pricing.`;

  return {
    serviceId: service.id,
    serviceTitle: service.title,
    brand,
    urgency,
    deviceModel: modelLabel,
    modelTierLabel: tierLabel,
    minAed,
    maxAed,
    estimatedMinutes,
    turnaroundLabel: formatTurnaround(estimatedMinutes),
    warrantyMonths: service.warrantyMonths,
    warrantyLabel: 'Confirmed on inspection',
    componentTier: service.componentTier,
    whatsappText,
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`,
  };
}

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 4) return '••••';
  return `••• ${digits.slice(-4)}`;
}

export function generateBookingCode(randomValue: number = Math.random()): string {
  const clamped = Math.min(0.999999, Math.max(0, randomValue));
  const num = Math.floor(1000 + clamped * 9000);
  return `PL-${num}`;
}

export function sanitizePlainString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function validateBookingInput(
  raw: unknown,
  validServiceIds: string[]
): { ok: true; data: BookingInput } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Please complete the booking form.' };
  }
  const obj = raw as Record<string, unknown>;
  const customerName = sanitizePlainString(obj.customerName, 80);
  const phone = sanitizePlainString(obj.phone, 24);
  const deviceModel = sanitizePlainString(obj.deviceModel, 80);
  const notes = sanitizePlainString(obj.notes, 280);
  const brand = obj.brand as DeviceBrand;
  const urgency = obj.urgency as UrgencyTier;
  const serviceId = sanitizePlainString(obj.serviceId, 48);

  if (customerName.length < 2) {
    return { ok: false, error: 'Enter your name (at least 2 characters).' };
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    return { ok: false, error: 'Enter a valid mobile or WhatsApp number.' };
  }
  if (deviceModel.length < 2) {
    return { ok: false, error: 'Specify your phone model (e.g., iPhone 15 Pro).' };
  }
  if (!['iphone', 'samsung', 'pixel', 'other'].includes(brand)) {
    return { ok: false, error: 'Select a valid device brand.' };
  }
  if (!['standard', 'express'].includes(urgency)) {
    return { ok: false, error: 'Select standard or express turnaround.' };
  }
  if (!validServiceIds.includes(serviceId)) {
    return { ok: false, error: 'Select a valid repair service.' };
  }

  return {
    ok: true,
    data: { customerName, phone, deviceModel, brand, serviceId, urgency, notes },
  };
}

export function validateAdminStatusUpdate(
  raw: unknown
): { ok: true; status: BookingStatus; technicianNote?: string } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Invalid status payload.' };
  }
  const obj = raw as Record<string, unknown>;
  const validStatuses: BookingStatus[] = [
    'received',
    'diagnostics',
    'repairing',
    'quality_check',
    'ready',
  ];
  const status = obj.status as BookingStatus;
  if (!validStatuses.includes(status)) {
    return { ok: false, error: 'Select a valid repair stage.' };
  }
  const hasNote = typeof obj.technicianNote === 'string';
  const technicianNote = hasNote ? sanitizePlainString(obj.technicianNote, 240) : undefined;
  return { ok: true, status, technicianNote };
}

export function validatePasswordInput(
  raw: unknown
): { ok: true; password: string } | { ok: false; error: string } {
  if (typeof raw !== 'string') {
    return { ok: false, error: 'Enter a valid password.' };
  }
  const password = raw.trim();
  if (password.length < 8) {
    return { ok: false, error: 'Password must be at least 8 characters.' };
  }
  if (password.length > 128) {
    return { ok: false, error: 'Password is too long.' };
  }
  return { ok: true, password };
}

export function validateReviewInput(
  raw: unknown
): { ok: true; data: ReviewInput } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Invalid review payload.' };
  }
  const obj = raw as Record<string, unknown>;
  const authorName = sanitizePlainString(obj.authorName, 60);
  const deviceModel = sanitizePlainString(obj.deviceModel, 60);
  const serviceTitle = sanitizePlainString(obj.serviceTitle, 60);
  const comment = sanitizePlainString(obj.comment, 320);
  const turnaroundLabel = sanitizePlainString(obj.turnaroundLabel, 24) || 'Customer note';
  const ratingNum = Number(obj.rating);

  if (authorName.length < 2) {
    return { ok: false, error: 'Enter your name.' };
  }
  if (deviceModel.length < 2) {
    return { ok: false, error: 'Enter the phone model repaired.' };
  }
  if (serviceTitle.length < 2) {
    return { ok: false, error: 'Select the service received.' };
  }
  if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return { ok: false, error: 'Rating must be between 1 and 5.' };
  }
  if (comment.length < 8) {
    return { ok: false, error: 'Write at least a brief sentence about your repair.' };
  }

  return {
    ok: true,
    data: {
      authorName,
      deviceModel,
      serviceTitle,
      rating: ratingNum,
      comment,
      turnaroundLabel,
    },
  };
}

export function getStageIndex(status: BookingStatus): number {
  const idx = BOOKING_STAGES.findIndex((s) => s.key === status);
  return idx >= 0 ? idx : 0;
}
