type FrostCorner = "top-right" | "bottom-right" | "bottom-left";

export interface FrostTextureSet {
  a: string;
  b: string;
  c: string;
  d: string;
}

interface FrostPreset {
  width: number;
  height: number;
  seed: number;
  corner: FrostCorner;
  mistAlpha: number;
  mistSpreadX: number;
  mistSpreadY: number;
  dustCount: number;
  rimCrustCount: number;
  veinCount: number;
  veinAlphaMin: number;
  veinAlphaMax: number;
  veinReach: number;
  edgeSpreadScale: number;
}

const FROST_CSS_VARS = {
  a: "--winter-frost-a",
  b: "--winter-frost-b",
  c: "--winter-frost-c",
  d: "--winter-frost-d",
} as const;

let cachedTextures: FrostTextureSet | null = null;

/** Deterministic Mulberry32 PRNG so frost crystals never shift across reloads. */
function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getCornerBasis(
  corner: FrostCorner,
  width: number,
  height: number
): { ox: number; oy: number; sx: number; sy: number } {
  switch (corner) {
    case "top-right":
      return { ox: width, oy: 0, sx: -1, sy: 1 };
    case "bottom-right":
      return { ox: width, oy: height, sx: -1, sy: -1 };
    case "bottom-left":
      return { ox: 0, oy: height, sx: 1, sy: -1 };
  }
}

function drawEllipticalMist(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  peakAlpha: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, ry / rx);
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  grad.addColorStop(0, `rgba(224, 242, 254, ${peakAlpha.toFixed(3)})`);
  grad.addColorStop(0.28, `rgba(186, 230, 253, ${(peakAlpha * 0.44).toFixed(3)})`);
  grad.addColorStop(0.56, `rgba(186, 230, 253, ${(peakAlpha * 0.1).toFixed(3)})`);
  grad.addColorStop(1, "rgba(186, 230, 253, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function growDendriticVein(
  ctx: CanvasRenderingContext2D,
  rng: () => number,
  startX: number,
  startY: number,
  angle: number,
  length: number,
  startWidth: number,
  endWidth: number,
  startAlpha: number,
  endAlpha: number,
  depth: number,
  width: number,
  height: number,
  ox: number,
  oy: number
) {
  const steps = Math.max(4, Math.round(length / (depth === 0 ? 7.5 : 5.5)));
  const stepLen = length / steps;

  let x = startX;
  let y = startY;
  let dir = angle;
  let curDrift = (rng() - 0.5) * 0.12;

  for (let i = 0; i < steps; i++) {
    const t = i / steps;
    const nx = x + Math.cos(dir) * stepLen;
    const ny = y + Math.sin(dir) * stepLen;

    // Fade smoothly if approaching opposite bounds so veins never hit a hard edge
    const normDist = Math.max(
      Math.abs(nx - ox) / (width * 0.92),
      Math.abs(ny - oy) / (height * 0.92)
    );
    const boundFade = Math.max(0, 1 - Math.pow(Math.min(1, normDist), 3));
    if (boundFade <= 0.02) break;

    const alpha = (startAlpha * (1 - t) + endAlpha * t) * boundFade;
    const lineW = startWidth * (1 - t) + endWidth * t;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(nx, ny);
    ctx.lineWidth = lineW;
    ctx.strokeStyle = `rgba(224, 242, 254, ${alpha.toFixed(3)})`;
    ctx.stroke();

    // Grow acute crystalline side-branches (25-48 degrees)
    if (depth < 2 && i >= 1 && i < steps - 1) {
      const branchChance = depth === 0 ? 0.58 : 0.28;
      if (rng() < branchChance) {
        const branchSign = rng() < 0.5 ? 1 : -1;
        const acuteRad = ((25 + rng() * 23) * Math.PI) / 180;
        const subLen = length * (0.28 + rng() * 0.24) * (1 - t * 0.58);

        if (subLen >= 6) {
          growDendriticVein(
            ctx,
            rng,
            nx,
            ny,
            dir + branchSign * acuteRad,
            subLen,
            Math.max(0.24, lineW * 0.72),
            0.16,
            alpha * 0.88,
            0.025,
            depth + 1,
            width,
            height,
            ox,
            oy
          );
        }

        // Occasional opposing crystalline spur for organic fern symmetry
        if (depth === 0 && rng() < 0.36 && subLen * 0.75 >= 6) {
          const oppRad = ((27 + rng() * 20) * Math.PI) / 180;
          growDendriticVein(
            ctx,
            rng,
            nx,
            ny,
            dir - branchSign * oppRad,
            subLen * (0.62 + rng() * 0.2),
            Math.max(0.22, lineW * 0.65),
            0.15,
            alpha * 0.78,
            0.02,
            depth + 1,
            width,
            height,
            ox,
            oy
          );
        }
      }
    }

    curDrift = curDrift * 0.65 + (rng() - 0.5) * 0.16;
    dir += curDrift;
    x = nx;
    y = ny;
  }
}

