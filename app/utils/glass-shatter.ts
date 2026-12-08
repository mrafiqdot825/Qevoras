export type TransitionMode = "shatter" | "fade" | "none";

export interface Point2D {
  x: number;
  y: number;
}

export interface GlassShard {
  /** Polygon vertices in viewport CSS pixels */
  vertices: Point2D[];
  /** Polygon centroid in viewport CSS pixels */
  centroid: Point2D;
  /** Normalized distance from impact point (0 = at impact, 1 = far edge) */
  distanceRatio: number;
  /** Outward radial velocity (px/s) */
  vx: number;
  vy: number;
  /** Gravity acceleration (px/s^2) */
  gravity: number;
  /** Angular rotation velocity (rad/s) */
  vRot: number;
  /** 2.5D tilt axis angle & speed for perspective foreshortening */
  tiltSpeed: number;
  tiltPhase: number;
  /** Stagger delay before this shard breaks free (ms) */
  delayMs: number;
  /** Slight per-shard glass tint variation */
  tintAlpha: number;
  /** Specular angle offset so shards glint at different moments */
  glintOffset: number;
}

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

/**
 * Determines the appropriate transition mode based on user accessibility
 * preferences and device hardware capabilities.
 */
export function getTransitionMode(): TransitionMode {
  if (typeof window === "undefined") return "none";

  // 1. Respect prefers-reduced-motion strictly
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    return "none";
  }

  // 2. Fallback to lightweight fade on constrained / slow devices
  const nav = navigator as NavigatorWithHints;
  const lowCores =
    typeof nav.hardwareConcurrency === "number" &&
    nav.hardwareConcurrency > 0 &&
    nav.hardwareConcurrency <= 2;
  const lowMemory =
    typeof nav.deviceMemory === "number" &&
    nav.deviceMemory > 0 &&
    nav.deviceMemory <= 2;
  const saveData = Boolean(nav.connection?.saveData);

  if (lowCores || lowMemory || saveData) {
    return "fade";
  }

  return "shatter";
}

/**
 * Clips a convex polygon against a half-plane defined by:
 *   dot(p - planePoint, planeNormal) <= 0
 * (Sutherland-Hodgman single-plane clip)
 */
function clipPolygonByHalfPlane(
  polygon: Point2D[],
  planePoint: Point2D,
  planeNormal: Point2D
): Point2D[] {
  if (polygon.length === 0) return [];
  const output: Point2D[] = [];

  const signedDist = (p: Point2D) =>
    (p.x - planePoint.x) * planeNormal.x + (p.y - planePoint.y) * planeNormal.y;

  for (let i = 0; i < polygon.length; i++) {
    const curr = polygon[i];
    const prev = polygon[(i + polygon.length - 1) % polygon.length];
    const currDist = signedDist(curr);
    const prevDist = signedDist(prev);
    const currInside = currDist <= 0;
    const prevInside = prevDist <= 0;

    if (currInside !== prevInside) {
      const t = prevDist / (prevDist - currDist);
      output.push({
        x: prev.x + t * (curr.x - prev.x),
        y: prev.y + t * (curr.y - prev.y),
      });
    }
    if (currInside) {
      output.push(curr);
    }
  }

  return output;
}

function computeCentroid(vertices: Point2D[]): Point2D {
  let sx = 0;
  let sy = 0;
  for (const v of vertices) {
    sx += v.x;
    sy += v.y;
  }
  return {
    x: sx / Math.max(1, vertices.length),
    y: sy / Math.max(1, vertices.length),
  };
}

/**
 * Builds a seamless Voronoi fracture mesh covering the entire viewport [0, width] x [0, height],
 * concentrated radially around the impact origin (originX, originY) so cracks radiate naturally
 * from the clicked link or button.
 */
