import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArchitecturalHud } from './components/ArchitecturalHud';
import { HeroCurtainSection } from './components/HeroCurtainSection';
import { HorizontalWalkthrough } from './components/HorizontalWalkthrough';
import { RegionShowcaseSection } from './components/RegionShowcaseSection';
import { EditorialGallery } from './components/EditorialGallery';
import { GuestReviewsSection } from './components/GuestReviewsSection';
import { SkyFaqSection } from './components/SkyFaqSection';
import { ConstellationBooking } from './components/ConstellationBooking';
import { Footer } from './components/Footer';
import { CHAPTERS } from './data/villaContent';
import type { Locale } from './data/villaMedia';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [locale, setLocale] = useState<Locale>('tr');
  const [activeChapterId, setActiveChapterId] = useState<string>('hero');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title =
      locale === 'tr'
        ? 'Villa Liva — Antalya, Kalkan | Korunaklı Özel Havuzlu & Jakuzili Villa'
        : locale === 'de'
          ? 'Villa Liva — Antalya, Kalkan | Blickgeschützte Poolvilla mit Whirlpool'
          : 'Villa Liva — Antalya, Kalkan | Secluded Private Pool & Jacuzzi Villa';
  }, [locale]);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | null = null;
    let tickHandler: ((time: number) => void) | null = null;

    if (!motionQuery.matches) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      tickHandler = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickHandler);
      gsap.ticker.lagSmoothing(0);
    }

    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setScrollProgress(ratio);
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapterId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 },
    );

    CHAPTERS.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (el) observer.observe(el);
    });

    const handleRefresh = () => ScrollTrigger.refresh();
    const refreshTimer = window.setTimeout(handleRefresh, 250);
    window.addEventListener('load', handleRefresh);
    window.addEventListener('resize', handleRefresh);
    document.fonts?.ready.then(handleRefresh);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener('load', handleRefresh);
      window.removeEventListener('resize', handleRefresh);
      window.removeEventListener('scroll', updateProgress);
      observer.disconnect();
      if (tickHandler) gsap.ticker.remove(tickHandler);
      if (lenis) lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const navigateTo = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToY = useCallback((y: number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(y, { duration: 0.9 });
    } else {
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F1E7] text-[#0F2138]">
      <ArchitecturalHud
        locale={locale}
        onLocaleChange={setLocale}
        activeChapterId={activeChapterId}
        scrollProgress={scrollProgress}
        onNavigate={navigateTo}
      />

      <main>
        <HeroCurtainSection locale={locale} onExplore={() => navigateTo('walkthrough')} />
        <HorizontalWalkthrough locale={locale} onScrollToY={scrollToY} />
        <RegionShowcaseSection locale={locale} />
        <EditorialGallery locale={locale} />
        <GuestReviewsSection locale={locale} />
        <SkyFaqSection locale={locale} />
        <ConstellationBooking locale={locale} />
      </main>

      <Footer locale={locale} onLocaleChange={setLocale} />
    </div>
  );
}

export default App;