function renderCornerFrostTexture(preset: FrostPreset): string {
  const canvas = document.createElement("canvas");
  canvas.width = preset.width;
  canvas.height = preset.height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return "none";

  const { width, height, corner } = preset;
  const { ox, oy, sx, sy } = getCornerBasis(corner, width, height);
  const rng = createRng(preset.seed);

  // Layer 1: Soft Rim Mist (base haze anchored tightly to corner + adjacent edges)
  drawEllipticalMist(
    ctx,
    ox,
    oy,
    width * preset.mistSpreadX,
    height * preset.mistSpreadY,
    preset.mistAlpha
  );
  drawEllipticalMist(
    ctx,
    ox + sx * (width * 0.24 * preset.edgeSpreadScale),
    oy + sy * 2,
    width * 0.44 * preset.edgeSpreadScale,
    height * 0.24,
    preset.mistAlpha * 0.68
  );
  drawEllipticalMist(
    ctx,
    ox + sx * 2,
    oy + sy * (height * 0.24 * preset.edgeSpreadScale),
    width * 0.24,
    height * 0.44 * preset.edgeSpreadScale,
    preset.mistAlpha * 0.62
  );

  // Layer 2: Dense Micro-Crystal Ice Dust (power-law edge & corner falloff)
  const cornerDustCount = Math.round(preset.dustCount * 0.55);
  const rimDustCount = preset.dustCount - cornerDustCount;

  for (let i = 0; i < cornerDustCount; i++) {
    const theta = rng() * (Math.PI / 2);
    const radialNorm = Math.pow(rng(), 1.65);
    const dx = Math.cos(theta) * radialNorm * width * 0.88;
    const dy = Math.sin(theta) * radialNorm * height * 0.88;

    const falloff = Math.pow(Math.max(0, 1 - radialNorm), 2.4);
    if (falloff < 0.02) continue;

    const radius = 0.35 + Math.pow(rng(), 2.1) * 1.05;
    const alpha = Math.min(0.85, (0.14 + rng() * 0.56) * falloff + 0.03);
    const isPureWhite = rng() < 0.42;

    ctx.beginPath();
    ctx.arc(ox + sx * dx, oy + sy * dy, radius, 0, Math.PI * 2);
    ctx.fillStyle = isPureWhite
      ? `rgba(255, 255, 255, ${alpha.toFixed(3)})`
      : `rgba(186, 230, 253, ${alpha.toFixed(3)})`;
    ctx.fill();
  }

  for (let i = 0; i < rimDustCount; i++) {
    const onHorizontalEdge = rng() < 0.54;
    const alongNorm = Math.pow(rng(), 1.35);
    const edgeOffset = Math.pow(rng(), 2.5) * 34 * preset.edgeSpreadScale;

    const dx = onHorizontalEdge
      ? alongNorm * width * 0.86 * preset.edgeSpreadScale
      : edgeOffset;
    const dy = onHorizontalEdge
      ? edgeOffset
      : alongNorm * height * 0.86 * preset.edgeSpreadScale;

    if (dx >= width * 0.92 || dy >= height * 0.92) continue;

    const edgeFalloff =
      Math.pow(Math.max(0, 1 - alongNorm), 2.1) *
      Math.pow(Math.max(0, 1 - edgeOffset / (36 * preset.edgeSpreadScale)), 1.7);
    if (edgeFalloff < 0.02) continue;

    const radius = 0.35 + Math.pow(rng(), 2.0) * 0.95;
    const alpha = Math.min(0.82, (0.18 + rng() * 0.52) * edgeFalloff);
    const isIceTint = rng() < 0.55;

    ctx.beginPath();
    ctx.arc(ox + sx * dx, oy + sy * dy, radius, 0, Math.PI * 2);
    ctx.fillStyle = isIceTint
      ? `rgba(224, 242, 254, ${alpha.toFixed(3)})`
      : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
    ctx.fill();
  }

  // Layer 3: Ultra-Fine Branching Dendritic Frost Veins
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (let i = 0; i < preset.veinCount; i++) {
    const mode = i % 3;
    let dxStart = 0;
    let dyStart = 0;
    let localTheta = 0;

    if (mode === 0) {
      // Corner apex fan
      dxStart = rng() * 6;
      dyStart = rng() * 6;
      localTheta = 0.16 + rng() * (Math.PI / 2 - 0.32);
    } else if (mode === 1) {
      // Creeping inward from horizontal edge
      dxStart = 8 + Math.pow(rng(), 1.2) * (width * 0.42 * preset.edgeSpreadScale);
      dyStart = rng() * 3;
      localTheta = 0.45 + rng() * 0.72;
    } else {
      // Creeping inward from vertical edge
      dxStart = rng() * 3;
      dyStart = 8 + Math.pow(rng(), 1.2) * (height * 0.42 * preset.edgeSpreadScale);
      localTheta = Math.PI / 2 - (0.45 + rng() * 0.72);
    }

    const dirX = sx * Math.cos(localTheta);
    const dirY = sy * Math.sin(localTheta);
    const worldAngle = Math.atan2(dirY, dirX);

    const baseReach = Math.min(width, height) * preset.veinReach;
    const length = baseReach * (0.46 + rng() * 0.54);
    const rimAlpha =
      preset.veinAlphaMin + rng() * (preset.veinAlphaMax - preset.veinAlphaMin);
    const rimWidth = 0.56 + rng() * 0.19;

    growDendriticVein(
      ctx,
      rng,
      ox + sx * dxStart,
      oy + sy * dyStart,
      worldAngle,
      length,
      rimWidth,
      0.2,
      rimAlpha,
      0.03 + rng() * 0.04,
      0,
      width,
      height,
      ox,
      oy
    );
  }

  // Layer 4: Bright Frosted Border Catch (concentrated frost crust in outer 0-14px)
  for (let i = 0; i < preset.rimCrustCount; i++) {
    const alongHorizontal = rng() < 0.52;
    const span = Math.pow(rng(), 1.65) * 0.78 * preset.edgeSpreadScale;
    const depth = Math.pow(rng(), 2.4) * 14;

    const dx = alongHorizontal ? span * width : depth;
    const dy = alongHorizontal ? depth : span * height;

    if (dx >= width * 0.9 || dy >= height * 0.9) continue;

    const rimWeight =
      Math.pow(Math.max(0, 1 - span / (0.82 * preset.edgeSpreadScale)), 1.5) *
      Math.pow(Math.max(0, 1 - depth / 14), 1.4);

    const radius = 0.35 + rng() * 0.85;
    const alpha = Math.min(0.9, (0.28 + rng() * 0.52) * rimWeight);

    ctx.beginPath();
    ctx.arc(ox + sx * dx, oy + sy * dy, radius, 0, Math.PI * 2);
    ctx.fillStyle =
      rng() < 0.65
        ? `rgba(240, 249, 255, ${alpha.toFixed(3)})`
        : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
    ctx.fill();
  }

  return `url("${canvas.toDataURL("image/png")}")`;
}