export function generateGlassShards(
  width: number,
  height: number,
  originX: number,
  originY: number
): GlassShard[] {
  const ox = Math.max(0, Math.min(width, originX));
  const oy = Math.max(0, Math.min(height, originY));
  const maxDim = Math.hypot(width, height);

  // Use fewer shards on narrow mobile viewports for crisp performance
  const isCompact = width < 640;
  const innerCount = isCompact ? 5 : 6;
  const midCount = isCompact ? 7 : 9;
  const outerCount = isCompact ? 6 : 8;

  const seeds: Point2D[] = [];
  const baseAngle = Math.random() * Math.PI * 2;

  // Impact center seed
  seeds.push({
    x: ox + (Math.random() - 0.5) * 14,
    y: oy + (Math.random() - 0.5) * 14,
  });

  // Ring 1: tight inner fracture shards around the impact point
  const r1 = maxDim * 0.13;
  for (let i = 0; i < innerCount; i++) {
    const angle =
      baseAngle +
      (i / innerCount) * Math.PI * 2 +
      (Math.random() - 0.5) * 0.35;
    const radius = r1 * (0.72 + Math.random() * 0.55);
    seeds.push({
      x: ox + Math.cos(angle) * radius,
      y: oy + Math.sin(angle) * radius,
    });
  }

  // Ring 2: mid-field jagged glass panes
  const r2 = maxDim * 0.34;
  for (let i = 0; i < midCount; i++) {
    const angle =
      baseAngle +
      0.32 +
      (i / midCount) * Math.PI * 2 +
      (Math.random() - 0.5) * 0.38;
    const radius = r2 * (0.78 + Math.random() * 0.45);
    seeds.push({
      x: ox + Math.cos(angle) * radius,
      y: oy + Math.sin(angle) * radius,
    });
  }

  // Ring 3: outer perimeter panes reaching viewport corners
  const r3 = maxDim * 0.66;
  for (let i = 0; i < outerCount; i++) {
    const angle =
      baseAngle +
      0.15 +
      (i / outerCount) * Math.PI * 2 +
      (Math.random() - 0.5) * 0.32;
    const radius = r3 * (0.82 + Math.random() * 0.36);
    seeds.push({
      x: ox + Math.cos(angle) * radius,
      y: oy + Math.sin(angle) * radius,
    });
  }

  // Viewport bounding rectangle
  const viewportPoly: Point2D[] = [
    { x: -2, y: -2 },
    { x: width + 2, y: -2 },
    { x: width + 2, y: height + 2 },
    { x: -2, y: height + 2 },
  ];

  const shards: GlassShard[] = [];

  for (let i = 0; i < seeds.length; i++) {
    const site = seeds[i];
    let cell = viewportPoly;

    // Clip viewport polygon against perpendicular bisectors of all other seeds
    for (let j = 0; j < seeds.length; j++) {
      if (i === j) continue;
      const other = seeds[j];
      const mid: Point2D = {
        x: (site.x + other.x) * 0.5,
        y: (site.y + other.y) * 0.5,
      };
      const normal: Point2D = {
        x: other.x - site.x,
        y: other.y - site.y,
      };
      cell = clipPolygonByHalfPlane(cell, mid, normal);
      if (cell.length < 3) break;
    }

    if (cell.length < 3) continue;

    const centroid = computeCentroid(cell);
    const dx = centroid.x - ox;
    const dy = centroid.y - oy;
    const dist = Math.hypot(dx, dy);
    const distanceRatio = Math.min(1, dist / (maxDim * 0.75));

    const dirX = dist > 1 ? dx / dist : Math.cos(Math.random() * Math.PI * 2);
    const dirY = dist > 1 ? dy / dist : Math.sin(Math.random() * Math.PI * 2);

    // Inner shards burst out faster; outer shards peel back gracefully
    const speed = (1 - distanceRatio * 0.45) * (340 + Math.random() * 240);
    const tangential = (Math.random() - 0.5) * 90;

    shards.push({
      vertices: cell,
      centroid,
      distanceRatio,
      vx: dirX * speed - dirY * tangential,
      vy: dirY * speed + dirX * tangential - (60 + Math.random() * 60),
      gravity: 680 + Math.random() * 420,
      vRot: (Math.random() - 0.5) * (2.2 + (1 - distanceRatio) * 1.8),
      tiltSpeed: 1.8 + Math.random() * 2.2,
      tiltPhase: Math.random() * Math.PI * 2,
      delayMs: distanceRatio * 55,
      tintAlpha: 0.78 + Math.random() * 0.14,
      glintOffset: Math.random() * Math.PI * 2,
    });
  }

  // Sort outer-to-inner so inner impact shards render crisply on top as they separate
  shards.sort((a, b) => b.distanceRatio - a.distanceRatio);

  return shards;
}

/**
 * Renders one animation frame of the Qevoras editorial glass-shatter transition
 * onto a 2D canvas.
 *
 * Timeline (~560ms total):
 *  - 0..95ms:   Hairline cracks propagate outward from impact + luminous flash
 *  - 95..430ms: Shards separate in 2.5D with specular glints, revealing the next page
 *  - 430..560ms: Remaining shards dissolve cleanly to transparent
 */
