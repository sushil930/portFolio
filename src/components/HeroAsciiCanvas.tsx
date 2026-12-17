import { useEffect, useRef, type RefObject } from 'react';
import {
  HERO_ASCII_COLS,
  HERO_ASCII_LINES,
  HERO_ASCII_LUMS,
  HERO_ASCII_ROWS,
} from '../ascii/heroBgArt';

export type HeroIntroPhase = 'loading' | 'assembling' | 'done';

interface HeroAsciiCanvasProps {
  ariaLabel: string;
  className?: string;
  verticalAlign?: 'upper' | 'center';
  introPhase?: HeroIntroPhase;
  staticMode?: boolean;
  onAssemblyComplete?: () => void;
  pointerSourceRef?: RefObject<HTMLElement | null>;
}

interface GlyphParticle {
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
  startX: number;
  startY: number;
  delay: number;
  swirlDir: number;
  phase: number;
  edgeSeed: number;
  uSeed: number;
  energy: number;
}

const CHAR_ASPECT = 1.72;
const SPARK_GLYPHS = '+*#%@=-:';

function hash01(col: number, row: number, salt: number): number {
  const s = Math.sin(col * 127.1 + row * 311.7 + salt * 74.7) * 43758.5453123;
  return s - Math.floor(s);
}

function computeScatterOrigin(
  rxSeed: number,
  rySeed: number,
  width: number,
  height: number
): { startX: number; startY: number } {
  // Scatter randomly across the entire stage area
  return {
    startX: (0.02 + rxSeed * 0.96) * width,
    startY: (0.03 + rySeed * 0.93) * height,
  };
}

