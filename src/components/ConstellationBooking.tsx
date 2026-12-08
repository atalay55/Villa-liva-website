import { useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, Send } from 'lucide-react';
import { UI_COPY } from '../data/villaContent';
import { VILLA_MEDIA, type Locale } from '../data/villaMedia';
import {
  EXTRA_RATES_TRY,
  LONG_STAY_NIGHTS,
  MAX_GUESTS,
  buildWhatsAppBookingUrl,
  calculateBooking,
  clampGuests,
  formatTry,
  getDefaultBookingDates,
  type BookingExtras,
} from '../lib/booking';
import { VillaMedia } from './VillaMedia';

interface ConstellationBookingProps {
  locale: Locale;
}

const CONSTELLATION_NODES = [
  { x: 16, y: 20, delay: '0s' },
  { x: 34, y: 14, delay: '0.8s' },
  { x: 52, y: 24, delay: '1.6s' },
  { x: 70, y: 15, delay: '0.4s' },
  { x: 84, y: 27, delay: '1.2s' },
  { x: 25, y: 55, delay: '2.0s' },
  { x: 49, y: 63, delay: '0.5s' },
  { x: 76, y: 57, delay: '1.4s' },
];

const CONSTELLATION_EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [5, 6],
  [2, 6],
  [6, 7],
  [4, 7],
];

