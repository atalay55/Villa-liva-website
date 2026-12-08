import { useState } from 'react';
import { ArrowUpRight, Menu, Plus, X } from 'lucide-react';
import { CHAPTERS, UI_COPY } from '../data/villaContent';
import type { Locale } from '../data/villaMedia';

interface ArchitecturalHudProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  activeChapterId: string;
  scrollProgress: number;
  onNavigate: (id: string) => void;
}

export function ArchitecturalHud({
  locale,
  onLocaleChange,
  activeChapterId,
  scrollProgress,
  onNavigate,
}: ArchitecturalHudProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const activeMeta = CHAPTERS.find((c) => c.id === activeChapterId) ?? CHAPTERS[0];
  const isLightBackdrop = activeMeta.theme === 'light';
  const copy = UI_COPY[locale];

  const inkColor = isLightBackdrop ? 'text-[#0F2138]' : 'text-[#F7F4EE]';
  const mutedInk = isLightBackdrop ? 'text-[#0F2138]/70' : 'text-[#F7F4EE]/78';
  const borderLine = isLightBackdrop ? 'border-[#0F2138]/14' : 'border-white/22';
  const pillSurface = isLightBackdrop
    ? 'bg-[#0B5ED7] text-[#F7F4EE] hover:bg-[#0847A6]'
    : 'bg-[#F7F4EE] text-[#0F2138] hover:bg-[#FFD38C]';

  const showBottomSticky =
    !menuOpen && activeChapterId !== 'hero' && activeChapterId !== 'reservation';

  const handleJump = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Architectural corner hairline frame (only on large xl screens so mobile/tablet stay spacious) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-4 z-30 hidden border transition-colors duration-500 xl:block ${borderLine}`}
      >
        <Plus className={`absolute -top-2 -left-2 h-4 w-4 ${mutedInk}`} strokeWidth={1.25} />
        <Plus className={`absolute -top-2 -right-2 h-4 w-4 ${mutedInk}`} strokeWidth={1.25} />
        <Plus className={`absolute -bottom-2 -left-2 h-4 w-4 ${mutedInk}`} strokeWidth={1.25} />
        <Plus className={`absolute -bottom-2 -right-2 h-4 w-4 ${mutedInk}`} strokeWidth={1.25} />
      </div>

      {/* Top HUD Header */}
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 px-3.5 pt-3.5 sm:px-8 sm:pt-7">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 sm:gap-4">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleJump('hero');
            }}
            className={`pointer-events-auto inline-flex shrink-0 items-center gap-2 rounded-full px-2.5 py-1.5 backdrop-blur-md transition-colors duration-300 sm:gap-3 sm:px-3.5 sm:py-2 ${
              isLightBackdrop
                ? 'bg-white/88 text-[#0F2138] ring-1 ring-[#0F2138]/12 shadow-sm'
                : 'bg-[#082454]/72 text-[#F7F4EE] ring-1 ring-white/22'
            }`}
          >
            <svg
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="h-5 w-5 shrink-0 sm:h-6 sm:w-6"
            >
              <circle cx="14" cy="11" r="5.25" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M4.5 21.5C8 18.5 11.2 18.5 14 20.5C16.8 22.5 20 22.5 23.5 19.5"
                stroke="#E89B3C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-sm font-medium tracking-wide sm:text-lg">
              {copy.brandName}
            </span>
          </a>

          <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2.5">
            <div
              role="group"
              aria-label="Language switch"
              className={`inline-flex items-center rounded-full p-0.5 text-[11px] font-medium tracking-wider backdrop-blur-md transition-colors duration-300 sm:p-1 sm:text-xs ${
                isLightBackdrop
                  ? 'bg-white/88 text-[#0F2138] ring-1 ring-[#0F2138]/14 shadow-sm'
                  : 'bg-[#082454]/72 text-[#F7F4EE] ring-1 ring-white/22'
              }`}
            >
              {(['tr', 'en', 'de'] as const).map((lang) => {
                const active = locale === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => onLocaleChange(lang)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full px-2 py-1 uppercase transition-colors sm:px-2.5 ${
                      active
                        ? isLightBackdrop
                          ? 'bg-[#0F2138] text-[#F7F4EE]'
                          : 'bg-[#F7F4EE] text-[#0F2138]'
                        : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleJump('reservation')}
              className={`hidden cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase shadow-sm transition-all duration-300 sm:inline-flex sm:px-5 sm:py-2.5 ${pillSurface}`}
            >
              <span>{copy.reserveBtn}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </button>

            {/* Mobile & Tablet Chapter Navigation Drawer Toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full backdrop-blur-md transition-colors xl:hidden ${
                isLightBackdrop
                  ? 'bg-white/88 text-[#0F2138] ring-1 ring-[#0F2138]/14 shadow-sm'
                  : 'bg-[#082454]/72 text-[#F7F4EE] ring-1 ring-white/22'
              }`}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Slide-Down Glass Navigation Panel */}
        {menuOpen && (
          <nav
            aria-label="Mobile chapters"
            className={`pointer-events-auto mx-auto mt-3 max-w-[1440px] rounded-2xl p-4 shadow-2xl backdrop-blur-xl xl:hidden ${
              isLightBackdrop
                ? 'bg-white/95 text-[#0F2138] ring-1 ring-[#0F2138]/12'
                : 'bg-[#082454]/95 text-[#F7F4EE] ring-1 ring-white/20'
            }`}
          >
            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {CHAPTERS.map((chapter) => {
                const isCurrent = chapter.id === activeChapterId;
                return (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => handleJump(chapter.id)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                        isCurrent
                          ? isLightBackdrop
                            ? 'bg-[#0B5ED7]/10 text-[#0B5ED7]'
                            : 'bg-white/12 text-[#FFD38C]'
                          : isLightBackdrop
                            ? 'hover:bg-[#0F2138]/5'
                            : 'hover:bg-white/8'
                      }`}
                    >
                      <span>{chapter.label[locale]}</span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isCurrent
                            ? isLightBackdrop
                              ? 'bg-[#0B5ED7]'
                              : 'bg-[#FFD38C]'
                            : 'opacity-30 bg-current'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => handleJump('reservation')}
              className={`mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wider uppercase sm:hidden ${pillSurface}`}
            >
              <span>{copy.reserveBtn}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </nav>
        )}
      </header>

      {/* Desktop Left Chapter Navigation Rail (xl+ only to keep tablets/laptops uncluttered) */}
      <nav
        aria-label="Page chapters"
        className="pointer-events-none fixed top-1/2 left-8 z-40 hidden -translate-y-1/2 flex-col items-start gap-4 xl:flex"
      >
        <div
          className={`relative flex flex-col gap-3.5 border-l pl-3.5 transition-colors duration-500 ${
            isLightBackdrop ? 'border-[#0F2138]/18' : 'border-white/22'
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute top-0 -left-[1px] w-[2px] transition-[height] duration-150 ${
              isLightBackdrop ? 'bg-[#0B5ED7]' : 'bg-[#FFD38C]'
            }`}
            style={{ height: `${Math.round(scrollProgress * 100)}%` }}
          />
          {CHAPTERS.map((chapter) => {
            const isCurrent = chapter.id === activeChapterId;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleJump(chapter.id)}
                className={`pointer-events-auto group flex cursor-pointer items-center gap-2.5 text-left text-[11px] font-medium tracking-[0.14em] uppercase transition-all duration-200 ${
                  isCurrent ? `${inkColor} opacity-100` : `${mutedInk} opacity-65 hover:opacity-100`
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-transform duration-200 ${
                    isCurrent
                      ? isLightBackdrop
                        ? 'scale-125 bg-[#0B5ED7]'
                        : 'scale-125 bg-[#FFD38C]'
                      : isLightBackdrop
                        ? 'bg-[#0F2138]/35'
                        : 'bg-white/45'
                  }`}
                />
                <span>{chapter.label[locale]}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Subtle Bottom Sticky Booking Pill */}
      <div
        className={`pointer-events-none fixed bottom-4 left-1/2 z-40 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 transition-all duration-300 sm:bottom-7 ${
          showBottomSticky ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <div
          className={`pointer-events-auto flex items-center gap-2.5 rounded-full px-3.5 py-2 text-[11px] shadow-lg backdrop-blur-md sm:gap-4 sm:px-5 sm:py-2.5 sm:text-xs ${
            isLightBackdrop
              ? 'bg-[#0F2138]/92 text-[#F7F4EE] ring-1 ring-[#0F2138]/20'
              : 'bg-[#082454]/92 text-[#F7F4EE] ring-1 ring-white/24'
          }`}
        >
          <span className="tabular-nums whitespace-nowrap text-[#F7F4EE]/92">
            {copy.stickyPrefix} <strong className="font-semibold text-[#E89B3C]">6.500 ₺+</strong>
            <span className="hidden opacity-75 sm:inline"> · {copy.stickyDiscountHint}</span>
          </span>
          <span aria-hidden="true" className="h-3.5 w-px bg-[#F7F4EE]/25" />
          <button
            type="button"
            onClick={() => handleJump('reservation')}
            className="cursor-pointer whitespace-nowrap font-semibold tracking-wider text-[#F7F4EE] uppercase transition-colors hover:text-[#E89B3C]"
          >
            {copy.stickyJump}
          </button>
        </div>
      </div>
    </>
  );
}
