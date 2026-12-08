import type { Locale } from '../data/villaMedia';

export const MIN_NIGHTS = 3;
export const MAX_GUESTS = 5;
export const LONG_STAY_NIGHTS = 5;
export const LONG_STAY_DISCOUNT_RATE = 0.15;

export const SEASON_RATES_TRY = {
  low: 6500, // Nov - Apr
  mid: 8000, // May, Jun, Sep, Oct
  high: 10500, // Jul - Aug
} as const;

export const EXTRA_RATES_TRY = {
  honeymoonDecorFlat: 2500,
  babySetFlat: 0,
  airportTransferFlat: 0,
} as const;

export interface BookingExtras {
  honeymoonDecor: boolean;
  babySet: boolean;
  airportTransferNote: boolean;
}

export interface BookingInput {
  checkIn: string;
  checkOut: string;
  guests: number;
  extras: BookingExtras;
  locale: Locale;
}

export interface BookingCalculation {
  valid: boolean;
  error?: string;
  nights: number;
  guests: number;
  baseTotal: number;
  discountAmount: number;
  discountedBaseTotal: number;
  extrasTotal: number;
  grandTotal: number;
  averageNightly: number;
}

export function clampGuests(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(MAX_GUESTS, Math.max(1, Math.round(value)));
}

export function getNightlyRateForDate(date: Date): number {
  const month = date.getMonth() + 1; // 1..12
  if (month === 7 || month === 8) return SEASON_RATES_TRY.high;
  if (month === 5 || month === 6 || month === 9 || month === 10) return SEASON_RATES_TRY.mid;
  return SEASON_RATES_TRY.low;
}

function parseIsoDate(iso: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d, 12, 0, 0, 0);
  if (
    Number.isNaN(date.getTime()) ||
    date.getFullYear() !== y ||
    date.getMonth() !== m - 1 ||
    date.getDate() !== d
  ) {
    return null;
  }
  return date;
}

function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultBookingDates(referenceDate = new Date()): { checkIn: string; checkOut: string } {
  const start = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate(), 12, 0, 0);
  start.setDate(start.getDate() + 14);
  const end = new Date(start.getTime());
  end.setDate(end.getDate() + 5);
  return {
    checkIn: formatIsoDate(start),
    checkOut: formatIsoDate(end),
  };
}

export function calculateBooking(input: BookingInput): BookingCalculation {
  const guests = clampGuests(input.guests);
  const start = parseIsoDate(input.checkIn);
  const end = parseIsoDate(input.checkOut);

  if (!start || !end) {
    return {
      valid: false,
      error:
        input.locale === 'tr'
          ? 'Lütfen geçerli bir giriş ve çıkış tarihi seçin.'
          : input.locale === 'de'
            ? 'Bitte wählen Sie ein gültiges An- und Abreisedatum.'
            : 'Please choose valid check-in and check-out dates.',
      nights: 0,
      guests,
      baseTotal: 0,
      discountAmount: 0,
      discountedBaseTotal: 0,
      extrasTotal: 0,
      grandTotal: 0,
      averageNightly: 0,
    };
  }

  const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) {
    return {
      valid: false,
      error:
        input.locale === 'tr'
          ? 'Çıkış tarihi giriş tarihinden sonra olmalıdır.'
          : input.locale === 'de'
            ? 'Das Abreisedatum muss nach dem Anreisedatum liegen.'
            : 'Check-out date must be after check-in.',
      nights: 0,
      guests,
      baseTotal: 0,
      discountAmount: 0,
      discountedBaseTotal: 0,
      extrasTotal: 0,
      grandTotal: 0,
      averageNightly: 0,
    };
  }

  if (diffDays < MIN_NIGHTS) {
    return {
      valid: false,
      error:
        input.locale === 'tr'
          ? `Minimum konaklama süresi ${MIN_NIGHTS} gecedir.`
          : input.locale === 'de'
            ? `Der Mindestaufenthalt beträgt ${MIN_NIGHTS} Nächte.`
            : `Minimum stay is ${MIN_NIGHTS} nights.`,
      nights: diffDays,
      guests,
      baseTotal: 0,
      discountAmount: 0,
      discountedBaseTotal: 0,
      extrasTotal: 0,
      grandTotal: 0,
      averageNightly: 0,
    };
  }

  let baseTotal = 0;
  const cursor = new Date(start.getTime());
  for (let i = 0; i < diffDays; i++) {
    baseTotal += getNightlyRateForDate(cursor);
    cursor.setDate(cursor.getDate() + 1);
  }

  const discountAmount =
    diffDays >= LONG_STAY_NIGHTS ? Math.round(baseTotal * LONG_STAY_DISCOUNT_RATE) : 0;
  const discountedBaseTotal = baseTotal - discountAmount;

  let extrasTotal = 0;
  if (input.extras.honeymoonDecor) extrasTotal += EXTRA_RATES_TRY.honeymoonDecorFlat;
  if (input.extras.babySet) extrasTotal += EXTRA_RATES_TRY.babySetFlat;
  if (input.extras.airportTransferNote) extrasTotal += EXTRA_RATES_TRY.airportTransferFlat;

  const grandTotal = discountedBaseTotal + extrasTotal;

  return {
    valid: true,
    nights: diffDays,
    guests,
    baseTotal,
    discountAmount,
    discountedBaseTotal,
    extrasTotal,
    grandTotal,
    averageNightly: Math.round(discountedBaseTotal / diffDays),
  };
}