export function HeroAsciiCanvas({
  ariaLabel,
  className = '',
  verticalAlign = 'upper',
  introPhase = 'done',
  staticMode = false,
  onAssemblyComplete,
  pointerSourceRef,
}: HeroAsciiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const introPhaseRef = useRef<HeroIntroPhase>(introPhase);
  const assemblyStartRef = useRef<number | null>(
    introPhase === 'assembling' ? performance.now() : null
  );
  const assemblyNotifiedRef = useRef(introPhase === 'done');
  const onAssemblyCompleteRef = useRef(onAssemblyComplete);
  onAssemblyCompleteRef.current = onAssemblyComplete;

  useEffect(() => {
    const prev = introPhaseRef.current;
    introPhaseRef.current = introPhase;
    if (introPhase === 'assembling' && prev !== 'assembling') {
      assemblyStartRef.current = performance.now();
      assemblyNotifiedRef.current = false;
    } else if (introPhase === 'done') {
      assemblyNotifiedRef.current = true;
    }
  }, [introPhase]);

  const pointerRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    active: false,
  });
  const visibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let prevNow = performance.now();
    const startMs = prevNow;
    let colStep = 4;
    let rowStep = 7;

    // 17 alpha buckets (0..16) to minimize ctx.fillStyle switches per frame
    const buckets: GlyphParticle[][] = Array.from({ length: 17 }, () => []);

    const particles: GlyphParticle[] = [];
    for (let r = 0; r < HERO_ASCII_ROWS; r++) {
      const line = HERO_ASCII_LINES[r];
      const lumLine = HERO_ASCII_LUMS[r];
      for (let c = 0; c < HERO_ASCII_COLS; c++) {
        const glyph = line[c];
        if (glyph === ' ') continue;
        const baseLum = parseInt(lumLine[c], 36) / 35;
        const edgeSeed = hash01(c, r, 1);
        const uSeed = hash01(c, r, 2);
        const delaySeed = hash01(c, r, 3);
        const swirlSeed = hash01(c, r, 4);
        particles.push({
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
          startX: 0,
          startY: 0,
          delay: delaySeed * 0.85,
          swirlDir: swirlSeed > 0.5 ? 1 : -1,
          phase: swirlSeed * Math.PI * 2,
          edgeSeed,
          uSeed,
          energy: 0,
        });
      }
    }

    const getThemePalette = () => {
      const isLight =
        document.documentElement.dataset.resolvedTheme === 'light';
      return {
        isLight,
        rgb: isLight ? '17, 22, 34' : '237, 240, 247',
      };
    };

    let palette = getThemePalette();

    const updateLayout = (snapParticles: boolean) => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(120, Math.floor(rect.width));
      height = Math.max(120, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      // Edge-to-edge full page width coverage
      colStep = width / HERO_ASCII_COLS;
      const maxRowStep =
        verticalAlign === 'upper'
          ? (height * 0.72) / HERO_ASCII_ROWS
          : (height * 0.9) / HERO_ASCII_ROWS;
      rowStep = Math.min(colStep * CHAR_ASPECT, maxRowStep);
      const gridH = HERO_ASCII_ROWS * rowStep;

      const baseOriginY =
        verticalAlign === 'upper'
          ? Math.max(18, (height * 0.72 - gridH) * 0.36)
          : (height - gridH) * 0.5;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const prevHomeX = p.homeX;
        const prevHomeY = p.homeY;
        p.homeX = (p.col + 0.5) * colStep;
        p.homeY = baseOriginY + (p.row + 0.5) * rowStep;

        const { startX, startY } = computeScatterOrigin(
          p.edgeSeed,
          p.uSeed,
          width,
          height
        );
        p.startX = startX;
        p.startY = startY;

        if (snapParticles) {
          if (introPhaseRef.current === 'loading') {
            p.x = startX;
            p.y = startY;
          } else {
            p.x = p.homeX;
            p.y = p.homeY;
          }
          p.vx = 0;
          p.vy = 0;
        } else {
          p.x += p.homeX - prevHomeX;
          p.y += p.homeY - prevHomeY;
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
      palette = getThemePalette();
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
      const phase = introPhaseRef.current;

      // Decay pointer velocity smoothly between move events
      const ptr = pointerRef.current;
      ptr.vx *= 0.84;
      ptr.vy *= 0.84;

      const interactRadius = Math.max(80, Math.min(width, height) * 0.2);
      const interactRadiusSq = interactRadius * interactRadius;
      const mobileGain = colStep < 3.4 ? 1.18 : 1;

      const assemblyElapsed =
        phase === 'assembling' && assemblyStartRef.current !== null
          ? (now - assemblyStartRef.current) * 0.001
          : 0;
      const fadeDuration = 0.42;
      const moveDelay = 0.08;
      const moveDuration = 1.38;
      const assemblyDuration = moveDelay + moveDuration;
      let allArrived = phase === 'assembling';

      for (let b = 0; b < buckets.length; b++) {
        buckets[b].length = 0;
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let alphaFactor = 1;

        if (phase === 'loading') {
          continue;
        } else if (phase === 'assembling') {
          const localT = assemblyElapsed - p.delay;
          if (localT <= 0) {
            allArrived = false;
            continue;
          }

          const fadeU = Math.min(1, localT / fadeDuration);
          alphaFactor = fadeU * fadeU * (3 - 2 * fadeU);

          if (localT < assemblyDuration) {
            const moveU = Math.max(
              0,
              Math.min(1, (localT - moveDelay) / moveDuration)
            );
            const e =
              moveU < 0.5
                ? 4 * moveU * moveU * moveU
                : 1 - Math.pow(-2 * moveU + 2, 3) / 2;
            const dxPath = p.homeX - p.startX;
            const dyPath = p.homeY - p.startY;
            const pathLen = Math.hypot(dxPath, dyPath) || 1;
            const arcAmp =
              Math.sin(moveU * Math.PI) *
              (1 - moveU) *
              Math.min(85, pathLen * 0.2);
            const perpX = (-dyPath / pathLen) * arcAmp * p.swirlDir;
            const perpY = (dxPath / pathLen) * arcAmp * p.swirlDir;

            p.x = p.startX + dxPath * e + perpX;
            p.y = p.startY + dyPath * e + perpY;
            p.energy = (1 - moveU) * 0.65 * alphaFactor;
            allArrived = false;
          } else {
            p.x = p.homeX;
            p.y = p.homeY;
            p.vx = 0;
            p.vy = 0;
          }
        } else {
          // Per-letter interactive repulsion + velocity wake + spring return
          if (ptr.active) {
            const dx = p.x - ptr.x;
            const dy = p.y - ptr.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < interactRadiusSq) {
              const dist = Math.sqrt(dSq) || 0.001;
              const falloff = 1 - dist / interactRadius;
              const f2 = falloff * falloff;
              const push = f2 * 5.6;
              p.vx += ((dx / dist) * push + ptr.vx * f2 * 0.24) * dt;
              p.vy += ((dy / dist) * push + ptr.vy * f2 * 0.24) * dt;
              p.energy = Math.min(1, Math.max(p.energy, falloff * 0.95));
            }
          }

          const ax = (p.homeX - p.x) * 0.115;
          const ay = (p.homeY - p.y) * 0.115;
          const damp = Math.pow(0.79, dt);
          p.vx = (p.vx + ax * dt) * damp;
          p.vy = (p.vy + ay * dt) * damp;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.energy *= Math.pow(0.91, dt);
        }

        // Compute chiaroscuro alpha including cursor energy & gentle ambient shimmer
        const shimmer = staticMode
          ? 0
          : Math.sin(tSec * 1.4 + p.col * 0.08 + p.row * 0.14) * 0.035;
        const baseAlpha = Math.max(
          0.18,
          Math.min(
            1,
            (0.24 + p.baseLum * 0.64 + (staticMode ? 0 : p.energy * 0.45) + shimmer) *
              mobileGain
          )
        );
        const alpha = baseAlpha * alphaFactor;
        const bucketIdx = Math.min(16, Math.max(0, Math.round(alpha * 16)));
        buckets[bucketIdx].push(p);
      }

      if (phase === 'assembling' && allArrived && !assemblyNotifiedRef.current) {
        assemblyNotifiedRef.current = true;
        introPhaseRef.current = 'done';
        onAssemblyCompleteRef.current?.();
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const fontSize = Math.max(3.6, Math.min(colStep * 1.46, rowStep * 0.94));
      ctx.font = `500 ${fontSize.toFixed(2)}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b];
        if (list.length === 0) continue;
        ctx.fillStyle = `rgba(${palette.rgb}, ${(b / 16).toFixed(2)})`;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          let ch = p.glyph;
          // Displaced letters briefly cycle through luminous ASCII glyphs before locking home
          if (p.energy > 0.48) {
            const disp = Math.abs(p.x - p.homeX) + Math.abs(p.y - p.homeY);
            if (disp > 7) {
              const idx =
                Math.floor(tSec * 22 + p.col + p.row) % SPARK_GLYPHS.length;
              ch = SPARK_GLYPHS[idx];
            }
          }
          ctx.fillText(ch, p.x, p.y);
        }
      }
    };

    const tick = (now: number) => {
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    drawFrame(performance.now(), true);
    if (staticMode) {
      return () => {
        resizeObserver.disconnect();
        io.disconnect();
        themeObserver.disconnect();
      };
    }

    rafId = requestAnimationFrame(tick);

    const pointerTarget = pointerSourceRef?.current ?? canvas;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const ptr = pointerRef.current;
      if (ptr.active) {
        ptr.vx = Math.max(-28, Math.min(28, px - ptr.x));
        ptr.vy = Math.max(-28, Math.min(28, py - ptr.y));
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
  }, [verticalAlign, pointerSourceRef, staticMode]);

  return (
    <canvas
      id="hero-ascii-canvas"
      ref={canvasRef}
      role="img"
      aria-label={ariaLabel}
      className={`block h-full w-full ${className}`}
    />
  );
}
