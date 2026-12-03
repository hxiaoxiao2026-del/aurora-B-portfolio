import { useEffect, useRef } from 'react';
import type { FluidSectionTone } from '../utils/fluidThemes';
import { FLUID_TEXTURE_PRESETS, sampleFluidColor } from '../utils/fluidTextures';

interface FluidTextureCanvasProps {
  tone: FluidSectionTone;
  className?: string;
}

/**
 * Low-overhead, silky-smooth procedural Silk Ribbon & Liquid Marble canvas renderer.
 * Evaluates a continuous domain-warped shader field onto a compact backing buffer and
 * upscales smoothly via the browser compositor, pausing automatically when off-screen
 * or when `prefers-reduced-motion` is enabled.
 */
export function FluidTextureCanvas({ tone, className = '' }: FluidTextureCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const preset = FLUID_TEXTURE_PRESETS[tone];
    // Compact shader resolution upscaled smoothly by CSS yields lush silky gradients at <1.5ms/frame
    const W = 136;
    const H = 64;
    canvas.width = W;
    canvas.height = H;

    const imageData = ctx.createImageData(W, H);
    const data = imageData.data;

    const drawFrame = (timeSec: number) => {
      let ptr = 0;
      for (let y = 0; y < H; y++) {
        const v = y / (H - 1);
        for (let x = 0; x < W; x++) {
          const u = x / (W - 1);
          const [r, g, b] = sampleFluidColor(preset, u, v, timeSec);
          data[ptr++] = r;
          data[ptr++] = g;
          data[ptr++] = b;
          data[ptr++] = 255;
        }
      }
      ctx.putImageData(imageData, 0, 0);
    };

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Seed an organic initial phase offset per tone so every card starts at a unique sculptural pose
    const phaseOffsets: Record<FluidSectionTone, number> = {
      hero: 1.2,
      azure: 2.8,
      iris: 4.1,
      mint: 5.7,
      peach: 7.3,
      footer: 9.0,
    };
    const startOffset = phaseOffsets[tone];

    // Paint initial frame immediately so first paint is never blank
    drawFrame(startOffset);

    if (reducedMotion) {
      return;
    }

    let rafId = 0;
    let isVisible = true;
    let lastDrawMs = 0;
    const frameIntervalMs = 42; // ~24fps silky calm fluid drift without burning CPU
    const originMs = performance.now();

    const loop = (now: number) => {
      if (!isVisible) return;
      if (now - lastDrawMs >= frameIntervalMs) {
        lastDrawMs = now;
        const elapsedSec = (now - originMs) / 1000;
        drawFrame(startOffset + elapsedSec);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const nextVisible = Boolean(entry?.isIntersecting);
          if (nextVisible && !isVisible) {
            isVisible = true;
            lastDrawMs = 0;
            rafId = window.requestAnimationFrame(loop);
          } else if (!nextVisible && isVisible) {
            isVisible = false;
            window.cancelAnimationFrame(rafId);
          }
        },
        { rootMargin: '120px 0px' }
      );
      observer.observe(canvas);
    }

    rafId = window.requestAnimationFrame(loop);

    return () => {
      isVisible = false;
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [tone]);

  return (
    <canvas
      ref={canvasRef}
      data-fluid-canvas={tone}
      aria-hidden="true"
      className={`pointer-events-none select-none block w-full h-full ${className}`}
    />
  );
}
