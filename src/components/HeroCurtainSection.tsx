import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Moon, Pause, Play, Sun } from 'lucide-react';
import { UI_COPY } from '../data/villaContent';
import { VILLA_MEDIA, type Locale } from '../data/villaMedia';
import { VillaMedia } from './VillaMedia';

gsap.registerPlugin(ScrollTrigger);

interface HeroCurtainSectionProps {
  locale: Locale;
  onExplore: () => void;
}

export function HeroCurtainSection({ locale, onExplore }: HeroCurtainSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameWrapRef = useRef<HTMLDivElement | null>(null);
  const leftCurtainRef = useRef<HTMLDivElement | null>(null);
  const rightCurtainRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const reelVideoRef = useRef<HTMLVideoElement | null>(null);

  const [heroMode, setHeroMode] = useState<'day' | 'night'>('day');
  const [reelPlaying, setReelPlaying] = useState(true);

  const copy = UI_COPY[locale];
  const dayAsset = VILLA_MEDIA.dayPrivatePool;
  const reelAsset = VILLA_MEDIA.nightPoolReel;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 1024px) and (min-height: 640px)',
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=100%',
            scrub: reducedMotion ? true : 0.9,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          leftCurtainRef.current,
          { xPercent: -78, skewY: 0 },
          { xPercent: -104, skewY: 1.5, ease: 'power2.inOut' },
          0,
        )
          .fromTo(
            rightCurtainRef.current,
            { xPercent: 78, skewY: 0 },
            { xPercent: 104, skewY: -1.5, ease: 'power2.inOut' },
            0,
          )
          .fromTo(
            frameWrapRef.current,
            { scale: 1.03 },
            { scale: 1, ease: 'none' },
            0,
          )
          .to(
            contentRef.current,
            { yPercent: -6, ease: 'none' },
            0,
          );
      },
      section,
    );

    return () => mm.revert();
  }, []);

  const toggleReel = () => {
    const video = reelVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setReelPlaying(true);
    } else {
      video.pause();
      setReelPlaying(false);
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#F6F1E7] text-[#0F2138]"
    >
      {/* Sunlit Cerulean Sky Wash + Soft Warm Sand Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 18%, rgba(11, 94, 215, 0.14) 0%, rgba(11, 94, 215, 0.04) 42%, transparent 72%), radial-gradient(circle at 18% 85%, rgba(232, 155, 60, 0.10) 0%, transparent 55%)',
        }}
      />

      {/* Sculpted sheer linen curtains parting smoothly on desktop scroll */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        className="linen-curtain-left pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[34vw] will-change-transform lg:block"
        style={{ transform: 'translateX(-78%)' }}
      />
      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        className="linen-curtain-right pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-[34vw] will-change-transform lg:block"
        style={{ transform: 'translateX(78%)' }}
      />

      {/* Split Sunlit Editorial Opening */}
      <div
        ref={contentRef}
        className="relative z-20 mx-auto grid min-h-[100svh] max-w-[1440px] grid-cols-1 items-center gap-8 px-5 pt-22 pb-12 sm:px-10 sm:pt-28 sm:pb-16 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:pt-24 xl:px-24 xl:pl-48"
      >
        <div className="lg:col-span-6">
          <h1 className="font-display text-[2.15rem] leading-[1.07] font-normal tracking-[-0.025em] text-balance text-[#0F2138] sm:text-5xl xl:text-[4.1rem]">
            {copy.heroTitle}
          </h1>
          <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-[#3F4E60] sm:mt-5 sm:text-lg">
            {copy.heroSub}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-5">
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#0B5ED7] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F7F4EE] uppercase shadow-md transition-colors duration-200 hover:bg-[#0847A6] sm:px-7 sm:py-3.5"
            >
              <span>{copy.heroScrollCue}</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                strokeWidth={1.8}
              />
            </button>

            <span className="font-mono-spec text-[11px] font-medium tracking-[0.08em] text-[#B86326] uppercase sm:text-xs sm:tracking-[0.1em]">
              {copy.heroSpecsLine}
            </span>
          </div>
        </div>

        {/* Right: Crisp White-Matted Sunlit Pool Frame + Instant Day/Night Video Toggle */}
        <div className="flex flex-col items-center lg:col-span-6 lg:items-end">
          <div
            ref={frameWrapRef}
            className="relative w-full max-w-[460px] rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-[#0F2138]/10 will-change-transform sm:p-2.5 lg:max-w-[480px]"
          >
            {heroMode === 'day' ? (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAE3D5] sm:aspect-square">
                <VillaMedia asset={dayAsset} locale={locale} priority />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F2138]/78 via-[#0F2138]/24 to-transparent"
                />
                <p className="absolute right-3.5 bottom-3.5 left-3.5 text-xs font-medium text-[#F7F4EE] sm:right-4 sm:bottom-4 sm:left-4">
                  {dayAsset.caption[locale]}
                </p>
              </div>
            ) : (
              <div className="relative mx-auto aspect-[9/16] max-h-[54svh] w-auto overflow-hidden rounded-xl bg-[#0F2138] sm:max-h-[60svh]">
                <video
                  ref={reelVideoRef}
                  src={reelAsset.src}
                  poster={reelAsset.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label={reelAsset.alt[locale]}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F2138]/85 to-transparent"
                />
                <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between gap-2">
                  <span className="font-mono-spec text-[11px] tracking-wider text-[#F7F4EE] uppercase">
                    {copy.heroReelCaption}
                  </span>
                  <button
                    type="button"
                    onClick={toggleReel}
                    aria-label={reelPlaying ? 'Pause video' : 'Play video'}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#F7F4EE]/35 bg-[#0F2138]/70 text-[#F7F4EE] backdrop-blur-md transition-colors hover:border-[#FFD38C] hover:text-[#FFD38C]"
                  >
                    {reelPlaying ? (
                      <Pause className="h-3.5 w-3.5" strokeWidth={2} />
                    ) : (
                      <Play className="h-3.5 w-3.5 translate-x-[1px]" strokeWidth={2} />
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Day / Night Quick Switch Pill */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 pb-0.5 sm:mt-2.5 sm:px-1.5">
              <div
                role="tablist"
                aria-label="Pool atmosphere toggle"
                className="inline-flex rounded-full bg-[#F6F1E7] p-1 ring-1 ring-[#0F2138]/10"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={heroMode === 'day'}
                  onClick={() => setHeroMode('day')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
                    heroMode === 'day'
                      ? 'bg-[#0B5ED7] text-[#F7F4EE]'
                      : 'text-[#3F4E60] hover:text-[#0F2138]'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>{copy.heroDayLabel}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={heroMode === 'night'}
                  onClick={() => {
                    setHeroMode('night');
                    setReelPlaying(true);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
                    heroMode === 'night'
                      ? 'bg-[#0F2138] text-[#F7F4EE]'
                      : 'text-[#3F4E60] hover:text-[#0F2138]'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>{copy.heroNightLabel}</span>
                </button>
              </div>

              <span className="font-mono-spec hidden text-[11px] font-medium text-[#3F4E60] sm:inline">
                {copy.locationTag}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
