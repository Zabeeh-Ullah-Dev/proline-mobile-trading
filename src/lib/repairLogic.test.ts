import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SERVICES,
  calculateEstimate,
  computeWarrantyExpiry,
  formatTurnaround,
  generateBookingCode,
  getStageIndex,
  maskPhone,
  resolveModelTier,
  validateAdminStatusUpdate,
  validateBookingInput,
  validatePasswordInput,
  validateReviewInput,
} from './repairLogic.ts';

test('calculateEstimate applies per-model pricing tier and express urgency', () => {
  const screen = DEFAULT_SERVICES[0];
  const proMax = calculateEstimate(screen, 'iphone', 'express', 'iPhone 16 Pro Max');
  const classic = calculateEstimate(screen, 'iphone', 'standard', 'iPhone 12 / 11');

  assert.ok(proMax.minAed > classic.minAed);
  assert.ok(proMax.maxAed > classic.maxAed);
  assert.equal(proMax.estimatedMinutes, screen.expressMinutes);
  assert.equal(classic.estimatedMinutes, screen.standardMinutes);
  assert.equal(proMax.modelTierLabel, 'Flagship Pro Tier');
  assert.ok(proMax.whatsappUrl.startsWith('https://wa.me/'));
});

test('resolveModelTier falls back gracefully for custom models', () => {
  const exact = resolveModelTier('samsung', 'Galaxy S24 Ultra');
  assert.equal(exact.tierLabel, 'Ultra Flagship Tier');
  const fallback = resolveModelTier('pixel', 'Custom Prototype Phone');
  assert.equal(fallback.tierLabel, 'Pixel Standard Tier');
});

test('computeWarrantyExpiry adds the exact warranty months', () => {
  const expiry = computeWarrantyExpiry('2026-01-15T10:00:00.000Z', 6);
  const d = new Date(expiry);
  assert.equal(d.getUTCFullYear(), 2026);
  assert.equal(d.getUTCMonth(), 6); // July (0-indexed)
});

test('formatTurnaround formats minutes and hours cleanly', () => {
  assert.equal(formatTurnaround(40), '40 min');
  assert.equal(formatTurnaround(60), '1 hr');
  assert.equal(formatTurnaround(90), '1.5 hrs');
});

test('maskPhone hides leading digits safely', () => {
  assert.equal(maskPhone('+971 56 401 2170'), '••• 2170');
  assert.equal(maskPhone('12'), '••••');
});

test('generateBookingCode creates PL-XXXX codes within bounds', () => {
  assert.equal(generateBookingCode(0), 'PL-1000');
  assert.equal(generateBookingCode(0.99999), 'PL-9999');
  assert.match(generateBookingCode(), /^PL-\d{4}$/);
});

test('validateBookingInput accepts valid entries and rejects invalid input', () => {
  const ids = DEFAULT_SERVICES.map((s) => s.id);
  const ok = validateBookingInput(
    {
      customerName: 'Amina <b>Ali</b>',
      phone: '+971 50 111 2233',
      deviceModel: 'iPhone 15 Pro',
      brand: 'iphone',
      serviceId: 'oled-display',
      urgency: 'express',
      notes: 'Cracked screen',
    },
    ids
  );
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.data.customerName, 'Amina bAli/b');
  }

  const badPhone = validateBookingInput(
    {
      customerName: 'Ali',
      phone: '123',
      deviceModel: 'iPhone 15',
      brand: 'iphone',
      serviceId: 'oled-display',
      urgency: 'standard',
    },
    ids
  );
  assert.equal(badPhone.ok, false);
});

test('validateAdminStatusUpdate and validatePasswordInput enforce strict constraints', () => {
  const validStatus = validateAdminStatusUpdate({
    status: 'quality_check',
    technicianNote: 'Seal passed <script>',
  });
  assert.equal(validStatus.ok, true);
  if (validStatus.ok) {
    assert.equal(validStatus.status, 'quality_check');
    assert.equal(validStatus.technicianNote, 'Seal passed script');
  }
  assert.equal(validateAdminStatusUpdate({ status: 'hacked' }).ok, false);
  assert.equal(validatePasswordInput('short').ok, false);
  assert.equal(validatePasswordInput('ProlineBench2026').ok, true);
});

test('validateReviewInput checks rating and comment length', () => {
  const invalid = validateReviewInput({
    authorName: 'Zara',
    deviceModel: 'iPhone 14',
    serviceTitle: 'Display',
    rating: 6,
    comment: 'Great repair!',
  });
  assert.equal(invalid.ok, false);

  const valid = validateReviewInput({
    authorName: 'Zara',
    deviceModel: 'iPhone 14',
    serviceTitle: 'OLED & Glass Reconstruction',
    rating: 5,
    comment: 'Replaced in 40 minutes and looks brand new.',
  });
  assert.equal(valid.ok, true);
});

test('getStageIndex maps each workflow status accurately', () => {
  assert.equal(getStageIndex('received'), 0);
  assert.equal(getStageIndex('repairing'), 2);
  assert.equal(getStageIndex('ready'), 4);
});
