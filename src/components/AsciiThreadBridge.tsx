import { useEffect, useRef } from 'react';
import {
  HERO_ASCII_COLS,
  HERO_ASCII_LINES,
  HERO_ASCII_LUMS,
  HERO_ASCII_ROWS,
} from '../ascii/heroBgArt';
import {
  CAPABILITIES_ASCII_COLS,
  CAPABILITIES_ASCII_LINES,
  CAPABILITIES_ASCII_LUMS,
  CAPABILITIES_ASCII_ROWS,
} from '../ascii/capabilitiesArt';
import type { HeroIntroPhase } from './HeroAsciiCanvas';

interface AsciiThreadBridgeProps {
  introPhase: HeroIntroPhase;
  onAssemblyComplete?: () => void;
}

interface RawGlyph {
  col: number;
  row: number;
  glyph: string;
  lum: number;
}

interface BridgeParticle {
  // Hero coordinates (grid normalized)
  heroCol: number;
  heroRow: number;
  heroGlyph: string;
  heroLum: number;
  heroHomeX: number;
  heroHomeY: number;

  // Capabilities coordinates (only when isCarrier)
  isCarrier: boolean;
  capCol: number;
  capRow: number;
  capGlyph: string;
  capLum: number;
  capHomeX: number;
  capHomeY: number;

  // Thread topology parameters
  u: number; // 0..1 along the thread spine
  strand: number; // 0, 1, 2 for 3 interwoven strands
  radialJitter: number; // -1..1 organic thickness offset
  morphDelay: number; // subtle staggered peel into/out of thread

  // First-visit random fade-in assembly (Hero)
  startX: number;
  startY: number;
  introDelay: number;
  swirlDir: number;

  // Live physics (used when resting in Hero or Capabilities)
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  energy: number;

  // Draw position for current frame
  x: number;
  y: number;
}

const CHAR_ASPECT = 1.72;
const SPARK_GLYPHS = '+*#%@=-:';

function hash01(a: number, b: number, salt: number): number {
  const s = Math.sin(a * 127.1 + b * 311.7 + salt * 74.7) * 43758.5453123;
  return s - Math.floor(s);
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0 || 1e-6));
  return t * t * (3 - 2 * t);
}

function collectGlyphs(
  cols: number,
  rows: number,
  lines: readonly string[],
  lums: readonly string[]
): RawGlyph[] {
  const out: RawGlyph[] = [];
  for (let r = 0; r < rows; r++) {
    const line = lines[r];
    const lumLine = lums[r];
    for (let c = 0; c < cols; c++) {
      const glyph = line[c];
      if (glyph === ' ') continue;
      out.push({
        col: c,
        row: r,
        glyph,
        lum: parseInt(lumLine[c], 36) / 35,
      });
    }
  }
  return out;
}