export function formatTry(amount: number, locale: Locale): string {
  const numberLocale = locale === 'tr' ? 'tr-TR' : locale === 'de' ? 'de-DE' : 'en-US';
  const formatted = new Intl.NumberFormat(numberLocale, {
    maximumFractionDigits: 0,
  }).format(amount);
  return locale === 'en' ? `₺${formatted}` : `${formatted} ₺`;
}

export interface WhatsAppBookingPayload {
  locale: Locale;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  grandTotal: number;
  discountApplied: boolean;
  guestName?: string;
  extras: BookingExtras;
}

export function buildWhatsAppBookingUrl(payload: WhatsAppBookingPayload): string {
  const { locale, checkIn, checkOut, guests, nights, grandTotal, discountApplied, guestName, extras } =
    payload;
  const activeExtras: string[] = [];

  if (extras.honeymoonDecor) {
    activeExtras.push(
      locale === 'tr'
        ? 'Balayı Süslemesi'
        : locale === 'de'
          ? 'Flitterwochen-Dekoration'
          : 'Honeymoon Setup',
    );
  }
  if (extras.babySet) {
    activeExtras.push(
      locale === 'tr'
        ? 'Bebek Yatağı & Mama Sandalyesi'
        : locale === 'de'
          ? 'Babybett & Hochstuhl'
          : 'Baby Cot & High Chair',
    );
  }
  if (extras.airportTransferNote) {
    activeExtras.push(
      locale === 'tr'
        ? 'Dalaman Transfer Bilgisi'
        : locale === 'de'
          ? 'Flughafentransfer Dalaman'
          : 'Dalaman Transfer Quote',
    );
  }

  const extrasText =
    activeExtras.length > 0
      ? activeExtras.join(', ')
      : locale === 'tr'
        ? 'Yok'
        : locale === 'de'
          ? 'Keine'
          : 'None';

  const discountLine = discountApplied
    ? locale === 'tr'
      ? ' (5+ gece %15 indirim dahil)'
      : locale === 'de'
        ? ' (inkl. 15 % Rabatt ab 5 Nächten)'
        : ' (incl. 15% 5+ night discount)'
    : '';

  const message =
    locale === 'tr'
      ? `Merhaba Villa Liva ekibi,\nMüsaitlik & rezervasyon talebi:\n• Tarih: ${checkIn} – ${checkOut} (${nights} gece)\n• Misafir: ${guests} kişi\n• Tercihler: ${extrasText}\n• Tahmini Tutar: ${formatTry(grandTotal, locale)}${discountLine}${guestName ? `\n• Ad Soyad: ${guestName}` : ''}`
      : locale === 'de'
        ? `Hallo Villa Liva Team,\nBuchungsanfrage:\n• Zeitraum: ${checkIn} – ${checkOut} (${nights} Nächte)\n• Gäste: ${guests} Personen\n• Wünsche: ${extrasText}\n• Geschätzter Gesamtpreis: ${formatTry(grandTotal, locale)}${discountLine}${guestName ? `\n• Name: ${guestName}` : ''}`
        : `Hello Villa Liva team,\nAvailability request:\n• Dates: ${checkIn} – ${checkOut} (${nights} nights)\n• Guests: ${guests}\n• Preferences: ${extrasText}\n• Estimated Total: ${formatTry(grandTotal, locale)}${discountLine}${guestName ? `\n• Guest: ${guestName}` : ''}`;

  return `https://wa.me/905320000000?text=${encodeURIComponent(message)}`;
}
