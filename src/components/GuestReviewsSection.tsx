import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react';
import { UI_COPY } from '../data/villaContent';
import type { Locale } from '../data/villaMedia';
import { REVIEWS_SUMMARY, VILLA_REVIEWS } from '../data/villaReviews';

interface GuestReviewsSectionProps {
  locale: Locale;
}

export function GuestReviewsSection({ locale }: GuestReviewsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const copy = UI_COPY[locale];
  const current = VILLA_REVIEWS[activeIndex] ?? VILLA_REVIEWS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + VILLA_REVIEWS.length) % VILLA_REVIEWS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % VILLA_REVIEWS.length);
  };

  return (
    <section
      id="reviews"
      className="relative border-t border-[#0F2138]/10 bg-[#EAE3D5] py-16 text-[#0F2138] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 xl:px-24 xl:pl-48">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Score Summary & Hairline Metric Bars */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl leading-[1.08] font-normal tracking-[-0.02em] text-balance sm:text-5xl">
              {copy.reviewsTitle}
            </h2>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#3F4E60] sm:text-base">
              {copy.reviewsLead}
            </p>

            {/* Aggregate Rating */}
            <div className="mt-7 flex items-baseline gap-4 border-y border-[#0F2138]/14 py-5">
              <span className="tabular-nums font-display text-4xl font-normal text-[#0F2138] sm:text-5xl">
                {REVIEWS_SUMMARY.averageScore}
              </span>
              <div>
                <div className="flex items-center gap-1 text-[#B86326]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" strokeWidth={1.5} />
                  ))}
                </div>
                <p className="mt-1 text-xs font-medium text-[#3F4E60]">
                  <span className="tabular-nums">{REVIEWS_SUMMARY.totalCount}</span>{' '}
                  {copy.reviewsCountSuffix}
                </p>
              </div>
            </div>

            {/* 3 Hairline Category Breakdown Bars */}
            <div className="mt-6 space-y-4">
              {REVIEWS_SUMMARY.metrics.map((metric, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between text-xs font-medium text-[#0F2138]">
                    <span>{metric.label[locale]}</span>
                    <span className="tabular-nums font-semibold text-[#0B5ED7]">
                      {metric.score} / 5
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#0F2138]/12">
                    <div
                      className="h-full rounded-full bg-[#0B5ED7]"
                      style={{ width: `${metric.fillPercent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <a
              href={REVIEWS_SUMMARY.googleUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0B5ED7] uppercase underline underline-offset-4 transition-colors hover:text-[#0847A6]"
            >
              <span>{copy.reviewsViewMap}</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.8} />
            </a>
          </div>

          {/* Right: Editorial Featured Guest Quote Card */}
          <div className="lg:col-span-7">
            <article className="relative rounded-2xl bg-white p-6 shadow-xl ring-1 ring-[#0F2138]/10 sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <Quote className="h-7 w-7 text-[#0B5ED7]/30" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-mono-spec rounded-full border border-[#0F2138]/14 bg-[#F6F1E7] px-3 py-1 text-[11px] font-medium tracking-wider text-[#0F2138] uppercase">
                  {current.source} · {current.stayDate[locale]}
                </span>
              </div>

              <blockquote className="font-display mt-6 text-xl leading-[1.45] font-normal text-[#0F2138] italic sm:text-2xl">
                “{current.quote[locale]}”
              </blockquote>

              <div className="mt-8 flex flex-col justify-between gap-5 border-t border-[#0F2138]/12 pt-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-base font-semibold text-[#0F2138]">{current.author}</p>
                  <p className="text-xs text-[#3F4E60]">
                    {current.origin} · {current.stayType[locale]}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={copy.reviewsPrev}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#0F2138]/18 text-[#0F2138] transition-colors hover:border-[#0B5ED7] hover:bg-[#0B5ED7] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                  <span className="font-mono-spec min-w-[5ch] text-center text-xs font-medium text-[#3F4E60]">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(VILLA_REVIEWS.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={copy.reviewsNext}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#0F2138]/18 text-[#0F2138] transition-colors hover:border-[#0B5ED7] hover:bg-[#0B5ED7] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
              </div>

              {/* Guest switcher pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {VILLA_REVIEWS.map((rev, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={rev.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#0F2138] text-[#F7F4EE]'
                          : 'bg-[#F6F1E7] text-[#3F4E60] hover:text-[#0F2138]'
                      }`}
                    >
                      {rev.author}
                    </button>
                  );
                })}
              </div>
            </article>

            {REVIEWS_SUMMARY.isSampleData && (
              <p className="mt-3.5 text-xs leading-relaxed text-[#3F4E60]">
                {copy.reviewsSampleNotice}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
