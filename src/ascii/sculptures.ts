import type { AsciiRenderMode, AsciiSceneId } from '../data/portfolio';

// 8x8 Bayer ordered dithering threshold matrix (normalized 0..1) — faithful to Images 1, 2, 7
const BAYER_8X8 = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
].map((row) => row.map((v) => (v + 0.5) / 64));

// Density ramps inspired directly by Images 4, 5, 6
const RAMP_DENSITY = ' .:-=+*#%@';
const RAMP_ECSTASY = ' .:~^7JY5PGB#&@R';
const RAMP_CONTOUR = ' .,;ilzI8Z$WM#@';

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

// Smooth minimum for organic anatomical blending
function smin(a: number, b: number, k: number): number {
  const h = clamp01(0.5 + (0.5 * (b - a)) / k);
  return b * (1 - h) + a * h - k * h * (1 - h);
}

// Capsule signed distance in 2D with variable radii at endpoints
function sdTaperedCapsule(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  ra: number,
  rb: number
): { dist: number; t: number } {
  const bax = bx - ax;
  const bay = by - ay;
  const pax = px - ax;
  const pay = py - ay;
  const lenSq = bax * bax + bay * bay || 1e-6;
  const t = clamp01((pax * bax + pay * bay) / lenSq);
  const dx = pax - bax * t;
  const dy = pay - bay * t;
  const r = ra + (rb - ra) * t;
  return { dist: Math.sqrt(dx * dx + dy * dy) - r, t };
}