export function ConstellationBooking({ locale }: ConstellationBookingProps) {
  const defaults = useMemo(() => getDefaultBookingDates(), []);

  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [guests, setGuests] = useState(2);
  const [extras, setExtras] = useState<BookingExtras>({
    honeymoonDecor: false,
    babySet: false,
    airportTransferNote: false,
  });

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const copy = UI_COPY[locale];

  const calc = useMemo(
    () =>
      calculateBooking({
        checkIn,
        checkOut,
        guests,
        extras,
        locale,
      }),
    [checkIn, checkOut, guests, extras, locale],
  );

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppBookingUrl({
        locale,
        checkIn,
        checkOut,
        guests: calc.guests,
        nights: calc.nights,
        grandTotal: calc.grandTotal,
        discountApplied: calc.discountAmount > 0,
        guestName: fullName.trim() || undefined,
        extras,
      }),
    [locale, checkIn, checkOut, calc.guests, calc.nights, calc.grandTotal, calc.discountAmount, fullName, extras],
  );

  const toggleExtra = (key: keyof BookingExtras) => {
    setExtras((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!calc.valid) {
      setFormError(calc.error ?? null);
      return;
    }
    if (!fullName.trim() || !phone.trim() || !email.includes('@')) {
      setFormError(
        locale === 'tr'
          ? 'Lütfen ad soyad, geçerli bir e-posta ve telefon numarası girin.'
          : locale === 'de'
            ? 'Bitte geben Sie Ihren Namen, eine gültige E-Mail-Adresse und eine Telefonnummer an.'
            : 'Please provide your full name, a valid email address, and phone number.',
      );
      return;
    }

    setFormError(null);
    const refCode = `LIVA-${checkIn.replace(/-/g, '').slice(2, 6)}-${String(guests).padStart(2, '0')}`;
    setSubmittedRef(refCode);
  };

  const handleCopySummary = async () => {
    const summaryText =
      locale === 'tr'
        ? `Villa Liva Talep (${submittedRef ?? ''})\nTarih: ${checkIn} – ${checkOut} (${calc.nights} gece)\nMisafir: ${calc.guests}\nTahmini Tutar: ${formatTry(calc.grandTotal, locale)}\nAd Soyad: ${fullName}`
        : locale === 'de'
          ? `Villa Liva Anfrage (${submittedRef ?? ''})\nZeitraum: ${checkIn} – ${checkOut} (${calc.nights} Nächte)\nGäste: ${calc.guests}\nGeschätzter Gesamtpreis: ${formatTry(calc.grandTotal, locale)}\nName: ${fullName}`
          : `Villa Liva Request (${submittedRef ?? ''})\nDates: ${checkIn} – ${checkOut} (${calc.nights} nights)\nGuests: ${calc.guests}\nEstimated Total: ${formatTry(calc.grandTotal, locale)}\nGuest: ${fullName}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="reservation"
      className="relative overflow-hidden bg-[#0A2E6E] py-16 text-[#F7F4EE] sm:py-24 lg:py-28"
    >
      {/* Twilight Blue Backdrop with soft pool shimmer */}
      <div className="pointer-events-none absolute inset-0">
        <VillaMedia
          asset={VILLA_MEDIA.nightPoolHero}
          locale={locale}
          className="scale-105 opacity-25 blur-sm"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#094BB5]/92 via-[#0A2E6E]/88 to-[#082454]"
        />
      </div>

      {/* Illuminated SVG Constellation Network behind glass panels */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        {CONSTELLATION_EDGES.map(([a, b], idx) => (
          <line
            key={idx}
            x1={CONSTELLATION_NODES[a].x}
            y1={CONSTELLATION_NODES[a].y}
            x2={CONSTELLATION_NODES[b].x}
            y2={CONSTELLATION_NODES[b].y}
            stroke="rgba(232, 155, 60, 0.25)"
            strokeWidth="0.14"
            strokeDasharray="0.7 0.7"
          />
        ))}
        {CONSTELLATION_NODES.map((node, idx) => (
          <g key={idx} className="constellation-star" style={{ animationDelay: node.delay }}>
            <circle cx={node.x} cy={node.y} r="0.85" fill="rgba(232, 155, 60, 0.34)" />
            <circle cx={node.x} cy={node.y} r="0.32" fill="#F7F4EE" />
          </g>
        ))}
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 xl:px-24 xl:pl-48">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl leading-tight font-normal tracking-[-0.02em] text-balance text-[#F7F4EE] sm:text-5xl xl:text-6xl">
            {copy.bookingTitle}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#F7F4EE]/84 sm:text-lg">
            {copy.bookingSub}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-12 lg:items-start">
          {/* Glass Panel 1: Dates, Guests, 5+ Night Discount & Preferences */}
          <div className="rounded-2xl border border-white/25 bg-[#0B3B8C]/48 p-5 shadow-2xl backdrop-blur-xl sm:p-8 lg:col-span-5">
            <h3 className="font-display text-2xl font-normal text-[#F7F4EE]">
              {copy.summaryTitle}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block min-w-0">
                <span className="block text-xs font-medium tracking-wider text-[#F7F4EE]/78 uppercase">
                  {copy.checkIn}
                </span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    setSubmittedRef(null);
                  }}
                  className="tabular-nums mt-2 w-full min-w-0 rounded-xl border border-[#F7F4EE]/25 bg-[#0B1018]/65 px-3.5 py-2.5 text-sm text-[#F7F4EE] transition-colors focus:border-[#E89B3C] focus:outline-none"
                />
              </label>

              <label className="block min-w-0">
                <span className="block text-xs font-medium tracking-wider text-[#F7F4EE]/78 uppercase">
                  {copy.checkOut}
                </span>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => {
                    setCheckOut(e.target.value);
                    setSubmittedRef(null);
                  }}
                  className="tabular-nums mt-2 w-full min-w-0 rounded-xl border border-[#F7F4EE]/25 bg-[#0B1018]/65 px-3.5 py-2.5 text-sm text-[#F7F4EE] transition-colors focus:border-[#E89B3C] focus:outline-none"
                />
              </label>
            </div>

            {/* Guest Stepper (1-5) */}
            <div className="mt-5 flex items-center justify-between rounded-xl border border-[#F7F4EE]/20 bg-[#0B1018]/45 px-4 py-3">
              <span className="text-sm font-medium text-[#F7F4EE]">{copy.guests}</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setGuests((g) => clampGuests(g - 1))}
                  disabled={guests <= 1}
                  aria-label={
                    locale === 'tr'
                      ? 'Misafir azalt'
                      : locale === 'de'
                        ? 'Gästeanzahl verringern'
                        : 'Decrease guests'
                  }
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#F7F4EE]/25 text-[#F7F4EE] transition-colors hover:bg-[#F7F4EE]/15 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="tabular-nums min-w-[2ch] text-center text-base font-semibold text-[#F7F4EE]">
                  {guests}
                </span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => clampGuests(g + 1))}
                  disabled={guests >= MAX_GUESTS}
                  aria-label={
                    locale === 'tr'
                      ? 'Misafir artır'
                      : locale === 'de'
                        ? 'Gästeanzahl erhöhen'
                        : 'Increase guests'
                  }
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#F7F4EE]/25 text-[#F7F4EE] transition-colors hover:bg-[#F7F4EE]/15 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Villa Liva Preferences */}
            <div className="mt-6">
              <p className="text-xs font-medium tracking-wider text-[#F7F4EE]/78 uppercase">
                {copy.extrasTitle}
              </p>
              <div className="mt-3 flex flex-col gap-2.5">
                {(
                  [
                    {
                      key: 'honeymoonDecor',
                      label: copy.extraLabels.honeymoonDecor,
                      price: `${formatTry(EXTRA_RATES_TRY.honeymoonDecorFlat, locale)} ${copy.flatFee}`,
                    },
                    {
                      key: 'babySet',
                      label: copy.extraLabels.babySet,
                      price: copy.freeLabel,
                    },
                    {
                      key: 'airportTransferNote',
                      label: copy.extraLabels.airportTransferNote,
                      price: copy.quoteLabel,
                    },
                  ] as const
                ).map((item) => {
                  const checked = extras[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      onClick={() => toggleExtra(item.key)}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                        checked
                          ? 'border-[#E89B3C]/80 bg-[#E89B3C]/16 text-[#F7F4EE]'
                          : 'border-[#F7F4EE]/16 bg-[#0B1018]/35 text-[#F7F4EE]/82 hover:border-[#F7F4EE]/35'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="tabular-nums shrink-0 text-xs font-medium text-[#E89B3C]">
                        {item.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live TRY Pricing Ledger */}
            <div className="mt-6 border-t border-[#F7F4EE]/20 pt-5">
              {calc.valid ? (
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-[#F7F4EE]/84">
                    <span>
                      {copy.baseStayLabel} ({calc.nights} {copy.nightsUnit})
                    </span>
                    <span
                      className={`tabular-nums font-medium ${
                        calc.discountAmount > 0 ? 'line-through opacity-60' : ''
                      }`}
                    >
                      {formatTry(calc.baseTotal, locale)}
                    </span>
                  </div>

                  {calc.nights >= LONG_STAY_NIGHTS && calc.discountAmount > 0 && (
                    <div className="flex justify-between text-[#E89B3C]">
                      <span>{copy.longStayDiscountLabel}</span>
                      <span className="tabular-nums font-medium">
                        −{formatTry(calc.discountAmount, locale)}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between text-[#F7F4EE]/84">
                    <span>{copy.extrasCostLabel}</span>
                    <span className="tabular-nums font-medium">
                      {formatTry(calc.extrasTotal, locale)}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between border-t border-[#F7F4EE]/18 pt-3 text-base">
                    <span className="font-medium text-[#F7F4EE]">{copy.totalEstimateLabel}</span>
                    <span className="tabular-nums font-display text-3xl text-[#E89B3C]">
                      {formatTry(calc.grandTotal, locale)}
                    </span>
                  </div>
                </div>
              ) : (
                <p role="alert" className="text-sm font-medium text-[#FFD0C2]">
                  {calc.error}
                </p>
              )}

              <p className="mt-4 text-xs leading-relaxed text-[#F7F4EE]/68">
                {copy.demoNotice}
              </p>
            </div>
          </div>

          {/* Glass Panel 2: Guest Form & Direct Submission */}
          <div className="rounded-2xl border border-white/25 bg-[#0B3B8C]/48 p-5 shadow-2xl backdrop-blur-xl sm:p-8 lg:col-span-7">
            {submittedRef ? (
              <div className="py-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E89B3C] text-[#0B1018]">
                  <Check className="h-6 w-6" strokeWidth={2.2} />
                </div>
                <h3 className="font-display mt-5 text-3xl font-normal text-[#F7F4EE]">
                  {copy.successTitle}
                </h3>
                <p className="font-mono-spec mt-2 text-xs tracking-[0.16em] text-[#E89B3C] uppercase">
                  REF · {submittedRef}
                </p>
                <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#F7F4EE]/86">
                  {copy.successBody}
                </p>

                <div className="mt-6 rounded-xl border border-[#F7F4EE]/18 bg-[#0B1018]/50 p-4 text-sm text-[#F7F4EE]/90">
                  <div className="tabular-nums flex flex-wrap gap-x-6 gap-y-2">
                    <span>
                      <strong>{checkIn}</strong> → <strong>{checkOut}</strong> ({calc.nights}{' '}
                      {copy.nightsUnit})
                    </span>
                    <span>
                      {calc.guests} {copy.guests}
                    </span>
                    <span className="text-[#E89B3C]">{formatTry(calc.grandTotal, locale)}</span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F7F4EE] px-5 py-3 text-xs font-semibold tracking-wider text-[#0B1018] uppercase transition-colors hover:bg-[#E89B3C]"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? copy.copiedSummary : copy.copySummary}</span>
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F7F4EE]/30 px-5 py-3 text-xs font-semibold tracking-wider text-[#F7F4EE] uppercase transition-colors hover:bg-[#F7F4EE]/12"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{copy.whatsappBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="cursor-pointer px-4 py-3 text-xs font-medium tracking-wider text-[#F7F4EE]/78 uppercase underline underline-offset-4 hover:text-[#F7F4EE]"
                  >
                    {copy.newRequest}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-display text-2xl font-normal text-[#F7F4EE]">
                  {copy.guestInfoTitle}
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className="block text-xs font-medium tracking-wider text-[#F7F4EE]/78 uppercase">
                      {copy.fullName}
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={copy.fullNamePlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#F7F4EE]/25 bg-[#0B1018]/65 px-4 py-3 text-sm text-[#F7F4EE] placeholder-[#F7F4EE]/45 focus:border-[#E89B3C] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-xs font-medium tracking-wider text-[#F7F4EE]/78 uppercase">
                      {copy.email}
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.emailPlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#F7F4EE]/25 bg-[#0B1018]/65 px-4 py-3 text-sm text-[#F7F4EE] placeholder-[#F7F4EE]/45 focus:border-[#E89B3C] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-xs font-medium tracking-wider text-[#F7F4EE]/78 uppercase">
                      {copy.phone}
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={copy.phonePlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#F7F4EE]/25 bg-[#0B1018]/65 px-4 py-3 text-sm text-[#F7F4EE] placeholder-[#F7F4EE]/45 focus:border-[#E89B3C] focus:outline-none"
                    />
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="block text-xs font-medium tracking-wider text-[#F7F4EE]/78 uppercase">
                      {copy.notes}
                    </span>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={copy.notesPlaceholder}
                      className="mt-2 w-full resize-none rounded-xl border border-[#F7F4EE]/25 bg-[#0B1018]/65 px-4 py-3 text-sm text-[#F7F4EE] placeholder-[#F7F4EE]/45 focus:border-[#E89B3C] focus:outline-none"
                    />
                  </label>
                </div>

                {formError && (
                  <p role="alert" className="mt-4 text-sm font-medium text-[#FFD0C2]">
                    {formError}
                  </p>
                )}

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#F7F4EE] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0B1018] uppercase shadow-lg transition-colors hover:bg-[#E89B3C] sm:w-auto"
                  >
                    <Send className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>{copy.submitBtn}</span>
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F7F4EE]/30 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F7F4EE] uppercase transition-colors hover:bg-[#F7F4EE]/12 sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                    <span>{copy.whatsappBtn}</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
