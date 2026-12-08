import { useState } from 'react';
import { Plus } from 'lucide-react';
import { UI_COPY, VILLA_FAQS } from '../data/villaContent';
import type { Locale } from '../data/villaMedia';

interface SkyFaqSectionProps {
  locale: Locale;
}

export function SkyFaqSection({ locale }: SkyFaqSectionProps) {
  const [openId, setOpenId] = useState<string>(VILLA_FAQS[0].id);

  const copy = UI_COPY[locale];

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#0B5ED7] py-16 text-[#F7F4EE] sm:py-24 lg:py-28"
    >
      {/* Luminous Mediterranean daytime sky wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 12%, rgba(135, 202, 255, 0.34) 0%, rgba(11, 94, 215, 0.94) 55%, #094BB5 100%)',
        }}
      />

      {/* Delicate sunlit architectural side lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-12 left-1/2 hidden w-[min(920px,82vw)] -translate-x-1/2 border-x border-white/18 md:block"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-10">
        <h2 className="font-display text-center text-3xl leading-tight font-normal tracking-[-0.02em] text-balance text-[#F7F4EE] sm:text-5xl">
          {copy.faqTitle}
        </h2>

        <div className="mt-12 divide-y divide-white/25 border-y border-white/25">
          {VILLA_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-opacity hover:opacity-90"
                >
                  <span className="text-base leading-snug font-medium text-[#F7F4EE] sm:text-lg">
                    {item.question[locale]}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/45 transition-transform duration-300 ${
                      isOpen ? 'rotate-45 border-[#FFD38C] bg-[#F7F4EE] text-[#094BB5]' : 'text-[#F7F4EE]'
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </button>

                <div
                  id={`faq-panel-${item.id}`}
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm leading-relaxed text-[#F7F4EE]/90 sm:text-base"
                >
                  {item.answer[locale]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
