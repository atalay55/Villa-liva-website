import { useRef, useState } from 'react';
import { ExternalLink, Film, Map as MapIcon, MapPin, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { REGION_DESTINATIONS, UI_COPY, VILLA_COORDS } from '../data/villaContent';
import { VILLA_MEDIA, type Locale } from '../data/villaMedia';

interface RegionShowcaseSectionProps {
  locale: Locale;
}

export function RegionShowcaseSection({ locale }: RegionShowcaseSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [viewMode, setViewMode] = useState<'video' | 'map'>('video');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const copy = UI_COPY[locale];
  const videoAsset = VILLA_MEDIA.regionBeaches;

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section
      id="region"
      className="relative overflow-hidden bg-[#0B5ED7] py-16 text-[#F7F4EE] sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 24%, rgba(120, 190, 255, 0.28), transparent 60%), linear-gradient(180deg, #0B5ED7 0%, #094BB5 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 xl:px-24 xl:pl-48">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Verified Coastal Distance Ledger & Real GPS Link */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl leading-[1.08] font-normal tracking-[-0.02em] text-balance text-[#F7F4EE] sm:text-5xl">
              {copy.regionTitle}
            </h2>
            <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-[#F7F4EE]/82 sm:text-base">
              {copy.regionLead}
            </p>

            <ul className="mt-8 divide-y divide-[#F7F4EE]/15 border-y border-[#F7F4EE]/15">
              {REGION_DESTINATIONS.map((dest, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD38C]"
                      strokeWidth={1.8}
                    />
                    <div>
                      <p className="text-sm font-medium text-[#F7F4EE]">
                        {dest.name[locale]}
                      </p>
                      <p className="text-xs text-[#F7F4EE]/76">{dest.note[locale]}</p>
                    </div>
                  </div>
                  <span className="font-mono-spec shrink-0 text-xs font-semibold tracking-wider text-[#FFD38C] uppercase">
                    {dest.time[locale]}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-spec text-xs tracking-wider text-[#F7F4EE]/80">
                {VILLA_COORDS.display}
              </span>
              <a
                href={VILLA_COORDS.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#FFD38C] uppercase underline underline-offset-4 transition-opacity hover:opacity-85"
              >
                <span>{copy.openInGoogleMaps}</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.8} />
              </a>
            </div>
          </div>

          {/* Right: Video / Interactive Villa Liva Map Toggle */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Region view switch"
                className="inline-flex rounded-full bg-[#082454]/75 p-1 ring-1 ring-white/20"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'video'}
                  onClick={() => setViewMode('video')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    viewMode === 'video'
                      ? 'bg-[#F7F4EE] text-[#0F2138]'
                      : 'text-[#F7F4EE]/80 hover:text-white'
                  }`}
                >
                  <Film className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>{copy.regionVideoTab}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'map'}
                  onClick={() => setViewMode('map')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    viewMode === 'map'
                      ? 'bg-[#F7F4EE] text-[#0F2138]'
                      : 'text-[#F7F4EE]/80 hover:text-white'
                  }`}
                >
                  <MapIcon className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>{copy.regionMapTab}</span>
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/25 bg-[#082454] shadow-2xl">
              {viewMode === 'video' ? (
                <>
                  <div className="aspect-video w-full overflow-hidden">
                    <video
                      ref={videoRef}
                      src={videoAsset.src}
                      poster={videoAsset.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      aria-label={videoAsset.alt[locale]}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-col items-start gap-3 border-t border-white/15 bg-[#082454]/95 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                    <span className="text-xs font-medium text-[#F7F4EE]/82">
                      {videoAsset.caption[locale]}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pause video' : 'Play video'}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F7F4EE]/22 px-3 py-1.5 text-xs font-medium text-[#F7F4EE] transition-colors hover:border-[#E89B3C] hover:text-[#E89B3C]"
                      >
                        {isPlaying ? (
                          <Pause className="h-3.5 w-3.5" strokeWidth={1.8} />
                        ) : (
                          <Play className="h-3.5 w-3.5" strokeWidth={1.8} />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={toggleMute}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F7F4EE]/22 px-3.5 py-1.5 text-xs font-medium text-[#F7F4EE] transition-colors hover:border-[#E89B3C] hover:text-[#E89B3C]"
                      >
                        {isMuted ? (
                          <>
                            <VolumeX className="h-3.5 w-3.5" strokeWidth={1.8} />
                            <span>{copy.soundOn}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5 text-[#E89B3C]" strokeWidth={1.8} />
                            <span>{copy.soundOff}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                /* Map iframe mounts ONLY when user explicitly opens the Map tab */
                <div className="aspect-video w-full overflow-hidden bg-[#0A2E6E]">
                  <iframe
                    title="Villa Liva Location Map"
                    src={VILLA_COORDS.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