function buildParticles(): BridgeParticle[] {
  const heroRaw = collectGlyphs(
    HERO_ASCII_COLS,
    HERO_ASCII_ROWS,
    HERO_ASCII_LINES,
    HERO_ASCII_LUMS
  );
  const capRaw = collectGlyphs(
    CAPABILITIES_ASCII_COLS,
    CAPABILITIES_ASCII_ROWS,
    CAPABILITIES_ASCII_LINES,
    CAPABILITIES_ASCII_LUMS
  );

  // Order hero glyphs along a diagonal vertical wave so the thread peels naturally
  const heroOrdered = [...heroRaw].sort((a, b) => {
    const ak = a.row / HERO_ASCII_ROWS * 0.72 + (a.col / HERO_ASCII_COLS) * 0.28;
    const bk = b.row / HERO_ASCII_ROWS * 0.72 + (b.col / HERO_ASCII_COLS) * 0.28;
    return ak - bk;
  });

  // Order capabilities glyphs top-to-bottom with subtle left-right grouping
  const capOrdered = [...capRaw].sort((a, b) => {
    const ak =
      (a.row / CAPABILITIES_ASCII_ROWS) * 0.8 +
      (a.col / CAPABILITIES_ASCII_COLS) * 0.2;
    const bk =
      (b.row / CAPABILITIES_ASCII_ROWS) * 0.8 +
      (b.col / CAPABILITIES_ASCII_COLS) * 0.2;
    return ak - bk;
  });

  // Select evenly spaced hero glyphs matching the exact capabilities glyph count
  const carrierSet = new Set<number>();
  const targetCount = capOrdered.length;
  const heroCount = heroOrdered.length;
  for (let i = 0; i < targetCount; i++) {
    const idx = Math.min(
      heroCount - 1,
      Math.floor((i * heroCount) / targetCount)
    );
    carrierSet.add(idx);
  }
  // Ensure exact count in case rounding collided
  for (let i = 0; carrierSet.size < targetCount && i < heroCount; i++) {
    carrierSet.add(i);
  }

  const particles: BridgeParticle[] = [];
  let capCursor = 0;

  for (let i = 0; i < heroOrdered.length; i++) {
    const h = heroOrdered[i];
    const isCarrier = carrierSet.has(i) && capCursor < capOrdered.length;
    const c = isCarrier ? capOrdered[capCursor++] : null;
    const u =
      isCarrier && targetCount > 1
        ? (capCursor - 1) / (targetCount - 1)
        : i / Math.max(1, heroOrdered.length - 1);

    const s1 = hash01(h.col, h.row, 1);
    const s2 = hash01(h.col, h.row, 2);
    const s3 = hash01(h.col, h.row, 3);
    const s4 = hash01(h.col, h.row, 4);

    particles.push({
      heroCol: h.col,
      heroRow: h.row,
      heroGlyph: h.glyph,
      heroLum: h.lum,
      heroHomeX: 0,
      heroHomeY: 0,

      isCarrier,
      capCol: c ? c.col : 0,
      capRow: c ? c.row : 0,
      capGlyph: c ? c.glyph : ' ',
      capLum: c ? c.lum : 0,
      capHomeX: 0,
      capHomeY: 0,

      u,
      strand: capCursor % 3,
      radialJitter: (s1 - 0.5) * 2,
      morphDelay: u * 0.14 + (s2 - 0.5) * 0.04,

      startX: 0,
      startY: 0,
      introDelay: s3 * 0.85,
      swirlDir: s4 > 0.5 ? 1 : -1,

      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
      energy: 0,

      x: 0,
      y: 0,
    });
  }

  return particles;
}

/** Smooth S-curve thread spine in viewport pixels flowing through Section 2 (#work) */
function sampleThreadSpine(
  u: number,
  tSec: number,
  vw: number,
  vh: number,
  smoothP: number,
  heroBottomY: number,
  capCenterX: number,
  capTopY: number
): { x: number; y: number; nx: number; ny: number } {
  const startY = Math.max(-24, Math.min(vh * 0.2, heroBottomY * 0.42));
  const endY = Math.max(vh * 0.58, Math.min(vh + 36, capTopY + 120));

  // Blend start/end X smoothly from hero center -> sweeping gutters -> capabilities box center
  const heroCenterX = vw * 0.5;
  const targetX = capCenterX > 0 ? capCenterX : vw * 0.28;
  const anchorStartX =
    heroCenterX + (vw * 0.52 - heroCenterX) * smoothstep(0.15, 0.55, smoothP);
  const anchorEndX =
    vw * 0.42 + (targetX - vw * 0.42) * smoothstep(0.45, 0.92, smoothP);

  const sweepAmp = vw < 640 ? vw * 0.32 : Math.min(vw * 0.43, 560);
  const evalXY = (s: number) => {
    const baseY = startY + (endY - startY) * s;
    const baseX = anchorStartX + (anchorEndX - anchorStartX) * s;
    // Dramatic S-curve weaving through left & right gutters of the Projects section
    const envelope = Math.sin(s * Math.PI);
    const wave1 = Math.sin(s * Math.PI * 2.0 - tSec * 0.65) * sweepAmp * 0.92;
    const wave2 = Math.sin(s * Math.PI * 3.5 + tSec * 0.42) * sweepAmp * 0.22;
    return {
      x: baseX + (wave1 + wave2) * envelope,
      y: baseY,
    };
  };

  const p0 = evalXY(u);
  const p1 = evalXY(Math.min(1, u + 0.01));
  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  const len = Math.hypot(dx, dy) || 1;
  return {
    x: p0.x,
    y: p0.y,
    nx: -dy / len,
    ny: dx / len,
  };
}

