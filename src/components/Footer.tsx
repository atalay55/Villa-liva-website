import { UI_COPY, VILLA_COORDS } from '../data/villaContent';
import type { Locale } from '../data/villaMedia';

interface FooterProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
}

export function Footer({ locale, onLocaleChange }: FooterProps) {
  const copy = UI_COPY[locale];

  return (
    <footer className="border-t border-white/15 bg-[#082454] pt-14 pb-24 text-[#F7F4EE] sm:pb-16">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 px-5 sm:px-10 lg:flex-row lg:items-end lg:px-14 xl:px-24 xl:pl-48">
        <div className="max-w-md">
          <div className="flex items-center gap-3">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <circle cx="14" cy="11" r="5.25" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M4.5 21.5C8 18.5 11.2 18.5 14 20.5C16.8 22.5 20 22.5 23.5 19.5"
                stroke="#E89B3C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-xl tracking-wide">{copy.brandName}</span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#F7F4EE]/76">
            {copy.footerTagline}
          </p>
          <p className="font-mono-spec mt-4 text-xs tracking-wider text-[#F7F4EE]/70">
            <a
              href={VILLA_COORDS.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[#E89B3C]/60 underline-offset-4 transition-colors hover:text-[#FFD38C]"
            >
              Antalya · Kalkan · {VILLA_COORDS.display}
            </a>{' '}
            · info@villaliva-kalkan.com
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-end">
          <div className="flex items-center gap-3 text-xs tracking-wider uppercase">
            <button
              type="button"
              onClick={() => onLocaleChange('tr')}
              className={`cursor-pointer ${
                locale === 'tr' ? 'font-semibold text-[#E89B3C]' : 'text-[#F7F4EE]/65 hover:text-[#F7F4EE]'
              }`}
            >
              Türkçe
            </button>
            <span aria-hidden="true" className="text-[#F7F4EE]/25">/</span>
            <button
              type="button"
              onClick={() => onLocaleChange('en')}
              className={`cursor-pointer ${
                locale === 'en' ? 'font-semibold text-[#E89B3C]' : 'text-[#F7F4EE]/65 hover:text-[#F7F4EE]'
              }`}
            >
              English
            </button>
            <span aria-hidden="true" className="text-[#F7F4EE]/25">/</span>
            <button
              type="button"
              onClick={() => onLocaleChange('de')}
              className={`cursor-pointer ${
                locale === 'de' ? 'font-semibold text-[#E89B3C]' : 'text-[#F7F4EE]/65 hover:text-[#F7F4EE]'
              }`}
            >
              Deutsch
            </button>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-[#F7F4EE]/62 lg:text-right">
            {copy.footerNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