// Hash noise for subtle hair curls & paper grain modulation
function hash2(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function noise2(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

// Convert SDF distance to smooth 3D dome height (gives authentic cylindrical chiaroscuro)
function sdfHeight(dist: number, scale = 0.08): number {
  if (dist >= 0) return 0;
  const depth = Math.min(1, -dist / scale);
  return Math.sqrt(Math.max(0, 1 - (1 - depth) * (1 - depth)));
}

// Helper to evaluate an articulated 5-finger sculptural hand
function evalArticulatedHandHeight(
  px: number,
  py: number,
  spec: {
    forearmA: [number, number, number];
    forearmB: [number, number, number];
    palmA: [number, number, number];
    palmB: [number, number, number];
    fingers: Array<[[number, number, number], [number, number, number], [number, number, number]]>;
  }
): number {
  let d = 999;

  const fa = sdTaperedCapsule(
    px,
    py,
    spec.forearmA[0],
    spec.forearmA[1],
    spec.forearmB[0],
    spec.forearmB[1],
    spec.forearmA[2],
    spec.forearmB[2]
  ).dist;
  d = Math.min(d, fa);

  const palm = sdTaperedCapsule(
    px,
    py,
    spec.palmA[0],
    spec.palmA[1],
    spec.palmB[0],
    spec.palmB[1],
    spec.palmA[2],
    spec.palmB[2]
  ).dist;
  d = smin(d, palm, 0.06);

  for (const [p0, p1, p2] of spec.fingers) {
    const seg1 = sdTaperedCapsule(px, py, p0[0], p0[1], p1[0], p1[1], p0[2], p1[2]).dist;
    const seg2 = sdTaperedCapsule(px, py, p1[0], p1[1], p2[0], p2[1], p1[2], p2[2]).dist;
    const finger = smin(seg1, seg2, 0.014);
    d = smin(d, finger, 0.025);
  }

  return sdfHeight(d, 0.085);
}

// 1. Creation of Intelligence (Image 5 + Image 1)
function sampleCreationHands(
  u: number,
  v: number,
  t: number,
  mx: number,
  my: number
): number {
  // Expand vertical projection slightly so fingers & forearms feel sculptural
  const sv = v * 0.82;
  const ripple = Math.sin(u * 14 - t * 1.4) * 0.005;
  const ptrMag = Math.min(1, Math.hypot(mx, my));

  // Left reaching hand (human / creator — subtle depth counter-parallax)
  const hLeft = evalArticulatedHandHeight(u - mx * 0.022, sv + ripple - my * 0.016, {
    forearmA: [-1.25, -0.36, 0.21],
    forearmB: [-0.66, -0.14, 0.145],
    palmA: [-0.64, -0.13, 0.16],
    palmB: [-0.38, -0.02, 0.155],
    fingers: [
      // Thumb
      [
        [-0.48, 0.05, 0.055],
        [-0.38, 0.19, 0.042],
        [-0.29, 0.26, 0.03],
      ],
      // Index (reaching toward spark)
      [
        [-0.36, -0.08, 0.044],
        [-0.24, -0.02, 0.035],
        [-0.135, 0.028, 0.023],
      ],
      // Middle
      [
        [-0.35, -0.02, 0.044],
        [-0.22, 0.075, 0.036],
        [-0.115, 0.155, 0.025],
      ],
      // Ring
      [
        [-0.38, 0.04, 0.041],
        [-0.26, 0.15, 0.033],
        [-0.175, 0.245, 0.023],
      ],
      // Pinky
      [
        [-0.42, 0.08, 0.037],
        [-0.31, 0.20, 0.029],
        [-0.24, 0.295, 0.021],
      ],
    ],
  });

  // Right receiving hand (machine / synthesis — horizontal reach + depth parallax)
  const hRight = evalArticulatedHandHeight(u + mx * 0.014, sv - ripple + my * 0.012, {
    forearmA: [1.25, 0.18, 0.215],
    forearmB: [0.68, 0.11, 0.148],
    palmA: [0.66, 0.10, 0.158],
    palmB: [0.40, 0.04, 0.152],
    fingers: [
      // Thumb tucked slightly up
      [
        [0.44, -0.04, 0.05],
        [0.31, -0.08, 0.038],
        [0.21, -0.06, 0.028],
      ],
      // Index reaching straight across (Creation of Adam iconic silhouette)
      [
        [0.39, 0.02, 0.044],
        [0.25, 0.024, 0.035],
        [0.14, 0.028, 0.023],
      ],
      // Middle relaxed downward
      [
        [0.39, 0.075, 0.042],
        [0.27, 0.155, 0.034],
        [0.19, 0.245, 0.024],
      ],
      // Ring
      [
        [0.42, 0.11, 0.039],
        [0.31, 0.21, 0.031],
        [0.24, 0.295, 0.022],
      ],
      // Pinky
      [
        [0.46, 0.145, 0.035],
        [0.37, 0.25, 0.027],
        [0.31, 0.33, 0.019],
      ],
    ],
  });

  const h = Math.max(hLeft, hRight);

  // Floating singularity spark between fingertips with subtle pointer magnetism
  const sx = u - mx * 0.065;
  const sy = sv - 0.028 - my * 0.045;
  const sd = Math.hypot(sx, sy);
  const pulse = 0.86 + 0.14 * Math.sin(t * 2.6);
  const coreSpark = smoothstep(0.054 * pulse, 0.0, sd);
  const angle = Math.atan2(sy, sx);
  const rayMask = Math.pow(
    Math.max(0, Math.cos(angle * 4 + t * 0.45 + mx * 0.9 - my * 0.45)),
    14
  );
  const rays = smoothstep(0.17, 0.03, sd) * rayMask * (0.65 + ptrMag * 0.22);

  // Volumetric chiaroscuro pointer glow across the void & sculptural ridges
  const ptrDist = Math.hypot(u - mx * 0.88, sv - my * 0.68);
  const ptrAura = ptrMag * smoothstep(0.42, 0.02, ptrDist) * 0.16;

  if (h <= 0.005) {
    return clamp01(coreSpark * 0.96 + rays + ptrAura * 0.55);
  }

  // Approximate normal via top-edge rim & scanline modulation with responsive key light
  const lx = -0.32 + mx * 0.95;
  const ly = -0.82 + my * 0.72;
  const lz = 0.58;
  const lenL = Math.hypot(lx, ly, lz);
  const scanline = 0.84 + 0.16 * Math.sin(sv * 155);
  const rim = Math.pow(1 - h, 1.2) * 0.58;
  const topBias = clamp01((-sv + 0.4) * 0.9);
  const shade = clamp01(
    (h * 0.82 + rim * (0.45 + 0.55 * topBias)) *
      (0.64 + 0.36 * ((lx * -u + ly * sv + lz) / lenL)) *
      scanline
  );

  const tendon = 0.92 + 0.08 * Math.sin(u * 32 + sv * 14);
  const litSurface = shade * tendon + ptrAura * (0.4 + h * 1.15);
  return clamp01(Math.max(litSurface, coreSpark * 0.98 + rays));
}

// 2. Classical Profile Bust (Image 2 — David chiaroscuro)
function sampleDavidBust(
  u: number,
  v: number,
  t: number,
  mx: number,
  my: number
): number {
  // u in [-0.75, 0.75], v in [-0.95, 0.95]
  // Profile silhouette facing RIGHT: evaluate signed distance to classical profile contour
  let profileX = -999;

  if (v >= -0.78 && v <= 0.92) {
    if (v < -0.45) {
      // Crown & curly hair top
      const arc = Math.sqrt(Math.max(0, 1 - Math.pow((v + 0.35) / 0.45, 2)));
      profileX = -0.05 + 0.42 * arc + 0.035 * Math.sin(v * 28 + 0.5);
    } else if (v < -0.28) {
      // Forehead & brow ridge
      const f = (v + 0.45) / 0.17;
      profileX = 0.30 + 0.045 * Math.sin(f * Math.PI);
    } else if (v < -0.20) {
      // Eye socket recess
      const f = (v + 0.28) / 0.08;
      profileX = 0.31 - 0.035 * Math.sin(f * Math.PI);
    } else if (v < -0.02) {
      // Straight classical Greek nose bridge
      const f = (v + 0.20) / 0.18;
      profileX = 0.28 + 0.145 * f;
    } else if (v < 0.03) {
      // Under nose undercut
      const f = (v + 0.02) / 0.05;
      profileX = 0.425 - 0.125 * f;
    } else if (v < 0.09) {
      // Upper lip
      const f = (v - 0.03) / 0.06;
      profileX = 0.30 + 0.03 * Math.sin(f * Math.PI);
    } else if (v < 0.16) {
      // Lower lip & cleft
      const f = (v - 0.09) / 0.07;
      profileX = 0.29 + 0.028 * Math.sin(f * Math.PI) - 0.02 * f;
    } else if (v < 0.28) {
      // Sculpted chin
      const f = (v - 0.16) / 0.12;
      profileX = 0.27 + 0.055 * Math.sin(f * Math.PI) - 0.02 * f;
    } else if (v < 0.38) {
      // Underside of chin to throat
      const f = (v - 0.28) / 0.10;
      profileX = 0.275 - 0.18 * f;
    } else if (v < 0.72) {
      // Throat & sternocleidomastoid curve
      const f = (v - 0.38) / 0.34;
      profileX = 0.095 - 0.04 * Math.sin(f * Math.PI * 0.7) + 0.05 * f;
    } else {
      // Draped chest edge
      const f = (v - 0.72) / 0.20;
      profileX = 0.12 + 0.18 * f;
    }
  }

  // Back of head / shoulder mass stays deep in shadow (u > -0.58)
  const backEdge = -0.58 - 0.2 * smoothstep(0.35, 0.9, v);
  if (u > profileX || u < backEdge || v < -0.78 || v > 0.92) {
    return 0;
  }

  const distFromProfile = profileX - u;

  // Sculptural chiaroscuro: only front rim + cheek + nose + brow + curls emerge from deep black!
  const frontRim = smoothstep(0.28, 0.0, distFromProfile);
  const cheekbone =
    Math.exp(-((u - 0.13) ** 2 / 0.012 + (v + 0.09) ** 2 / 0.015)) * 0.85;
  const templeLight =
    Math.exp(-((u - 0.08) ** 2 / 0.02 + (v + 0.38) ** 2 / 0.018)) * 0.72;
  const jawHighlight =
    Math.exp(-((u - 0.05) ** 2 / 0.025 + (v - 0.26) ** 2 / 0.008)) * 0.55;
  const eyeShadow =
    1 - Math.exp(-((u - 0.22) ** 2 / 0.0035 + (v + 0.22) ** 2 / 0.0022)) * 0.88;
  const collar =
    smoothstep(0.14, 0.02, Math.abs(v - 0.84 - u * 0.22)) *
    smoothstep(0.1, -0.4, u) *
    0.7;

  // Layered classical hair curls in upper-left/top region
  const hairMask =
    smoothstep(-0.22, -0.55, v) * smoothstep(0.28, -0.05, u) +
    smoothstep(-0.1, -0.45, u) * smoothstep(0.18, -0.35, v) * 0.75;
  const curlWave =
    0.5 +
    0.5 *
      Math.sin(
        u * 26 +
          v * 18 +
          noise2(u * 7 + t * 0.08, v * 7) * 5.2
      );
  const hairHighlight = clamp01(hairMask) * Math.pow(curlWave, 2.2) * 0.82;

  // Interactive directional light shift from pointer
  const lightShift = clamp01(0.85 + mx * 0.25 - my * 0.18);

  const faceMass =
    (frontRim * 0.78 + cheekbone + templeLight + jawHighlight) *
    eyeShadow *
    smoothstep(0.65, 0.25, v);

  return clamp01(Math.max(faceMass, hairHighlight, collar) * lightShift);
}

// 3. X-Ray Botanical Peony & Neural Bee (Image 4)
function samplePeonyCV(
  u: number,
  v: number,
  t: number,
  mx: number,
  my: number
): number {
  // Peony centered at (0.14, 0.15)
  const px = u - 0.14;
  const py = v - 0.15;
  const r = Math.hypot(px, py);
  const theta = Math.atan2(py, px);

  let flower = 0;
  // Concentric X-ray luminous petals with deeper veins and soft glow
  const rings = [
    { rad: 0.54, petals: 7, phase: 0.2 + t * 0.03, w: 0.65 },
    { rad: 0.39, petals: 9, phase: 1.1 - t * 0.02, w: 0.78 },
    { rad: 0.25, petals: 11, phase: 2.3, w: 0.94 },
  ];

  for (const ring of rings) {
    const ruffle =
      ring.rad *
      (0.8 +
        0.2 * Math.abs(Math.sin(theta * (ring.petals * 0.5) + ring.phase)) +
        0.04 * Math.sin(theta * 15 + ring.phase));
    if (r < ruffle) {
      const edgeRim = smoothstep(ruffle - 0.085, ruffle, r);
      const veins =
        0.42 + 0.58 * Math.pow(Math.abs(Math.sin(theta * ring.petals * 2)), 4);
      const translucent = smoothstep(0.02, ruffle, r) * 0.34;
      flower = Math.max(flower, (edgeRim * 0.88 + translucent * veins) * ring.w);
    }
  }

  // Luminous stamen core
  const stamenAngle = Math.sin(theta * 24 + r * 30) * 0.5 + 0.5;
  const core = smoothstep(0.18, 0.01, r) * (0.55 + 0.45 * stamenAngle);
  flower = Math.max(flower, core);

  // Curved stem descending right
  const stemCurveX = 0.24 + (v - 0.34) * 0.26;
  const stem =
    v > 0.32
      ? smoothstep(0.04, 0.01, Math.abs(u - stemCurveX)) *
        smoothstep(0.32, 0.42, v) *
        0.74
      : 0;

  // Hovering Neural Bee centered at (-0.42, -0.34)
  const bx = u + 0.42 - Math.sin(t * 1.3) * 0.015;
  const by = v + 0.34 - Math.cos(t * 1.7) * 0.015;
  const rot = -0.35;
  const rbx = bx * Math.cos(rot) - by * Math.sin(rot);
  const rby = bx * Math.sin(rot) + by * Math.cos(rot);

  const abdomen = smoothstep(
    0.11,
    0.02,
    Math.hypot((rbx + 0.08) * 0.8, rby * 1.25)
  );
  const stripes = 0.5 + 0.5 * Math.sin(rbx * 85);
  const thorax = smoothstep(0.068, 0.012, Math.hypot(rbx - 0.015, rby * 1.05));
  const head = smoothstep(0.044, 0.01, Math.hypot(rbx - 0.09, rby));
  const wingFlap = 0.018 * Math.sin(t * 14);
  const wing1 =
    smoothstep(
      0.105,
      0.03,
      Math.hypot((rbx + 0.03) * 0.68, (rby + 0.095 + wingFlap) * 1.55)
    ) * 0.85;
  const wing2 =
    smoothstep(
      0.082,
      0.02,
      Math.hypot((rbx + 0.065) * 0.78, (rby + 0.065 - wingFlap) * 1.65)
    ) * 0.68;

  const bee = Math.max(abdomen * stripes, thorax, head, wing1, wing2);

  // Pointer X-ray boost near cursor
  const ptrDist = Math.hypot(u - mx, v - my);
  const xRayBoost = 1 + smoothstep(0.45, 0.0, ptrDist) * 0.25;

  return clamp01(Math.max(flower, stem, bee) * xRayBoost);
}

// 4. Soaring Wing / Creative Ecstasy Sculpture (Image 6)
function sampleSoaringWing(
  u: number,
  v: number,
  t: number,
  mx: number,
  my: number
): number {
  const x = u - 0.04;
  const y = v;

  // Spine rising diagonally from bottom-left-center toward upper-right
  const spineDist = sdTaperedCapsule(x, y, -0.26, 0.92, 0.06, -0.18, 0.055, 0.13).dist;
  let density = sdfHeight(spineDist, 0.13) * 0.88;

  // Left grand sweeping wing (14 layered primary flight feathers)
  for (let i = 0; i < 14; i++) {
    const f = i / 13;
    const anchorX = -0.02 + f * 0.08;
    const anchorY = -0.14 + f * 0.42;
    const tipX = -0.88 + Math.pow(f, 1.4) * 0.6 + Math.sin(t * 0.9 + f) * 0.012;
    const tipY = -0.66 + f * 0.78;
    const feather = sdTaperedCapsule(
      x,
      y,
      anchorX,
      anchorY,
      tipX,
      tipY,
      0.078 - f * 0.02,
      0.018
    ).dist;
    const fHeight = sdfHeight(feather, 0.065);
    const barb = 0.8 + 0.2 * Math.sin((x - y) * 52 + i);
    density = Math.max(density, fHeight * barb * (0.98 - f * 0.25));
  }

  // Right soaring secondary wing & crown crest
  for (let i = 0; i < 10; i++) {
    const f = i / 9;
    const anchorX = 0.05;
    const anchorY = -0.2 + f * 0.38;
    const tipX = 0.62 - f * 0.22;
    const tipY = -0.82 + f * 0.62;
    const feather = sdTaperedCapsule(
      x,
      y,
      anchorX,
      anchorY,
      tipX,
      tipY,
      0.068 - f * 0.018,
      0.016
    ).dist;
    const fHeight = sdfHeight(feather, 0.06);
    density = Math.max(density, fHeight * (0.94 - f * 0.2));
  }

  const bottomFade = smoothstep(0.98, 0.44, y);
  const pointerGlow = 1 + smoothstep(0.5, 0.0, Math.hypot(u - mx, v - my)) * 0.22;
  return clamp01(density * bottomFade * pointerGlow);
}

// 5. Reaching Hands Toward Singularity Flame (Images 1 & 7)
function sampleReachingHands(
  u: number,
  v: number,
  t: number,
  mx: number,
  my: number
): number {
  const centralHand = evalArticulatedHandHeight(u, v, {
    forearmA: [-0.02, 1.05, 0.135],
    forearmB: [0.0, 0.20, 0.095],
    palmA: [0.0, 0.18, 0.11],
    palmB: [0.0, -0.04, 0.12],
    fingers: [
      [
        [0.075, 0.05, 0.042],
        [0.17, -0.03, 0.032],
        [0.24, -0.13, 0.022],
      ],
      [
        [0.05, -0.10, 0.033],
        [0.068, -0.24, 0.026],
        [0.08, -0.37, 0.019],
      ],
      [
        [0.0, -0.11, 0.035],
        [0.0, -0.27, 0.027],
        [0.0, -0.42, 0.019],
      ],
      [
        [-0.055, -0.10, 0.033],
        [-0.078, -0.24, 0.026],
        [-0.10, -0.37, 0.019],
      ],
      [
        [-0.10, -0.06, 0.029],
        [-0.145, -0.18, 0.022],
        [-0.19, -0.28, 0.016],
      ],
    ],
  });

  const sideLeft = evalArticulatedHandHeight(u, v, {
    forearmA: [-0.74, 1.05, 0.125],
    forearmB: [-0.46, 0.56, 0.09],
    palmA: [-0.46, 0.56, 0.10],
    palmB: [-0.36, 0.36, 0.095],
    fingers: [
      [
        [-0.30, 0.42, 0.032],
        [-0.24, 0.30, 0.025],
        [-0.19, 0.21, 0.018],
      ],
      [
        [-0.35, 0.32, 0.028],
        [-0.31, 0.19, 0.022],
        [-0.28, 0.10, 0.016],
      ],
      [
        [-0.39, 0.32, 0.028],
        [-0.38, 0.18, 0.022],
        [-0.37, 0.08, 0.016],
      ],
      [
        [-0.43, 0.35, 0.025],
        [-0.44, 0.22, 0.019],
        [-0.45, 0.14, 0.014],
      ],
      [
        [-0.46, 0.39, 0.022],
        [-0.50, 0.27, 0.017],
        [-0.53, 0.20, 0.013],
      ],
    ],
  });

  const sideRight = evalArticulatedHandHeight(u, v, {
    forearmA: [0.76, 1.05, 0.125],
    forearmB: [0.46, 0.58, 0.092],
    palmA: [0.46, 0.58, 0.10],
    palmB: [0.35, 0.36, 0.095],
    fingers: [
      [
        [0.28, 0.42, 0.032],
        [0.22, 0.30, 0.025],
        [0.18, 0.22, 0.018],
      ],
      [
        [0.33, 0.32, 0.028],
        [0.29, 0.19, 0.022],
        [0.26, 0.10, 0.016],
      ],
      [
        [0.37, 0.32, 0.028],
        [0.36, 0.18, 0.022],
        [0.35, 0.09, 0.016],
      ],
      [
        [0.41, 0.35, 0.025],
        [0.42, 0.22, 0.019],
        [0.43, 0.14, 0.014],
      ],
      [
        [0.44, 0.39, 0.022],
        [0.49, 0.27, 0.017],
        [0.52, 0.20, 0.013],
      ],
    ],
  });

  // Floating radiant flame / emblem at top void (Image 1)
  const fx = u;
  const fy = v + 0.66;
  const flame =
    smoothstep(0.13, 0.01, Math.hypot(fx * 1.4, fy * 0.85)) *
    (0.75 + 0.25 * Math.sin(fy * 45 - t * 3.5));
  const fAng = Math.atan2(fy, fx);
  const fRays =
    smoothstep(0.32, 0.06, Math.hypot(fx, fy)) *
    Math.pow(Math.max(0, Math.cos(fAng * 6)), 14) *
    0.75;
  const topLine =
    smoothstep(0.016, 0.0, Math.abs(fx)) *
    smoothstep(-0.72, -0.94, v) *
    0.85;

  const centralLum = centralHand * (0.48 + 0.52 * smoothstep(0.55, -0.38, v));
  const sideLum = Math.max(sideLeft, sideRight) * 0.58;
  const ptrBoost = 1 + smoothstep(0.45, 0.0, Math.hypot(u - mx, v - my)) * 0.2;

  return clamp01(Math.max(centralLum, sideLum, flame, fRays, topLine) * ptrBoost);
}

// 6. Project Card Procedural Technical Visuals
function sampleProjectScene(
  scene: 'kvMesh' | 'visionAttn' | 'astGraph' | 'edgeRag',
  u: number,
  v: number,
  t: number,
  mx: number,
  my: number
): number {
  const ptr = smoothstep(0.45, 0.0, Math.hypot(u - mx, v - my)) * 0.25;

  if (scene === 'kvMesh') {
    // Isometric paged KV tensor grid with RDMA data pulses
    const gx = Math.abs(((u * 5 + 10) % 1) - 0.5);
    const gy = Math.abs(((v * 4 + 10) % 1) - 0.5);
    const cell = smoothstep(0.46, 0.34, Math.max(gx, gy));
    const wave = 0.5 + 0.5 * Math.sin(u * 6 - t * 2.2 + Math.floor((v + 1) * 4));
    const mask = smoothstep(0.92, 0.35, Math.hypot(u * 0.85, v * 1.1));
    return clamp01(cell * (0.3 + 0.7 * wave) * mask + ptr);
  }

  if (scene === 'visionAttn') {
    // Concentric ViT attention patch entropy map
    const r = Math.hypot(u * 0.9, v);
    const rings = Math.pow(0.5 + 0.5 * Math.cos(r * 22 - t * 1.8), 3);
    const grid =
      Math.abs(((u * 10 + 10) % 1) - 0.5) < 0.42 &&
      Math.abs(((v * 7 + 10) % 1) - 0.5) < 0.42
        ? 1
        : 0.15;
    return clamp01(rings * grid * smoothstep(0.98, 0.2, r) + ptr);
  }

  if (scene === 'astGraph') {
    // Hierarchical AST nodes & verification beams
    const nodes: [number, number][] = [
      [0, -0.42],
      [-0.36, -0.08],
      [0.36, -0.08],
      [-0.54, 0.32],
      [-0.18, 0.32],
      [0.18, 0.32],
      [0.54, 0.32],
    ];
    let val = 0;
    const edges: [number, number][] = [
      [0, 1],
      [0, 2],
      [1, 3],
      [1, 4],
      [2, 5],
      [2, 6],
    ];
    for (const [a, b] of edges) {
      const seg = sdTaperedCapsule(
        u,
        v,
        nodes[a][0],
        nodes[a][1],
        nodes[b][0],
        nodes[b][1],
        0.012,
        0.012
      );
      const pulse = 0.55 + 0.45 * Math.sin(seg.t * 8 - t * 3 + a);
      val = Math.max(val, smoothstep(0.02, 0.0, seg.dist) * pulse * 0.85);
    }
    for (let i = 0; i < nodes.length; i++) {
      const d = Math.hypot(u - nodes[i][0], v - nodes[i][1]);
      val = Math.max(val, smoothstep(0.085, 0.02, d));
    }
    return clamp01(val + ptr);
  }

  // edgeRag: Rotating 3D binary Hamming lattice sphere
  const r = Math.hypot(u, v);
  if (r > 0.65) return clamp01(ptr * 0.3);
  const z = Math.sqrt(Math.max(0, 0.65 * 0.65 - r * r));
  const rx = u * Math.cos(t * 0.4) - z * Math.sin(t * 0.4);
  const rz = u * Math.sin(t * 0.4) + z * Math.cos(t * 0.4);
  const lat = Math.pow(Math.abs(Math.cos(v * 18)), 10);
  const lon = Math.pow(Math.abs(Math.cos(Math.atan2(rx, rz) * 8)), 10);
  const rim = smoothstep(0.25, 0.65, r) * 0.75;
  return clamp01(Math.max(lat * 0.7, lon * 0.7, rim) * (0.55 + 0.45 * (z / 0.65)) + ptr);
}

export function sampleSceneLuminance(
  scene: AsciiSceneId,
  u: number,
  v: number,
  t: number,
  mx: number,
  my: number
): number {
  switch (scene) {
    case 'creationHands':
      return sampleCreationHands(u, v, t, mx, my);
    case 'davidBust':
      return sampleDavidBust(u, v, t, mx, my);
    case 'peonyCV':
      return samplePeonyCV(u, v, t, mx, my);
    case 'soaringWing':
      return sampleSoaringWing(u, v, t, mx, my);
    case 'reachingHands':
      return sampleReachingHands(u, v, t, mx, my);
    case 'kvMesh':
    case 'visionAttn':
    case 'astGraph':
    case 'edgeRag':
      return sampleProjectScene(scene, u, v, t, mx, my);
  }
}

export function luminanceToGlyph(
  lum: number,
  col: number,
  row: number,
  mode: AsciiRenderMode,
  scene: AsciiSceneId
): string {
  if (lum <= 0.03) return ' ';
  if (mode === 'bayer') {
    const threshold = BAYER_8X8[row & 7][col & 7];
    if (lum <= threshold) return ' ';
    return lum > 0.72 ? '#' : lum > 0.4 ? '+' : '·';
  }
  if (mode === 'contour') {
    const idx = Math.min(
      RAMP_CONTOUR.length - 1,
      Math.floor(lum * (RAMP_CONTOUR.length - 1))
    );
    return RAMP_CONTOUR[idx];
  }
  const ramp = scene === 'soaringWing' ? RAMP_ECSTASY : RAMP_DENSITY;
  const idx = Math.min(ramp.length - 1, Math.floor(lum * (ramp.length - 1)));
  return ramp[idx];
}

export function bayerSampleActive(lum: number, col: number, row: number): boolean {
  if (lum <= 0.03) return false;
  return lum > BAYER_8X8[row & 7][col & 7];
}

// Export plain-text ASCII matrix (e.g. for Copy ASCII Frame & CLI inspection)
export function renderSceneToText(
  scene: AsciiSceneId,
  cols: number,
  rows: number,
  mode: AsciiRenderMode = 'density',
  timeSec = 0
): string {
  const lines: string[] = [];
  const aspectScale = 0.52; // monospace char height/width ratio
  for (let r = 0; r < rows; r++) {
    let rowStr = '';
    const v = ((r / (rows - 1)) * 2 - 1) * (rows * aspectScale > cols ? 1 : 0.75);
    for (let c = 0; c < cols; c++) {
      const u = (c / (cols - 1)) * 2 - 1;
      const lum = sampleSceneLuminance(scene, u, v, timeSec, 0, 0);
      rowStr += luminanceToGlyph(lum, c, r, mode, scene);
    }
    lines.push(rowStr);
  }
  return lines.join('\n');
}

// Hand-crafted archival paper specimen (Image 3 homage — classic contour-following ASCII)
export const ARCHIVAL_CONTOUR_SPECIMEN = [
  "                  _,,ad888888888bba,_                   ",
  "               ,ad88888I8888888888888ba,                ",
  "             ,88888888I88888888888888888a,              ",
  "           ,d888888888I8888888888888888888b,            ",
  "          d88888PP\"\"\"\"  \"\"YY8888888888888888b,          ",
  "        ,d88\"'  __,---------,.,.;ZZZY8888888888,        ",
  "       ,8IIl'\"                ;;l\"ZZZIII88888888,       ",
  "      ,I881;'                 ;lzzzzz888III888888,      ",
  "     ,II88Zl;.                ;llzzzzz88888I888888,     ",
  "     ,II888Zl;.              .;;;;;lllzzz88888I8888b    ",
  "     ,II8888Z;;              `;;;;;''llzz888888I8888,   ",
  "     II88888Z;'                    .;lzzz888888I888b    ",
  "     II88888Z; _,aaa,   .,aaaaa,__.l;llzz8888888I888    ",
  "     II88888IZZZZZZZZ, .zzzzzzzzzzzz;llzz8888888I888,   ",
  "     II88888IZZ<' (@@>Z| |ZZZ<' (@@>ZZZZ;;llzz88888I88I ",
  "     ,II88888;  `\"\"\"  ;| |ZZ; `\"\"\"    ;;llzz888888I888  ",
  "      II88888l         `;              .;llzz888888I888 ",
  "     ,II88888Z;       ;;;             .;;llzz888888I88I ",
  "     III88888Zl;  ..,  `;           ,;;lllzz8888888I888 ",
  "     II8888888Z;;...;(_  _)        ,;;;llzzzz888888I888 ",
  "     II8888888Zl;;;;; '--'Z;.     ,;;;llzzzz8888888I888b",
  "    ]I888888888Z;;;;'  \";llllll..;;;lllzzzz88888888I8888",
  "    II888888888Zl.;;\"Y88bd888P\";;,..;lllzzzzz888888I888I",
  "    II8888888888Zl;.; `\"PPP\";;;,..;lllzzzzzzz888888I8888",
  "    II88888888888Zl;.` ;;;l;;;;lllzzzzzzW8888888888I8888",
  "    `II88888888888Zl;.   ,;;lllzzzzzzzWMZ8888888888I8888",
  "     II8888888888888ZbaalllzzzzzzzzWWMMZZZ888888888I8888",
  "     `II8888888888888b\"WWzzzzzWWWMMZZZZZZI888888888I888b",
  "      `II88888888888888;ZZMMMMMMZZZZZZZllI888888888I8888",
  "       `II8888888888888 `;lzzzzzzzzllllll8888888888I8888",
  "        II88888888888888, `;lllzzzzllll;;.Y88888888I888b",
  "        ,II88888888888888b .;llllllll;;.;..88888888I8888",
  "        II88888888888888PZI;.  .`;.;;.;.. ...888888I8888",
  "        II8888888888888PZ;;';.  ;. .; . .  Y8888888I888b",
  "       ,II8888888888PZ;;'                  `8888888I8888",
  "       II888888888'                         8888888I8888",
  "      ,II888888888                          ,888888I8888",
  "     ,d88888888888                          d888888I8888",
  "   ,ad88888888888I                          8888888I8888",
  "  ,d8888888888888'                          8888888IZZZZ",
  " ,d88888888888P'8P'                         Y888ZZZZZZZZ",
  ",888888888888,  \"                           ,ZZZZZZZZZZZ",
  "88888888888888a,_d\"                        ,ZZZZZZZZZZZZ",
  "88888888888888888bbbaaa,,,____        ,ZZZZZZZZZZZZZZZZ8",
].join('\n');
