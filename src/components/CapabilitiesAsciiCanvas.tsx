import { useEffect, useRef } from 'react';
import {
  CAPABILITIES_ASCII_COLS,
  CAPABILITIES_ASCII_LINES,
  CAPABILITIES_ASCII_LUMS,
  CAPABILITIES_ASCII_ROWS,
} from '../ascii/capabilitiesArt';

interface CapabilitiesAsciiCanvasProps {
  ariaLabel: string;
  className?: string;
  cols?: number;
  rows?: number;
  lines?: readonly string[];
  lums?: readonly string[];
  fit?: 'contain' | 'cover';
  fill?: number;
  staticMode?: boolean;
}

interface GlyphNode {
  col: number;
  row: number;
  glyph: string;
  baseLum: number;
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  energy: number;
}

const CHAR_ASPECT = 1.72;
const SPARK_GLYPHS = '.:-=+*#%@';

export function CapabilitiesAsciiCanvas({
  ariaLabel,
  className = '',
  cols = CAPABILITIES_ASCII_COLS,
  rows = CAPABILITIES_ASCII_ROWS,
  lines = CAPABILITIES_ASCII_LINES,
  lums = CAPABILITIES_ASCII_LUMS,
  fit = 'contain',
  fill = 0.94,
  staticMode = false,
}: CapabilitiesAsciiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, vx: 0, vy: 0, active: false });
  const visibleRef = useRef(true);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mqReduced.matches;
    const onReducedChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mqReduced.addEventListener('change', onReducedChange);

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let colStep = 5;
    let rowStep = 8.6;
    let rafId = 0;
    let prevNow = performance.now();
    const startMs = prevNow;

    const nodes: GlyphNode[] = [];
    for (let r = 0; r < rows; r++) {
      const line = lines[r];
      const lumLine = lums[r];
      for (let c = 0; c < cols; c++) {
        const glyph = line[c];
        if (glyph === ' ') continue;
        const baseLum = parseInt(lumLine[c], 36) / 35;
        nodes.push({
          col: c,
          row: r,
          glyph,
          baseLum,
          homeX: 0,
          homeY: 0,
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          energy: 0,
        });
      }
    }

    const buckets: GlyphNode[][] = Array.from({ length: 17 }, () => []);

    const getPalette = () => {
      const isLight =
        document.documentElement.dataset.resolvedTheme === 'light';
      return {
        rgb: isLight ? '17, 22, 34' : '237, 240, 247',
      };
    };

    let palette = getPalette();

    const updateLayout = (snap: boolean) => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(120, Math.floor(rect.width));
      height = Math.max(120, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, width < 520 ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      // Scale ASCII matrix cleanly preserving natural aspect ratio
      const maxColByWidth = (width * fill) / cols;
      const maxColByHeight = (height * fill) / (rows * CHAR_ASPECT);
      colStep =
        fit === 'cover'
          ? Math.max(maxColByWidth, maxColByHeight)
          : Math.min(maxColByWidth, maxColByHeight);
      rowStep = colStep * CHAR_ASPECT;

      const gridW = cols * colStep;
      const gridH = rows * rowStep;
      const originX = (width - gridW) * 0.5;
      const originY = (height - gridH) * 0.5;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const prevHomeX = n.homeX;
        const prevHomeY = n.homeY;
        n.homeX = originX + (n.col + 0.5) * colStep;
        n.homeY = originY + (n.row + 0.5) * rowStep;

        if (snap) {
          n.x = n.homeX;
          n.y = n.homeY;
          n.vx = 0;
          n.vy = 0;
        } else {
          n.x += n.homeX - prevHomeX;
          n.y += n.homeY - prevHomeY;
        }
      }
    };

    updateLayout(true);

    const resizeObserver = new ResizeObserver(() => {
      updateLayout(false);
      drawFrame(performance.now(), true);
    });
    resizeObserver.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      palette = getPalette();
      drawFrame(performance.now(), true);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-resolved-theme'],
    });

    const drawFrame = (now: number, force = false) => {
      if (!visibleRef.current && !force) return;

      const dtMs = Math.min(42, Math.max(8, now - prevNow));
      prevNow = now;
      const dt = dtMs / 16.6667;
      const tSec = (now - startMs) * 0.001;
      const isStatic = staticMode || reducedMotionRef.current;

      const ptr = pointerRef.current;
      ptr.vx *= 0.84;
      ptr.vy *= 0.84;

      const interactRadius = Math.max(64, Math.min(width, height) * 0.22);
      const interactRadiusSq = interactRadius * interactRadius;

      for (let b = 0; b < buckets.length; b++) {
        buckets[b].length = 0;
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (!isStatic) {
          if (ptr.active) {
            const dx = n.x - ptr.x;
            const dy = n.y - ptr.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < interactRadiusSq) {
              const dist = Math.sqrt(dSq) || 0.001;
              const falloff = 1 - dist / interactRadius;
              const f2 = falloff * falloff;
              const push = f2 * 3.8;
              n.vx += ((dx / dist) * push + ptr.vx * f2 * 0.2) * dt;
              n.vy += ((dy / dist) * push + ptr.vy * f2 * 0.2) * dt;
              n.energy = Math.min(1, Math.max(n.energy, falloff * 0.9));
            }
          }

          const ax = (n.homeX - n.x) * 0.14;
          const ay = (n.homeY - n.y) * 0.14;
          const damp = Math.pow(0.78, dt);
          n.vx = (n.vx + ax * dt) * damp;
          n.vy = (n.vy + ay * dt) * damp;
          n.x += n.vx * dt;
          n.y += n.vy * dt;
          n.energy *= Math.pow(0.9, dt);
        } else {
          n.x = n.homeX;
          n.y = n.homeY;
          n.energy = 0;
        }

        const shimmer = isStatic
          ? 0
          : Math.sin(tSec * 1.3 + n.col * 0.11 + n.row * 0.15) * 0.04;
        const alpha = Math.max(
          0.16,
          Math.min(1, 0.22 + n.baseLum * 0.78 + n.energy * 0.4 + shimmer)
        );
        const bucketIdx = Math.min(16, Math.max(0, Math.round(alpha * 16)));
        buckets[bucketIdx].push(n);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const fontSize = Math.max(3.2, Math.min(colStep * 1.5, rowStep * 0.96));
      ctx.font = `500 ${fontSize.toFixed(2)}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b];
        if (list.length === 0) continue;
        ctx.fillStyle = `rgba(${palette.rgb}, ${(b / 16).toFixed(2)})`;
        for (let i = 0; i < list.length; i++) {
          const n = list[i];
          let ch = n.glyph;
          if (!isStatic && n.energy > 0.5) {
            const disp = Math.abs(n.x - n.homeX) + Math.abs(n.y - n.homeY);
            if (disp > 6) {
              const idx =
                Math.floor(tSec * 18 + n.col + n.row) % SPARK_GLYPHS.length;
              ch = SPARK_GLYPHS[idx];
            }
          }
          ctx.fillText(ch, n.x, n.y);
        }
      }
    };

    const tick = (now: number) => {
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    drawFrame(performance.now(), true);
    if (staticMode || reducedMotionRef.current) {
      return () => {
        resizeObserver.disconnect();
        io.disconnect();
        themeObserver.disconnect();
        mqReduced.removeEventListener('change', onReducedChange);
      };
    }

    rafId = requestAnimationFrame(tick);

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const ptr = pointerRef.current;
      if (ptr.active) {
        ptr.vx = Math.max(-24, Math.min(24, px - ptr.x));
        ptr.vy = Math.max(-24, Math.min(24, py - ptr.y));
      }
      ptr.x = px;
      ptr.y = py;
      ptr.active = true;
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.vx = 0;
      pointerRef.current.vy = 0;
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      mqReduced.removeEventListener('change', onReducedChange);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [cols, rows, lines, lums, fit, fill, staticMode]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={ariaLabel}
      className={`block h-full w-full ${className}`}
    />
  );
}