export function AsciiThreadBridge({
  introPhase,
  onAssemblyComplete,
}: AsciiThreadBridgeProps) {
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

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles = buildParticles();
    const heroBuckets: { x: number; y: number; glyph: string }[][] = Array.from(
      { length: 17 },
      () => []
    );
    const capBuckets: { x: number; y: number; glyph: string }[][] = Array.from(
      { length: 17 },
      () => []
    );

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, vw < 640 ? 1.5 : 2);
    let heroFontSize = 7;
    let capFontSize = 8;
    let smoothP = 0;
    let hasSeededOrigins = false;
    let rafId = 0;
    let prevNow = performance.now();
    const startMs = prevNow;

    const pointer = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      active: false,
    };

    const getPalette = () => {
      const isLight =
        document.documentElement.dataset.resolvedTheme === 'light';
      return {
        rgb: isLight ? '17, 22, 34' : '237, 240, 247',
      };
    };
    let palette = getPalette();

    const resize = () => {
      vw = Math.max(120, window.innerWidth);
      vh = Math.max(120, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, vw < 640 ? 1.5 : 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      hasSeededOrigins = false;
    };

    resize();
    window.addEventListener('resize', resize);

    const themeObserver = new MutationObserver(() => {
      palette = getPalette();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-resolved-theme'],
    });

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (pointer.active) {
        pointer.vx = Math.max(-28, Math.min(28, e.clientX - pointer.x));
        pointer.vy = Math.max(-28, Math.min(28, e.clientY - pointer.y));
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    const drawFrame = (now: number) => {
      const dtMs = Math.min(42, Math.max(8, now - prevNow));
      prevNow = now;
      const dt = dtMs / 16.6667;
      const tSec = (now - startMs) * 0.001;

      const heroEl = document.getElementById('hero-ascii-stage');
      const capEl = document.getElementById('vision-flower-stage');
      if (!heroEl || !capEl) return;

      const heroRect = heroEl.getBoundingClientRect();
      const capRect = capEl.getBoundingClientRect();
      const scrollY = window.scrollY;

      // Compute normalized scroll progress from Hero top -> Capabilities box centered
      const capDocCenterY = capRect.top + scrollY + capRect.height * 0.5;
      const endScroll = Math.max(300, capDocCenterY - vh * 0.52);
      const rawP = clamp01(scrollY / endScroll);
      const followRate = 1 - Math.pow(0.8, dt);
      smoothP += (rawP - smoothP) * followRate;
      if (Math.abs(rawP - smoothP) < 0.0008) smoothP = rawP;

      // Compute Hero grid layout in viewport coordinates
      const isWide = vw >= 640;
      const heroW = Math.max(120, heroRect.width);
      const heroH = Math.max(120, heroRect.height);
      const heroColStep = heroW / HERO_ASCII_COLS;
      const maxHeroRowStep = isWide
        ? (heroH * 0.72) / HERO_ASCII_ROWS
        : (heroH * 0.9) / HERO_ASCII_ROWS;
      const heroRowStep = Math.min(heroColStep * CHAR_ASPECT, maxHeroRowStep);
      const heroGridH = HERO_ASCII_ROWS * heroRowStep;
      const heroBaseY =
        heroRect.top +
        (isWide
          ? Math.max(18, (heroH * 0.72 - heroGridH) * 0.36)
          : (heroH - heroGridH) * 0.5);
      heroFontSize = Math.max(3.6, Math.min(heroColStep * 1.46, heroRowStep * 0.94));
      const mobileGain = heroColStep < 3.4 ? 1.18 : 1;

      // Compute Capabilities grid layout in viewport coordinates (matches CapabilitiesAsciiCanvas)
      const capW = Math.max(120, capRect.width);
      const capH = Math.max(120, capRect.height);
      const fill = 0.94;
      const capColStep = Math.min(
        (capW * fill) / CAPABILITIES_ASCII_COLS,
        (capH * fill) / (CAPABILITIES_ASCII_ROWS * CHAR_ASPECT)
      );
      const capRowStep = capColStep * CHAR_ASPECT;
      const capGridW = CAPABILITIES_ASCII_COLS * capColStep;
      const capGridH = CAPABILITIES_ASCII_ROWS * capRowStep;
      const capOriginX = capRect.left + (capW - capGridW) * 0.5;
      const capOriginY = capRect.top + (capH - capGridH) * 0.5;
      capFontSize = Math.max(3.2, Math.min(capColStep * 1.5, capRowStep * 0.96));

      // Decay pointer velocity
      pointer.vx *= 0.84;
      pointer.vy *= 0.84;

      const phase = introPhaseRef.current;
      const assemblyElapsed =
        phase === 'assembling' && assemblyStartRef.current !== null
          ? (now - assemblyStartRef.current) * 0.001
          : 0;
      const fadeDuration = 0.42;
      const moveDelay = 0.08;
      const moveDuration = 1.38;
      const assemblyDuration = moveDelay + moveDuration;
      let allArrived = phase === 'assembling';

      for (let b = 0; b < 17; b++) {
        heroBuckets[b].length = 0;
        capBuckets[b].length = 0;
      }

      const heroInteractActive =
        smoothP < 0.08 && phase === 'done' && pointer.active;
      const capInteractActive =
        smoothP > 0.92 && phase === 'done' && pointer.active;
      const heroInteractRadius = Math.max(80, Math.min(heroW, heroH) * 0.2);
      const heroInteractRadiusSq = heroInteractRadius * heroInteractRadius;
      const capInteractRadius = Math.max(64, Math.min(capW, capH) * 0.22);
      const capInteractRadiusSq = capInteractRadius * capInteractRadius;

      const capCenterX = capRect.left + capRect.width * 0.5;
      const threadStrength =
        smoothstep(0.1, 0.28, smoothP) * (1 - smoothstep(0.76, 0.94, smoothP));

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.heroHomeX = heroRect.left + (p.heroCol + 0.5) * heroColStep;
        p.heroHomeY = heroBaseY + (p.heroRow + 0.5) * heroRowStep;

        if (!hasSeededOrigins) {
          const sx = hash01(p.heroCol, p.heroRow, 11);
          const sy = hash01(p.heroCol, p.heroRow, 12);
          p.startX = heroRect.left + (0.02 + sx * 0.96) * heroW;
          p.startY = heroRect.top + (0.03 + sy * 0.93) * heroH;
        }

        if (p.isCarrier) {
          p.capHomeX = capOriginX + (p.capCol + 0.5) * capColStep;
          p.capHomeY = capOriginY + (p.capRow + 0.5) * capRowStep;
        }

        // First-visit loading: hide glyphs until loading overlay fades out
        if (phase === 'loading') {
          continue;
        }

        // Hero random fade-in assembly (active at scroll top)
        if (phase === 'assembling' && smoothP < 0.08) {
          const localT = assemblyElapsed - p.introDelay;
          if (localT <= 0) {
            allArrived = false;
            continue;
          }

          const fadeU = Math.min(1, localT / fadeDuration);
          const alphaFactor = fadeU * fadeU * (3 - 2 * fadeU);

          if (localT < assemblyDuration) {
            const moveU = Math.max(
              0,
              Math.min(1, (localT - moveDelay) / moveDuration)
            );
            const e =
              moveU < 0.5
                ? 4 * moveU * moveU * moveU
                : 1 - Math.pow(-2 * moveU + 2, 3) / 2;
            const dxPath = p.heroHomeX - p.startX;
            const dyPath = p.heroHomeY - p.startY;
            const pathLen = Math.hypot(dxPath, dyPath) || 1;
            const arcAmp =
              Math.sin(moveU * Math.PI) *
              (1 - moveU) *
              Math.min(85, pathLen * 0.2);
            const px =
              p.startX + dxPath * e + (-dyPath / pathLen) * arcAmp * p.swirlDir;
            const py =
              p.startY + dyPath * e + (dxPath / pathLen) * arcAmp * p.swirlDir;
            p.energy = (1 - moveU) * 0.65 * alphaFactor;
            const baseA = Math.max(
              0.18,
              Math.min(1, (0.24 + p.heroLum * 0.64 + p.energy * 0.45) * mobileGain)
            );
            const bi = Math.min(16, Math.max(0, Math.round(baseA * alphaFactor * 16)));
            heroBuckets[bi].push({ x: px, y: py, glyph: p.heroGlyph });
            allArrived = false;
            continue;
          } else {
            p.ox = 0;
            p.oy = 0;
            p.vx = 0;
            p.vy = 0;
          }
        } else if (phase === 'assembling' && smoothP >= 0.08) {
          // If the user scrolls down immediately during assembly, release straight into the thread morph
          allArrived = true;
        }

        // Non-carrier extra hero glyphs fade out cleanly early (no circle/clump artifact)
        if (!p.isCarrier) {
          if (smoothP >= 0.28) continue;
          const fadeOut = 1 - smoothstep(0.03, 0.26, smoothP);
          if (fadeOut <= 0.01) continue;

          if (heroInteractActive) {
            const dx = p.heroHomeX + p.ox - pointer.x;
            const dy = p.heroHomeY + p.oy - pointer.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < heroInteractRadiusSq) {
              const dist = Math.sqrt(dSq) || 0.001;
              const falloff = 1 - dist / heroInteractRadius;
              const f2 = falloff * falloff;
              p.vx += ((dx / dist) * f2 * 5.6 + pointer.vx * f2 * 0.24) * dt;
              p.vy += ((dy / dist) * f2 * 5.6 + pointer.vy * f2 * 0.24) * dt;
              p.energy = Math.min(1, Math.max(p.energy, falloff * 0.95));
            }
          }

          const damp = Math.pow(0.79, dt);
          p.vx = (p.vx - p.ox * 0.115 * dt) * damp;
          p.vy = (p.vy - p.oy * 0.115 * dt) * damp;
          p.ox += p.vx * dt;
          p.oy += p.vy * dt;
          p.energy *= Math.pow(0.91, dt);

          const drift = smoothstep(0.02, 0.26, smoothP) * 26;
          const px = p.heroHomeX + p.ox;
          const py = p.heroHomeY + p.oy - drift * 0.4;
          if (py < -20 || py > vh + 20) continue;

          const shimmer =
            Math.sin(tSec * 1.4 + p.heroCol * 0.08 + p.heroRow * 0.14) * 0.035;
          const baseA = Math.max(
            0.18,
            Math.min(
              1,
              (0.24 + p.heroLum * 0.64 + p.energy * 0.45 + shimmer) * mobileGain
            )
          );
          const alpha = baseA * fadeOut;
          const bi = Math.min(16, Math.max(0, Math.round(alpha * 16)));
          let ch = p.heroGlyph;
          if (smoothP < 0.04 && p.energy > 0.48 && Math.abs(p.ox) + Math.abs(p.oy) > 7) {
            ch =
              SPARK_GLYPHS[
                Math.floor(tSec * 22 + p.heroCol + p.heroRow) % SPARK_GLYPHS.length
              ];
          }
          heroBuckets[bi].push({ x: px, y: py, glyph: ch });
          continue;
        }

        // Carrier glyph: Hero -> Braided Thread -> Capabilities Reaching Hands
        if (heroInteractActive || capInteractActive) {
          const baseX = heroInteractActive ? p.heroHomeX : p.capHomeX;
          const baseY = heroInteractActive ? p.heroHomeY : p.capHomeY;
          const r = heroInteractActive ? heroInteractRadius : capInteractRadius;
          const rSq = heroInteractActive ? heroInteractRadiusSq : capInteractRadiusSq;
          const pushScale = heroInteractActive ? 5.6 : 3.8;
          const dx = baseX + p.ox - pointer.x;
          const dy = baseY + p.oy - pointer.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < rSq) {
            const dist = Math.sqrt(dSq) || 0.001;
            const falloff = 1 - dist / r;
            const f2 = falloff * falloff;
            p.vx += ((dx / dist) * f2 * pushScale + pointer.vx * f2 * 0.22) * dt;
            p.vy += ((dy / dist) * f2 * pushScale + pointer.vy * f2 * 0.22) * dt;
            p.energy = Math.min(1, Math.max(p.energy, falloff * 0.92));
          }
        }

        const damp = Math.pow(0.79, dt);
        const stiffness = capInteractActive ? 0.14 : 0.115;
        p.vx = (p.vx - p.ox * stiffness * dt) * damp;
        p.vy = (p.vy - p.oy * stiffness * dt) * damp;
        p.ox += p.vx * dt;
        p.oy += p.vy * dt;
        p.energy *= Math.pow(0.91, dt);

        // Damp mouse offsets rapidly once scrolling begins so morph starts cleanly
        const interactOffsetScale =
          1 - smoothstep(0.02, 0.12, smoothP) * (1 - smoothstep(0.88, 0.98, smoothP));

        let px: number;
        let py: number;

        // Gather into thread [0.00..0.34], travel along thread [0.28..0.76], unwind into Capabilities [0.68..1.00]
        const gatherStart = 0.0 + p.morphDelay * 0.55;
        const gatherEnd = 0.28 + p.morphDelay * 0.55;
        const releaseStart = 0.66 + p.morphDelay * 0.55;
        const releaseEnd = 0.9 + p.morphDelay * 0.55;

        if (smoothP <= gatherStart) {
          px = p.heroHomeX + p.ox * interactOffsetScale;
          py = p.heroHomeY + p.oy * interactOffsetScale;
        } else if (smoothP >= releaseEnd) {
          px = p.capHomeX + p.ox * interactOffsetScale;
          py = p.capHomeY + p.oy * interactOffsetScale;
        } else {
          const sp = sampleThreadSpine(
            p.u,
            tSec,
            vw,
            vh,
            smoothP,
            heroRect.bottom,
            capCenterX,
            capRect.top
          );
          const taper = 0.35 + 0.65 * Math.sin(p.u * Math.PI);
          const braidPhase = p.u * 22 - tSec * 2.1 + (p.strand * Math.PI * 2) / 3;
          const braidOffset =
            Math.sin(braidPhase) * (13 + 7 * taper) +
            p.radialJitter * 6.5 * taper;
          const threadX = sp.x + sp.nx * braidOffset;
          const threadY = sp.y + sp.ny * braidOffset;

          if (smoothP < gatherEnd) {
            const e = smoothstep(gatherStart, gatherEnd, smoothP);
            px = p.heroHomeX + p.ox * interactOffsetScale + (threadX - (p.heroHomeX + p.ox * interactOffsetScale)) * e;
            py = p.heroHomeY + p.oy * interactOffsetScale + (threadY - (p.heroHomeY + p.oy * interactOffsetScale)) * e;
          } else if (smoothP <= releaseStart) {
            px = threadX;
            py = threadY;
          } else {
            const e = smoothstep(releaseStart, releaseEnd, smoothP);
            px = threadX + (p.capHomeX + p.ox * interactOffsetScale - threadX) * e;
            py = threadY + (p.capHomeY + p.oy * interactOffsetScale - threadY) * e;
          }
        }

        if (px < -30 || px > vw + 30 || py < -30 || py > vh + 30) continue;

        const heroShimmer =
          Math.sin(tSec * 1.4 + p.heroCol * 0.08 + p.heroRow * 0.14) * 0.035;
        const capShimmer =
          Math.sin(tSec * 1.3 + p.capCol * 0.11 + p.capRow * 0.15) * 0.04;

        const heroA = Math.max(
          0.18,
          Math.min(
            1,
            (0.24 + p.heroLum * 0.64 + p.energy * 0.45 + heroShimmer) * mobileGain
          )
        );
        const capA = Math.max(
          0.16,
          Math.min(1, 0.22 + p.capLum * 0.78 + p.energy * 0.4 + capShimmer)
        );
        const threadBoost = threadStrength * 0.22;

        // Smooth non-blinking character cross-fade strictly in the middle of thread travel
        const morphMix = smoothstep(0.42, 0.58, smoothP);

        if (morphMix < 0.99) {
          let ch = p.heroGlyph;
          if (smoothP < 0.04 && p.energy > 0.48 && Math.abs(p.ox) + Math.abs(p.oy) > 7) {
            ch =
              SPARK_GLYPHS[
                Math.floor(tSec * 22 + p.heroCol + p.heroRow) % SPARK_GLYPHS.length
              ];
          }
          const a = Math.min(1, heroA * (1 - morphMix) + threadBoost * (1 - morphMix));
          const bi = Math.min(16, Math.max(0, Math.round(a * 16)));
          if (bi > 0) heroBuckets[bi].push({ x: px, y: py, glyph: ch });
        }

        if (morphMix > 0.01) {
          let ch = p.capGlyph;
          if (smoothP > 0.96 && p.energy > 0.5 && Math.abs(p.ox) + Math.abs(p.oy) > 6) {
            ch =
              SPARK_GLYPHS[
                Math.floor(tSec * 18 + p.capCol + p.capRow) % SPARK_GLYPHS.length
              ];
          }
          const a = Math.min(1, capA * morphMix + threadBoost * morphMix);
          const bi = Math.min(16, Math.max(0, Math.round(a * 16)));
          if (bi > 0) capBuckets[bi].push({ x: px, y: py, glyph: ch });
        }
      }

      hasSeededOrigins = true;

      if (phase === 'assembling' && allArrived && !assemblyNotifiedRef.current) {
        assemblyNotifiedRef.current = true;
        introPhaseRef.current = 'done';
        onAssemblyCompleteRef.current?.();
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);

      // Subtle continuous silk filament connecting the braided ASCII thread behind #work
      if (threadStrength > 0.02) {
        const steps = 64;
        ctx.save();
        ctx.lineCap = 'round';
        for (let strand = 0; strand < 3; strand++) {
          ctx.beginPath();
          for (let s = 0; s <= steps; s++) {
            const u = s / steps;
            const sp = sampleThreadSpine(
              u,
              tSec,
              vw,
              vh,
              smoothP,
              heroRect.bottom,
              capCenterX,
              capRect.top
            );
            const taper = 0.35 + 0.65 * Math.sin(u * Math.PI);
            const offset =
              Math.sin(u * 22 - tSec * 2.1 + (strand * Math.PI * 2) / 3) *
              (13 + 7 * taper);
            const x = sp.x + sp.nx * offset;
            const y = sp.y + sp.ny * offset;
            if (s === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = `rgba(${palette.rgb}, ${(
            threadStrength * (strand === 0 ? 0.2 : 0.1)
          ).toFixed(3)})`;
          ctx.lineWidth = strand === 0 ? 1.2 : 0.8;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Draw Hero glyph font bucket pass
      const threadFontSize = Math.max(6.5, Math.min(9.5, vw * 0.0068));
      const curHeroFont =
        heroFontSize +
        (threadFontSize - heroFontSize) * smoothstep(0.12, 0.35, smoothP);
      ctx.font = `500 ${curHeroFont.toFixed(2)}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let b = 0; b < 17; b++) {
        const list = heroBuckets[b];
        if (list.length === 0) continue;
        ctx.fillStyle = `rgba(${palette.rgb}, ${(b / 16).toFixed(2)})`;
        for (let i = 0; i < list.length; i++) {
          const item = list[i];
          ctx.fillText(item.glyph, item.x, item.y);
        }
      }

      // Draw Capabilities glyph font bucket pass
      const curCapFont =
        threadFontSize +
        (capFontSize - threadFontSize) * smoothstep(0.68, 0.94, smoothP);
      ctx.font = `500 ${curCapFont.toFixed(2)}px "JetBrains Mono", ui-monospace, monospace`;

      for (let b = 0; b < 17; b++) {
        const list = capBuckets[b];
        if (list.length === 0) continue;
        ctx.fillStyle = `rgba(${palette.rgb}, ${(b / 16).toFixed(2)})`;
        for (let i = 0; i < list.length; i++) {
          const item = list[i];
          ctx.fillText(item.glyph, item.x, item.y);
        }
      }
    };

    const tick = (now: number) => {
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    drawFrame(performance.now());
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      themeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      id="ascii-thread-bridge"
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] h-full w-full"
    />
  );
}
