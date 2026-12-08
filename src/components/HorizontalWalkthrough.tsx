import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { UI_COPY, WALKTHROUGH_STOPS } from '../data/villaContent';
import { VILLA_MEDIA, type Locale, type MediaAspect } from '../data/villaMedia';
import { VillaMedia } from './VillaMedia';

gsap.registerPlugin(ScrollTrigger);

interface HorizontalWalkthroughProps {
  locale: Locale;
  onScrollToY?: (y: number) => void;
}

function getExhibitionFrameClass(aspect: MediaAspect): string {
  if (aspect === 'portrait') {
    return 'aspect-[9/16] w-full max-w-[280px] sm:max-w-[320px] lg:h-[58svh] lg:w-auto';
  }
  if (aspect === 'square') {
    return 'aspect-square w-full max-w-[420px] lg:h-[56svh] lg:w-auto';
  }
  return 'aspect-[16/9] w-full max-w-[640px]';
}

export function HorizontalWalkthrough({ locale, onScrollToY }: HorizontalWalkthroughProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const copy = UI_COPY[locale];

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 1024px) and (min-height: 640px)',
      () => {
        const getScrollDistance = () => Math.max(0, track.scrollWidth - section.clientWidth);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            scrub: reducedMotion ? true : 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              setProgress(self.progress);
              setActiveIndex(Math.round(self.progress * (WALKTHROUGH_STOPS.length - 1)));
            },
          },
        });

        triggerRef.current = tween.scrollTrigger ?? null;

        return () => {
          triggerRef.current = null;
        };
      },
      section,
    );

    return () => mm.revert();
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(WALKTHROUGH_STOPS.length - 1, index));
      const st = triggerRef.current;
      if (!st) return;

      const targetY =
        st.start + (clamped / (WALKTHROUGH_STOPS.length - 1)) * (st.end - st.start);

      if (onScrollToY) {
        onScrollToY(targetY);
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    },
    [onScrollToY],
  );

  return (
    <section
      id="walkthrough"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#0F2138]/10 bg-[#F4EFE6] text-[#0F2138]"
    >
      {/* Chapter Intro Header */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-5 pt-16 pb-8 sm:px-10 lg:pointer-events-none lg:absolute lg:top-16 lg:right-0 lg:left-0 lg:px-14 lg:pt-0 xl:px-24 xl:pl-48">
        <div className="max-w-lg">
          <h2 className="font-display text-3xl leading-tight font-normal tracking-[-0.02em] text-[#0F2138] sm:text-4xl">
            {copy.walkthroughTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#3F4E60] sm:text-base">
            {copy.walkthroughLead}
          </p>
        </div>
      </div>

      {/* Pinned horizontal track on lg+ (1024px+); clean vertical stack on mobile & tablet */}
      <div
        ref={trackRef}
        className="flex flex-col gap-12 px-5 pb-16 sm:px-10 lg:h-[100svh] lg:w-max lg:flex-row lg:gap-0 lg:px-0 lg:pb-0"
      >
        {WALKTHROUGH_STOPS.map((stop, idx) => {
          const asset = VILLA_MEDIA[stop.mediaId];
          const isActive = idx === activeIndex;

          return (
            <article
              key={stop.id}
              onClick={() => {
                if (!isActive) goToSlide(idx);
              }}
              className={`relative grid w-full grid-cols-1 items-center gap-7 border-b border-[#0F2138]/12 pb-12 last:border-b-0 lg:h-[100svh] lg:w-[88vw] lg:shrink-0 lg:grid-cols-12 lg:gap-10 lg:border-r lg:border-b-0 lg:border-[#0F2138]/12 lg:px-14 lg:pt-28 lg:pb-16 xl:w-[85vw] xl:pl-48 ${
                !isActive ? 'lg:cursor-pointer' : ''
              }`}
            >
              {/* Narrative Column */}
              <div className="order-2 lg:order-1 lg:col-span-5">
                <h3 className="font-display text-2xl leading-[1.12] font-normal tracking-[-0.02em] text-[#0F2138] sm:text-4xl xl:text-5xl">
                  {stop.title[locale]}
                </h3>
                <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#3F4E60] sm:mt-4 sm:text-base">
                  {stop.description[locale]}
                </p>
                <p className="font-mono-spec mt-5 inline-block border-t border-[#0B5ED7]/40 pt-3 text-xs font-medium tracking-[0.12em] text-[#0B5ED7] uppercase sm:mt-6">
                  {stop.metric[locale]}
                </p>
              </div>

              {/* Proportion-Locked Real Photo/Video Exhibition Frame with Crisp White Mat */}
              <div className="order-1 flex justify-center lg:order-2 lg:col-span-7 lg:justify-end">
                <div
                  className={`relative overflow-hidden rounded-2xl bg-white p-2 shadow-xl ring-1 ring-[#0F2138]/10 ${getExhibitionFrameClass(
                    asset.aspect,
                  )}`}
                >
                  <div className="h-full w-full overflow-hidden rounded-xl bg-[#EAE3D5]">
                    <VillaMedia asset={asset} locale={locale} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Desktop bottom architectural progress line + Prev/Next slide controls */}
      <div className="pointer-events-none absolute right-14 bottom-7 left-14 z-20 hidden items-center gap-6 lg:flex xl:right-24 xl:left-48">
        <div className="h-px flex-1 bg-[#0F2138]/16">
          <div
            className="h-full bg-[#0B5ED7] transition-[width] duration-75"
            style={{ width: `${Math.max(8, Math.round(progress * 100))}%` }}
          />
        </div>

        <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#0F2138]/15 bg-white/92 px-3 py-1.5 shadow-sm backdrop-blur-md">
          <button
            type="button"
            onClick={() => goToSlide(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label={
              locale === 'tr'
                ? 'Önceki mekân'
                : locale === 'de'
                  ? 'Vorheriger Bereich'
                  : 'Previous space'
            }
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#0F2138] transition-colors hover:bg-[#0F2138]/10 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
          </button>

          <span className="font-mono-spec min-w-[5ch] text-center text-xs font-medium tracking-wider text-[#0F2138]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(WALKTHROUGH_STOPS.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={() => goToSlide(activeIndex + 1)}
            disabled={activeIndex === WALKTHROUGH_STOPS.length - 1}
            aria-label={
              locale === 'tr'
                ? 'Sonraki mekân'
                : locale === 'de'
                  ? 'Nächster Bereich'
                  : 'Next space'
            }
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#0F2138] transition-colors hover:bg-[#0F2138]/10 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </section>
  );
}