export function generateFrostTextures(): FrostTextureSet | null {
  if (typeof document === "undefined") {
    return null;
  }

  if (cachedTextures) {
    return cachedTextures;
  }

  const textures: FrostTextureSet = {
    a: renderCornerFrostTexture({
      width: 280,
      height: 240,
      seed: 0xa17f9c31,
      corner: "top-right",
      mistAlpha: 0.16,
      mistSpreadX: 0.56,
      mistSpreadY: 0.56,
      dustCount: 640,
      rimCrustCount: 210,
      veinCount: 12,
      veinAlphaMin: 0.3,
      veinAlphaMax: 0.42,
      veinReach: 0.66,
      edgeSpreadScale: 1.0,
    }),
    b: renderCornerFrostTexture({
      width: 300,
      height: 240,
      seed: 0xb42e819d,
      corner: "bottom-right",
      mistAlpha: 0.16,
      mistSpreadX: 0.6,
      mistSpreadY: 0.56,
      dustCount: 680,
      rimCrustCount: 220,
      veinCount: 14,
      veinAlphaMin: 0.28,
      veinAlphaMax: 0.4,
      veinReach: 0.68,
      edgeSpreadScale: 1.12,
    }),
    c: renderCornerFrostTexture({
      width: 240,
      height: 200,
      seed: 0xc7913a55,
      corner: "bottom-left",
      mistAlpha: 0.13,
      mistSpreadX: 0.5,
      mistSpreadY: 0.5,
      dustCount: 460,
      rimCrustCount: 150,
      veinCount: 8,
      veinAlphaMin: 0.24,
      veinAlphaMax: 0.35,
      veinReach: 0.54,
      edgeSpreadScale: 0.9,
    }),
    d: renderCornerFrostTexture({
      width: 220,
      height: 190,
      seed: 0xd583f217,
      corner: "top-right",
      mistAlpha: 0.13,
      mistSpreadX: 0.48,
      mistSpreadY: 0.48,
      dustCount: 450,
      rimCrustCount: 140,
      veinCount: 9,
      veinAlphaMin: 0.25,
      veinAlphaMax: 0.36,
      veinReach: 0.52,
      edgeSpreadScale: 0.88,
    }),
  };

  cachedTextures = textures;
  return cachedTextures;
}

export function applyFrostTextures(root: HTMLElement): void {
  const textures = generateFrostTextures();
  if (!textures) return;

  root.style.setProperty(FROST_CSS_VARS.a, textures.a);
  root.style.setProperty(FROST_CSS_VARS.b, textures.b);
  root.style.setProperty(FROST_CSS_VARS.c, textures.c);
  root.style.setProperty(FROST_CSS_VARS.d, textures.d);
}

export function clearFrostTextures(root: HTMLElement): void {
  root.style.removeProperty(FROST_CSS_VARS.a);
  root.style.removeProperty(FROST_CSS_VARS.b);
  root.style.removeProperty(FROST_CSS_VARS.c);
  root.style.removeProperty(FROST_CSS_VARS.d);
}