export function renderGlassShatterFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  originX: number,
  originY: number,
  shards: GlassShard[],
  elapsedMs: number,
  totalDurationMs = 560
): void {
  ctx.clearRect(0, 0, width, height);

  const crackEndMs = 95;
  const fadeStartMs = totalDurationMs * 0.68;

  for (let i = 0; i < shards.length; i++) {
    const shard = shards[i];
    const moveElapsedMs = Math.max(0, elapsedMs - crackEndMs - shard.delayMs);
    const tSec = moveElapsedMs / 1000;

    // Ease-out alpha dissolution near end of transition
    let shardOpacity = 1;
    if (elapsedMs > fadeStartMs) {
      const fadeProgress = Math.min(
        1,
        (elapsedMs - fadeStartMs) / (totalDurationMs - fadeStartMs)
      );
      shardOpacity = 1 - fadeProgress * fadeProgress;
    }
    if (shardOpacity <= 0.01) continue;

    // Kinematic position + subtle gravity
    const tx = shard.vx * tSec;
    const ty = shard.vy * tSec + 0.5 * shard.gravity * tSec * tSec;
    const rot = shard.vRot * tSec;

    // 2.5D perspective tilt & subtle shrink as glass tumbles away
    const tilt = Math.cos(tSec * shard.tiltSpeed + shard.tiltPhase * 0.12);
    const scaleY = 0.72 + 0.28 * Math.abs(tilt);
    const scaleX = Math.max(0.76, 1 - tSec * 0.22);

    ctx.save();
    ctx.globalAlpha = shardOpacity;
    ctx.translate(shard.centroid.x + tx, shard.centroid.y + ty);
    ctx.rotate(rot);
    ctx.scale(scaleX, scaleY);

    // Subtle elevation shadow once shards separate, creating depth over the page below
    if (moveElapsedMs > 0) {
      ctx.shadowColor = "rgba(74, 15, 58, 0.16)";
      ctx.shadowBlur = Math.min(18, 4 + tSec * 36);
      ctx.shadowOffsetX = tx * 0.04;
      ctx.shadowOffsetY = 4 + tSec * 14;
    }

    // Build shard polygon path in local coordinates around centroid
    ctx.beginPath();
    const first = shard.vertices[0];
    ctx.moveTo(first.x - shard.centroid.x, first.y - shard.centroid.y);
    for (let v = 1; v < shard.vertices.length; v++) {
      const pt = shard.vertices[v];
      ctx.lineTo(pt.x - shard.centroid.x, pt.y - shard.centroid.y);
    }
    ctx.closePath();

    // Warm frosted editorial glass fill matching Qevoras palette (#FBEDE6 / #FDF6F2 / #F7EBF3)
    const glint =
      0.5 + 0.5 * Math.sin(tSec * 7.5 + shard.glintOffset + shard.distanceRatio * 3);
    const grad = ctx.createLinearGradient(-120, -120, 140, 140);
    grad.addColorStop(0, `rgba(255, 252, 249, ${Math.min(0.95, shard.tintAlpha + glint * 0.12)})`);
    grad.addColorStop(0.52, `rgba(251, 237, 230, ${shard.tintAlpha * 0.9})`);
    grad.addColorStop(1, `rgba(247, 235, 243, ${shard.tintAlpha * 0.85})`);
    ctx.fillStyle = grad;
    ctx.fill();

    // Reset shadow for crisp refractive glass bevel strokes
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // Hairline crack propagation intensity
    const crackProgress = Math.min(1, elapsedMs / crackEndMs);
    const edgeReveal = Math.max(
      0,
      Math.min(1, (crackProgress - shard.distanceRatio * 0.55) / 0.45)
    );

    if (edgeReveal > 0.01) {
      // Inner luminous white specular bevel
      ctx.strokeStyle = `rgba(255, 255, 255, ${(0.72 + glint * 0.25) * edgeReveal})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Subtle plum-tinted refractive glass edge
      ctx.strokeStyle = `rgba(74, 15, 58, ${(0.22 + (1 - shard.distanceRatio) * 0.18) * edgeReveal})`;
      ctx.lineWidth = 0.85;
      ctx.stroke();
    }

    ctx.restore();
  }

  // Brief radial impact flash at (originX, originY) during the first 130ms
  if (elapsedMs < 130) {
    const flashProgress = elapsedMs / 130;
    const flashAlpha = (1 - flashProgress) * 0.55;
    const flashRadius = 18 + flashProgress * 150;
    const radial = ctx.createRadialGradient(
      originX,
      originY,
      0,
      originX,
      originY,
      flashRadius
    );
    radial.addColorStop(0, `rgba(255, 255, 255, ${flashAlpha})`);
    radial.addColorStop(0.45, `rgba(247, 185, 165, ${flashAlpha * 0.45})`);
    radial.addColorStop(1, "rgba(74, 15, 58, 0)");

    ctx.save();
    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.arc(originX, originY, flashRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
