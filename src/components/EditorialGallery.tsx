import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { UI_COPY, VILLA_SPECS } from '../data/villaContent';
import { GALLERY_ITEMS, type Locale, type MediaAsset, type MediaCategory } from '../data/villaMedia';
import { VillaMedia } from './VillaMedia';

interface EditorialGalleryProps {
  locale: Locale;
}

type FilterKey = 'all' | MediaCategory;

export function EditorialGallery({ locale }: EditorialGalleryProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const copy = UI_COPY[locale];

  const items =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, items.length]);

  const filterKeys: FilterKey[] = ['all', 'pool', 'living', 'bedrooms'];

  const getCardLayoutClass = (item: MediaAsset) => {
    if (item.aspect === 'portrait') {
      return 'aspect-[3/4] sm:aspect-[4/5] md:col-span-5 md:row-span-2 md:aspect-auto md:h-full';
    }
    if (item.aspect === 'landscape') {
      return 'md:col-span-7 aspect-[16/9]';
    }
    return 'md:col-span-6 aspect-square sm:aspect-[5/4]';
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#F4EFE6] py-16 text-[#111822] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 xl:px-24 xl:pl-48">
        {/* Villa Liva Honest Architectural Specification Ledger */}
        <div className="border-b border-[#111822]/15 pb-12 sm:pb-16">
          <h2 className="font-display text-3xl leading-[1.08] font-normal tracking-[-0.02em] text-balance sm:text-5xl">
            {copy.specsTitle}
          </h2>

          <dl className="mt-8 grid grid-cols-1 gap-x-16 sm:mt-10 lg:grid-cols-2">
            {VILLA_SPECS.map((spec, index) => (
              <div
                key={index}
                className="flex flex-col justify-between gap-1.5 border-b border-[#111822]/14 py-4 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <dt className="text-sm font-medium text-[#525B66]">
                  {spec.label[locale]}
                </dt>
                <dd className="tabular-nums text-base font-semibold text-[#111822] sm:text-right">
                  {spec.value[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Gallery Header + Category Tabs */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-b border-[#111822]/15 pb-8 md:flex-row md:items-end">
          <h3 className="font-display max-w-xl text-3xl leading-[1.08] font-normal tracking-[-0.02em] text-balance sm:text-5xl">
            {copy.galleryTitle}
          </h3>

          <div role="tablist" aria-label={copy.galleryTitle} className="flex flex-wrap gap-2">
            {filterKeys.map((key) => {
              const selected = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(key);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    selected
                      ? 'bg-[#111822] text-[#F7F4EE]'
                      : 'border border-[#111822]/18 bg-transparent text-[#111822]/78 hover:border-[#111822]/45 hover:text-[#111822]'
                  }`}
                >
                  {copy.galleryFilters[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Native-Ratio Friendly Asymmetrical Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-flow-dense md:grid-cols-12 md:gap-7">
          {items.map((item, idx) => (
            <figure
              key={item.id}
              className={`group relative overflow-hidden rounded-xl bg-[#E8E0D2] ${getCardLayoutClass(item)}`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`${item.caption[locale]} — ${
                  locale === 'tr'
                    ? 'Tam ekran incele'
                    : locale === 'de'
                      ? 'Vollbild ansehen'
                      : 'Inspect fullscreen'
                }`}
                className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-offset-[-4px]"
              >
                <VillaMedia
                  asset={item}
                  locale={locale}
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1018]/85 via-transparent to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                />
                <figcaption className="absolute right-5 bottom-4 left-5 flex items-end justify-between gap-4 text-[#F7F4EE]">
                  <span className="text-sm leading-snug font-medium text-balance">
                    {item.caption[locale]}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F7F4EE]/18 backdrop-blur-sm transition-colors group-hover:bg-[#E89B3C] group-hover:text-[#0B1018]">
                    <Expand className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox (object-contain so zero portrait/square photos ever crop) */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption[locale]}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B1018]/96 p-5 text-[#F7F4EE] backdrop-blur-lg sm:p-8"
        >
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
            <span className="font-mono-spec text-xs tracking-[0.16em] text-[#F7F4EE]/75 uppercase">
              {String(lightboxIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={locale === 'tr' ? 'Kapat' : locale === 'de' ? 'Schließen' : 'Close'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F7F4EE]/25 text-[#F7F4EE] transition-colors hover:bg-[#F7F4EE] hover:text-[#0B1018]"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>

          <div className="relative mx-auto my-4 flex h-[74vh] w-full max-w-6xl items-center justify-center">
            <img
              src={activeItem.src}
              alt={activeItem.alt[locale]}
              className="max-h-full max-w-full rounded-xl border border-[#F7F4EE]/12 object-contain shadow-2xl"
            />

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)}
                  aria-label={
                    locale === 'tr'
                      ? 'Önceki görsel'
                      : locale === 'de'
                        ? 'Vorheriges Foto'
                        : 'Previous photo'
                  }
                  className="absolute left-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0B1018]/75 text-[#F7F4EE] ring-1 ring-[#F7F4EE]/25 backdrop-blur-md transition-colors hover:bg-[#E89B3C] hover:text-[#0B1018]"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)}
                  aria-label={
                    locale === 'tr'
                      ? 'Sonraki görsel'
                      : locale === 'de'
                        ? 'Nächstes Foto'
                        : 'Next photo'
                  }
                  className="absolute right-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0B1018]/75 text-[#F7F4EE] ring-1 ring-[#F7F4EE]/25 backdrop-blur-md transition-colors hover:bg-[#E89B3C] hover:text-[#0B1018]"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
                </button>
              </>
            )}
          </div>

          <p className="mx-auto max-w-2xl text-center text-sm text-[#F7F4EE]/86">
            {activeItem.caption[locale]}
          </p>
        </div>
      )}
    </section>
  );
}
