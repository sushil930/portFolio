import { useEffect, useRef, type RefObject } from 'react';
import type { AsciiRenderMode, AsciiSceneId } from '../data/portfolio';
import {
  bayerSampleActive,
  luminanceToGlyph,
  sampleSceneLuminance,
} from '../ascii/sculptures';

interface AsciiCanvasProps {
  scene: AsciiSceneId;
  mode: AsciiRenderMode;
  ariaLabel: string;
  className?: string;
  cellSize?: number;
  paused?: boolean;
  transparentBg?: boolean;
  aspectBias?: number;
  verticalOffset?: number;
  pointerSourceRef?: RefObject<HTMLElement | null>;
  onPointerNormalized?: (nx: number, ny: number) => void;
}

export function AsciiCanvas({
  scene,
  mode,
  ariaLabel,
  className = '',
  cellSize = 9,
  paused = false,
  transparentBg = true,
  aspectBias = 1,
  verticalOffset = 0,
  pointerSourceRef,
  onPointerNormalized,
}: AsciiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetPointerRef = useRef({ x: 0, y: 0, active: false });
  const smoothPointerRef = useRef({ x: 0, y: 0 });
  const visibleRef = useRef(true);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onMqChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onMqChange);
    return () => mq.removeEventListener('change', onMqChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let lastDrawMs = 0;
    let startMs = performance.now();
    let dirty = true;

    const getThemePalette = () => {
      const isLight =
        document.documentElement.dataset.resolvedTheme === 'light';
      return {
        isLight,
        rgb: isLight ? '17, 22, 34' : '237, 240, 247',
        bg: isLight ? '#f5f7fa' : '#0b0d14',
      };
    };

    let palette = getThemePalette();

    const measureAndResize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(120, Math.floor(rect.width));
      height = Math.max(120, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      dirty = true;
    };

    measureAndResize();

    const resizeObserver = new ResizeObserver(() => {
      measureAndResize();
      drawFrame(performance.now(), true);
    });
    resizeObserver.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
        if (visibleRef.current) dirty = true;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      palette = getThemePalette();
      dirty = true;
      drawFrame(performance.now(), true);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-resolved-theme'],
    });

    const drawFrame = (now: number, force = false) => {
      if (!visibleRef.current && !force) return;
      const isStatic = paused || reducedMotionRef.current;
      if (!force && !dirty && isStatic) return;
      if (!force && now - lastDrawMs < 32) return;

      lastDrawMs = now;
      dirty = false;
      const tSec = isStatic ? 0 : (now - startMs) * 0.001;

      const target = targetPointerRef.current;
      const smooth = smoothPointerRef.current;
      if (isStatic) {
        smooth.x = target.x;
        smooth.y = target.y;
      } else {
        const lerp = 0.16;
        smooth.x += (target.x - smooth.x) * lerp;
        smooth.y += (target.y - smooth.y) * lerp;
        if (Math.abs(target.x - smooth.x) < 0.001) smooth.x = target.x;
        if (Math.abs(target.y - smooth.y) < 0.001) smooth.y = target.y;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (transparentBg) {
        ctx.clearRect(0, 0, width, height);
      } else {
        ctx.fillStyle = palette.bg;
        ctx.fillRect(0, 0, width, height);
      }

      const px = smooth.x;
      const py = smooth.y;

      if (mode === 'bayer') {
        const step = Math.max(4, Math.round(cellSize * 0.52));
        const cols = Math.floor(width / step);
        const rows = Math.floor(height / step);
        const aspect = (width / Math.max(1, height)) * aspectBias;
        const uScale = aspect >= 1 ? 1 : 1 / Math.max(0.55, aspect);
        const vScale = aspect >= 1 ? 1 / Math.min(1.55, aspect) : 1;

        const dotSize = Math.max(2, step - 1.2);
        // Bucket dots by opacity tier to minimize fillStyle assignments
        ctx.fillStyle = `rgba(${palette.rgb}, 0.94)`;
        for (let r = 0; r < rows; r++) {
          const v = (((r + 0.5) / rows) * 2 - 1) * vScale - verticalOffset;
          for (let c = 0; c < cols; c++) {
            const u = (((c + 0.5) / cols) * 2 - 1) * uScale;
            const lum = sampleSceneLuminance(scene, u, v, tSec, px, py);
            if (bayerSampleActive(lum, c, r)) {
              ctx.fillRect(c * step, r * step, dotSize, dotSize);
            }
          }
        }
        return;
      }

      const colStep = Math.max(6, Math.round(cellSize * 0.72));
      const rowStep = Math.max(10, Math.round(cellSize * 1.25));
      const cols = Math.floor(width / colStep);
      const rows = Math.floor(height / rowStep);
      const aspect = (width / Math.max(1, height)) * aspectBias;
      const uScale = aspect >= 1 ? 1 : 1 / Math.max(0.55, aspect);
      const vScale = aspect >= 1 ? 1 / Math.min(1.55, aspect) : 1;

      const fontSize = Math.max(9, Math.round(rowStep * 0.92));
      ctx.font = `500 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      let lastBucket = -1;
      for (let r = 0; r < rows; r++) {
        const v = (((r + 0.5) / rows) * 2 - 1) * vScale - verticalOffset;
        const yPos = (r + 0.5) * rowStep;
        for (let c = 0; c < cols; c++) {
          const u = (((c + 0.5) / cols) * 2 - 1) * uScale;
          const lum = sampleSceneLuminance(scene, u, v, tSec, px, py);
          const glyph = luminanceToGlyph(lum, c, r, mode, scene);
          if (glyph === ' ') continue;
          const bucket = Math.min(9, Math.max(2, Math.floor(lum * 10)));
          if (bucket !== lastBucket) {
            lastBucket = bucket;
            const alpha = 0.25 + (bucket / 9) * 0.75;
            ctx.fillStyle = `rgba(${palette.rgb}, ${alpha.toFixed(2)})`;
          }
          ctx.fillText(glyph, (c + 0.5) * colStep, yPos);
        }
      }
    };

    const tick = (now: number) => {
      drawFrame(now);
      if (!paused && !reducedMotionRef.current) {
        rafId = requestAnimationFrame(tick);
      }
    };

    drawFrame(performance.now(), true);
    if (!paused && !reducedMotionRef.current) {
      rafId = requestAnimationFrame(tick);
    }

    const pointerTarget = pointerSourceRef?.current ?? canvas;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      targetPointerRef.current = { x: nx, y: ny, active: true };
      onPointerNormalized?.(
        Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)),
        Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100))
      );
      if (paused || reducedMotionRef.current) {
        dirty = true;
        drawFrame(performance.now(), true);
      }
    };

    const handlePointerLeave = () => {
      targetPointerRef.current = { x: 0, y: 0, active: false };
      if (paused || reducedMotionRef.current) {
        dirty = true;
        drawFrame(performance.now(), true);
      }
    };

    pointerTarget.addEventListener('pointermove', handlePointerMove);
    pointerTarget.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      pointerTarget.removeEventListener('pointermove', handlePointerMove);
      pointerTarget.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [
    scene,
    mode,
    cellSize,
    paused,
    transparentBg,
    aspectBias,
    verticalOffset,
    pointerSourceRef,
    onPointerNormalized,
  ]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={ariaLabel}
      className={`block h-full w-full ${className}`}
    />
  );
}
