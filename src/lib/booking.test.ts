import { describe, expect, it } from 'vitest';
import {
  buildWhatsAppBookingUrl,
  calculateBooking,
  clampGuests,
  formatTry,
  getDefaultBookingDates,
  getNightlyRateForDate,
  LONG_STAY_DISCOUNT_RATE,
  LONG_STAY_NIGHTS,
  MAX_GUESTS,
  MIN_NIGHTS,
} from './booking';

describe('Villa Liva TRY booking calculation & 5+ night discount', () => {
  it('assigns TRY seasonal nightly rates across low, mid, and high months', () => {
    expect(getNightlyRateForDate(new Date('2026-01-15T12:00:00'))).toBe(6500); // Low (Jan)
    expect(getNightlyRateForDate(new Date('2026-05-15T12:00:00'))).toBe(8000); // Mid (May)
    expect(getNightlyRateForDate(new Date('2026-07-20T12:00:00'))).toBe(10500); // High (Jul)
    expect(getNightlyRateForDate(new Date('2026-09-12T12:00:00'))).toBe(8000); // Mid (Sep)
    expect(getNightlyRateForDate(new Date('2026-11-05T12:00:00'))).toBe(6500); // Low (Nov)
  });

  it('gives zero long-stay discount for 3-4 night stays', () => {
    const result = calculateBooking({
      checkIn: '2027-06-29',
      checkOut: '2027-07-03',
      guests: 4,
      extras: { honeymoonDecor: false, babySet: false, airportTransferNote: false },
      locale: 'tr',
    });

    // Jun 29 (8000) + Jun 30 (8000) + Jul 1 (10500) + Jul 2 (10500) = 37000
    expect(result.valid).toBe(true);
    expect(result.nights).toBe(4);
    expect(result.baseTotal).toBe(37000);
    expect(result.discountAmount).toBe(0);
    expect(result.grandTotal).toBe(37000);
  });

  it('automatically applies 15% discount on base stay for 5+ nights', () => {
    expect(LONG_STAY_NIGHTS).toBe(5);
    expect(LONG_STAY_DISCOUNT_RATE).toBe(0.15);

    const result = calculateBooking({
      checkIn: '2027-09-10',
      checkOut: '2027-09-15',
      guests: 4,
      extras: { honeymoonDecor: true, babySet: true, airportTransferNote: false },
      locale: 'tr',
    });

    // 5 * 8000 = 40000; 15% discount = 6000 => discounted base = 34000; honeymoonDecor = 2500
    expect(result.valid).toBe(true);
    expect(result.nights).toBe(5);
    expect(result.baseTotal).toBe(40000);
    expect(result.discountAmount).toBe(6000);
    expect(result.extrasTotal).toBe(2500);
    expect(result.grandTotal).toBe(36500);
  });

  it('rejects stays shorter than MIN_NIGHTS (3) or inverted dates', () => {
    const tooShort = calculateBooking({
      checkIn: '2027-07-10',
      checkOut: '2027-07-12',
      guests: 2,
      extras: { honeymoonDecor: false, babySet: false, airportTransferNote: false },
      locale: 'tr',
    });
    expect(tooShort.valid).toBe(false);
    expect(MIN_NIGHTS).toBe(3);

    const inverted = calculateBooking({
      checkIn: '2027-07-15',
      checkOut: '2027-07-10',
      guests: 2,
      extras: { honeymoonDecor: false, babySet: false, airportTransferNote: false },
      locale: 'en',
    });
    expect(inverted.valid).toBe(false);
  });

  it('clamps guest count between 1 and MAX_GUESTS (5)', () => {
    expect(clampGuests(0)).toBe(1);
    expect(clampGuests(4)).toBe(4);
    expect(clampGuests(9)).toBe(MAX_GUESTS);
    expect(MAX_GUESTS).toBe(5);
  });

  it('formats TRY amounts cleanly and produces valid default 5-night dates', () => {
    const defaults = getDefaultBookingDates(new Date('2026-12-08T12:00:00'));
    const calc = calculateBooking({
      ...defaults,
      guests: 2,
      extras: { honeymoonDecor: false, babySet: false, airportTransferNote: false },
      locale: 'tr',
    });
    expect(calc.valid).toBe(true);
    expect(calc.nights).toBe(5);
    expect(calc.discountAmount).toBeGreaterThan(0);
    expect(formatTry(34000, 'tr')).toContain('34');
  });

  it('generates a properly encoded WhatsApp URL mentioning Villa Liva in TR and DE', () => {
    const trUrl = buildWhatsAppBookingUrl({
      locale: 'tr',
      checkIn: '2027-09-10',
      checkOut: '2027-09-15',
      guests: 2,
      nights: 5,
      grandTotal: 34000,
      discountApplied: true,
      guestName: 'Burhan Kaya',
      extras: { honeymoonDecor: true, babySet: false, airportTransferNote: true },
    });

    expect(trUrl).toContain('https://wa.me/');
    expect(trUrl).toContain(encodeURIComponent('Villa Liva'));
    expect(trUrl).toContain(encodeURIComponent('Burhan Kaya'));
    expect(trUrl).toContain('2027-09-10');

    const deUrl = buildWhatsAppBookingUrl({
      locale: 'de',
      checkIn: '2027-09-10',
      checkOut: '2027-09-15',
      guests: 2,
      nights: 5,
      grandTotal: 34000,
      discountApplied: true,
      guestName: 'Lukas Weber',
      extras: { honeymoonDecor: true, babySet: false, airportTransferNote: false },
    });

    expect(deUrl).toContain(encodeURIComponent('Villa Liva'));
    expect(deUrl).toContain(encodeURIComponent('Lukas Weber'));
    expect(deUrl).toContain(encodeURIComponent('5 Nächte'));
    expect(formatTry(34000, 'de')).toBe('34.000 ₺');
  });

  it('returns German validation errors when locale is de', () => {
    const invalid = calculateBooking({
      checkIn: '2027-07-10',
      checkOut: '2027-07-12',
      guests: 2,
      extras: { honeymoonDecor: false, babySet: false, airportTransferNote: false },
      locale: 'de',
    });
    expect(invalid.valid).toBe(false);
    expect(invalid.error).toContain('Mindestaufenthalt');
  });
});
