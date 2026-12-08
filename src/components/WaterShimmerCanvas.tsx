import { useEffect, useRef } from 'react';

interface WaterShimmerCanvasProps {
  className?: string;
  opacity?: number;
}

/**
 * Subtle Mediterranean pool light shimmer overlay (amber & electric pool blue).
 * Pauses automatically when scrolled out of view or when prefers-reduced-motion is set.
 */
export function WaterShimmerCanvas({ className = '', opacity = 0.24 }: WaterShimmerCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = Math.max(320, Math.floor(parent.clientWidth * 0.5));
      height = Math.max(200, Math.floor(parent.clientHeight * 0.5));
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    const ribbons = Array.from({ length: 7 }, (_, i) => ({
      yRatio: 0.52 + i * 0.068,
      speed: 0.00045 + i * 0.00012,
      amplitude: 8 + i * 2.4,
      freq: 0.011 - i * 0.0008,
      phase: i * 1.15,
    }));

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (!isVisible || width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < ribbons.length; i++) {
        const r = ribbons[i];
        const baseY = height * r.yRatio;
        const grad = ctx.createLinearGradient(0, baseY - 24, width, baseY + 24);
        grad.addColorStop(0, 'rgba(247, 244, 238, 0)');
        grad.addColorStop(0.32, 'rgba(232, 155, 60, 0.22)');
        grad.addColorStop(0.56, 'rgba(247, 244, 238, 0.24)');
        grad.addColorStop(0.82, 'rgba(14, 108, 235, 0.22)');
        grad.addColorStop(1, 'rgba(247, 244, 238, 0)');

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4 + (i % 3) * 0.55;

        for (let x = 0; x <= width; x += 18) {
          const wave =
            Math.sin(x * r.freq + now * r.speed + r.phase) * r.amplitude +
            Math.cos(x * r.freq * 0.6 - now * r.speed * 1.3) * (r.amplitude * 0.45);
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full mix-blend-screen ${className}`}
      style={{ opacity }}
    />
  );
}
