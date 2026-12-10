"use client";

import { useEffect, useRef } from "react";
import { STAR_STATIONS, type ThemePreset } from "@/config/verse";

interface GalaxyCanvasProps {
  theme: ThemePreset;
  targetStarRef: React.MutableRefObject<number>;
  pointerTargetRef: React.MutableRefObject<{ x: number; y: number }>;
  portalRefs: React.MutableRefObject<(HTMLElement | null)[]>;
  ambientGlowRef: React.RefObject<HTMLDivElement | null>;
  nebulaLayerRef: React.RefObject<HTMLDivElement | null>;
  cosmicLayerRef: React.RefObject<HTMLDivElement | null>;
  reducedMotion: boolean;
}

interface FarStar {
  x: number;
  y: number;
  r: number;
  phase: number;
  tint: string;
}

interface ZStar {
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
  isSparkle: boolean;
  hasBloom: boolean;
  tint: string;
}

interface GlassShard {
  x: number;
  y: number;
  z: number;
  r: number;
  rot: number;
  rotSpeed: number;
}

const Z_SPAN = 9800;
const Z_STEP = 1400;

// Astronomical spectral star tints (O/B blue-white, A/F pure white, G/K warm gold)
const SPECTRAL_TINTS = [
  "214, 232, 255", // Ice blue-white
  "245, 248, 255", // Pure starlight
  "186, 214, 255", // Sapphire tint
  "255, 236, 206", // Warm stellar gold
];

const FAR_STARS: FarStar[] = Array.from({ length: 200 }, (_, i) => ({
  x: ((i * 89 + 13) % 1000) / 1000,
  y: ((i * 211 + 37) % 1000) / 1000,
  r: 0.55 + (i % 4) * 0.35,
  phase: i * 0.4,
  tint: SPECTRAL_TINTS[i % SPECTRAL_TINTS.length],
}));

const Z_STARS: ZStar[] = Array.from({ length: 340 }, (_, i) => ({
  x: (((i * 73 + 19) % 1000) / 1000 - 0.5) * 2.8,
  y: (((i * 197 + 43) % 1000) / 1000 - 0.5) * 2.8,
  z: (i * 29) % Z_SPAN,
  size: 0.65 + (i % 5) * 0.38,
  phase: i * 0.55,
  isSparkle: i % 17 === 0,
  hasBloom: i % 11 === 0,
  tint: SPECTRAL_TINTS[i % SPECTRAL_TINTS.length],
}));

const GLASS_SHARDS: GlassShard[] = Array.from({ length: 24 }, (_, i) => ({
  x: (((i * 137) % 100) / 100 - 0.5) * 2.1,
  y: (((i * 293) % 100) / 100 - 0.5) * 1.8,
  z: (i * 408) % Z_SPAN,
  r: 11 + (i % 5) * 6,
  rot: i * 0.6,
  rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.18 + (i % 4) * 0.1),
}));

function drawSparkleStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  color: string,
  alpha = 1
) {
  const k = outerR * 0.11;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  ctx.bezierCurveTo(cx + k * 0.25, cy - k, cx + k, cy - k * 0.25, cx + outerR, cy);
  ctx.bezierCurveTo(cx + k, cy + k * 0.25, cx + k * 0.25, cy + k, cx, cy + outerR);
  ctx.bezierCurveTo(cx - k * 0.25, cy + k, cx - k, cy + k * 0.25, cx - outerR, cy);
  ctx.bezierCurveTo(cx - k, cy - k * 0.25, cx - k * 0.25, cy - k, cx, cy - outerR);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function project3D(
  wx: number,
  wy: number,
  wz: number,
  w: number,
  h: number,
  camX: number,
  camY: number,
  camZ: number
) {
  const dz = wz - camZ;
  if (dz < -520) return null;
  const fov = 620;
  const zSafe = Math.max(60, dz + 620);
  const scale = fov / zSafe;
  return {
    sx: w * 0.5 + (wx - camX) * scale,
    sy: h * 0.52 + (wy - camY) * scale,
    scale,
    dz,
  };
}

export function GalaxyCanvas({
  theme,
  targetStarRef,
  pointerTargetRef,
  portalRefs,
  ambientGlowRef,
  nebulaLayerRef,
  cosmicLayerRef,
  reducedMotion,
}: GalaxyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<ThemePreset>(theme);
  const reducedRef = useRef<boolean>(reducedMotion);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let currentStarFloat = targetStarRef.current;
    let pointerX = 0;
    let pointerY = 0;
    let rafId = 0;
    let isHidden = document.visibilityState === "hidden";

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderFrame = (ts: number) => {
      const activeTheme = themeRef.current;
      const isReduced = reducedRef.current;
      const t = isReduced ? 0 : ts * 0.001;
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      const isMobile = w < 768;

      if (isReduced) {
        currentStarFloat = Math.round(targetStarRef.current);
        pointerX = 0;
        pointerY = 0;
      } else {
        pointerX += (pointerTargetRef.current.x - pointerX) * 0.08;
        pointerY += (pointerTargetRef.current.y - pointerY) * 0.08;
      }

      const prevFloat = currentStarFloat;
      if (!isReduced) {
        currentStarFloat += (targetStarRef.current - currentStarFloat) * 0.11;
      }
      const velocity = currentStarFloat - prevFloat;
      const warpFactor = isReduced ? 0 : Math.min(1, Math.abs(velocity) * 18);
      const camZ = currentStarFloat * Z_STEP;

      // Dual-plane cosmic + nebula artwork parallax
      const progressNorm = currentStarFloat / (STAR_STATIONS.length - 1);
      if (nebulaLayerRef.current) {
        const nebScale = 1.07 + progressNorm * 0.06;
        nebulaLayerRef.current.style.transform = `translate3d(${(-pointerX * 10).toFixed(1)}px, ${(-pointerY * 8 - currentStarFloat * 3).toFixed(1)}px, 0) scale(${nebScale.toFixed(3)})`;
      }
      if (cosmicLayerRef.current) {
        const cosScale = 1.09 + progressNorm * 0.09;
        cosmicLayerRef.current.style.transform = `translate3d(${(-pointerX * 18).toFixed(1)}px, ${(-pointerY * 13 - currentStarFloat * 6).toFixed(1)}px, 0) scale(${cosScale.toFixed(3)})`;
      }

      if (ambientGlowRef.current) {
        ambientGlowRef.current.style.transform = `translate3d(${(-pointerX * 20).toFixed(1)}px, ${(-pointerY * 15 - currentStarFloat * 6).toFixed(1)}px, 0)`;
      }

      const i0 = Math.max(0, Math.min(STAR_STATIONS.length - 1, Math.floor(currentStarFloat)));
      const i1 = Math.max(0, Math.min(STAR_STATIONS.length - 1, i0 + 1));
      const frac = currentStarFloat - i0;
      const camX =
        (STAR_STATIONS[i0].wx * (1 - frac) + STAR_STATIONS[i1].wx * frac) * w * 0.72 +
        pointerX * 36;
      const camY =
        (STAR_STATIONS[i0].wy * (1 - frac) + STAR_STATIONS[i1].wy * frac) * h * 0.65 +
        pointerY * 24;

      ctx.clearRect(0, 0, w, h);

      // Parallax Plane A: Far spectral stars
      for (const fs of FAR_STARS) {
        const px = (((fs.x * w - pointerX * 14 - currentStarFloat * 18) % w) + w) % w;
        const py = (((fs.y * h - pointerY * 10 - currentStarFloat * 10) % h) + h) % h;
        const a = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.4 + fs.phase));
        ctx.fillStyle = `rgba(${fs.tint}, ${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, fs.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Parallax Plane B: Z-Space traveling stars with Gaussian halos + radial warp streaks
      for (const s of Z_STARS) {
        let relZ = (s.z - camZ - t * 30) % Z_SPAN;
        if (relZ < 0) relZ += Z_SPAN;
        const wx = s.x * w * 0.95;
        const wy = s.y * h * 0.95;
        const proj = project3D(wx, wy, camZ + relZ, w, h, camX * 0.48, camY * 0.48, camZ);
        if (!proj) continue;

        const twinkle = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2.1 + s.phase));
        const depthFade = Math.min(1, Math.max(0.08, 1 - relZ / Z_SPAN));
        const alpha = twinkle * depthFade;
        const radius = Math.max(0.6, s.size * proj.scale * 1.25);

        if (warpFactor > 0.04) {
          const tailProj = project3D(
            wx,
            wy,
            camZ + relZ + 210 * warpFactor * (velocity >= 0 ? 1 : -1),
            w,
            h,
            camX * 0.48,
            camY * 0.48,
            camZ
          );
          if (tailProj) {
            ctx.strokeStyle = `rgba(${s.tint}, ${(alpha * 0.88).toFixed(2)})`;
            ctx.lineWidth = Math.max(0.8, radius * 0.92);
            ctx.beginPath();
            ctx.moveTo(proj.sx, proj.sy);
            ctx.lineTo(tailProj.sx, tailProj.sy);
            ctx.stroke();
          }
        }

        if (s.hasBloom && proj.scale > 0.38) {
          const glowR = radius * 5.2;
          const g = ctx.createRadialGradient(proj.sx, proj.sy, 0, proj.sx, proj.sy, glowR);
          g.addColorStop(0, `rgba(${s.tint}, ${(alpha * 0.85).toFixed(2)})`);
          g.addColorStop(0.35, `rgba(${s.tint}, ${(alpha * 0.25).toFixed(2)})`);
          g.addColorStop(1, "transparent");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(proj.sx, proj.sy, glowR, 0, Math.PI * 2);
          ctx.fill();
        }

        if (s.isSparkle && proj.scale > 0.35) {
          drawSparkleStar(ctx, proj.sx, proj.sy, radius * 2.7, `rgb(${s.tint})`, alpha);
        } else {
          ctx.fillStyle = `rgba(${s.tint}, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(proj.sx, proj.sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Rotating translucent glass shards
      for (const sh of GLASS_SHARDS) {
        let relZ = (sh.z - camZ) % Z_SPAN;
        if (relZ < 0) relZ += Z_SPAN;
        const proj = project3D(
          sh.x * w * 0.9,
          sh.y * h * 0.9,
          camZ + relZ,
          w,
          h,
          camX * 0.8,
          camY * 0.8,
          camZ
        );
        if (!proj || proj.sx < -90 || proj.sx > w + 90 || proj.sy < -90 || proj.sy > h + 90) {
          continue;
        }
        const r = sh.r * proj.scale;
        const alpha = Math.min(0.45, Math.max(0.05, (1 - relZ / Z_SPAN) * 0.5));
        ctx.save();
        ctx.translate(proj.sx, proj.sy);
        ctx.rotate(sh.rot + t * sh.rotSpeed);
        ctx.strokeStyle = `${activeTheme.star}${Math.round(alpha * 255)
          .toString(16)
          .padStart(2, "0")}`;
        ctx.fillStyle = `${activeTheme.primary}16`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.lineTo(r * 0.76, -r * 0.14);
        ctx.lineTo(r * 0.24, r * 0.92);
        ctx.lineTo(-r * 0.82, r * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Project the 7 Destination Star Anchors in the lower foreground
      const anchorOffsetY = isMobile ? h * 0.30 : h * 0.29;
      const projectedStars = STAR_STATIONS.map((st, idx) => {
        const wx = st.wx * w * 0.72;
        const wy = st.wy * h * 0.65 + anchorOffsetY;
        const wz = idx * Z_STEP;
        return { idx, proj: project3D(wx, wy, wz, w, h, camX, camY, camZ) };
      });

      // Galactic Starlight Highway
      for (let i = 0; i < projectedStars.length - 1; i++) {
        const a = projectedStars[i].proj;
        const b = projectedStars[i + 1].proj;
        if (!a || !b) continue;
        const grad = ctx.createLinearGradient(a.sx, a.sy, b.sx, b.sy);
        grad.addColorStop(0, `${activeTheme.star}88`);
        grad.addColorStop(1, `${activeTheme.line}28`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();

        if (!isReduced) {
          const p = (t * 0.45 + i * 0.23) % 1;
          const px = a.sx + (b.sx - a.sx) * p;
          const py = a.sy + (b.sy - a.sy) * p;
          const pulse = ctx.createRadialGradient(px, py, 0, px, py, 11);
          pulse.addColorStop(0, "#ffffff");
          pulse.addColorStop(0.45, `${activeTheme.star}cc`);
          pulse.addColorStop(1, "transparent");
          ctx.fillStyle = pulse;
          ctx.beginPath();
          ctx.arc(px, py, 11, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Render Radiant 4-Pointed Star Anchors + Realistic Corona + Orbital Rings
      projectedStars.forEach(({ idx, proj }) => {
        if (!proj) return;
        const dist = Math.abs(idx - currentStarFloat);
        const radius = Math.max(
          6,
          (isMobile ? 24 : 34) * proj.scale * (1 + (isReduced ? 0 : 0.1 * Math.sin(t * 2.6 + idx)))
        );
        const alpha = Math.max(0.2, Math.min(1, 1.05 - dist * 0.36));

        const halo = ctx.createRadialGradient(proj.sx, proj.sy, 2, proj.sx, proj.sy, radius * 3.8);
        halo.addColorStop(0, "#ffffffcc");
        halo.addColorStop(0.24, `${activeTheme.star}99`);
        halo.addColorStop(0.55, `${activeTheme.primary}30`);
        halo.addColorStop(1, "transparent");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, radius * 3.8, 0, Math.PI * 2);
        ctx.fill();

        // Crisp subtle diffraction cross-flare on focal star
        if (dist < 0.7) {
          ctx.save();
          ctx.globalAlpha = alpha * 0.45;
          const flareGrad = ctx.createLinearGradient(
            proj.sx - radius * 2.2,
            proj.sy,
            proj.sx + radius * 2.2,
            proj.sy
          );
          flareGrad.addColorStop(0, "transparent");
          flareGrad.addColorStop(0.5, "#ffffff");
          flareGrad.addColorStop(1, "transparent");
          ctx.strokeStyle = flareGrad;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(proj.sx - radius * 2.2, proj.sy);
          ctx.lineTo(proj.sx + radius * 2.2, proj.sy);
          ctx.stroke();

          ctx.translate(proj.sx, proj.sy);
          ctx.rotate(t * 0.45);
          ctx.strokeStyle = `${activeTheme.star}${Math.round(alpha * 140)
            .toString(16)
            .padStart(2, "0")}`;
          ctx.lineWidth = 1.1;
          ctx.setLineDash([5, 7]);
          ctx.beginPath();
          ctx.arc(0, 0, radius * 1.48, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        drawSparkleStar(ctx, proj.sx, proj.sy, radius, "#f7fbff", alpha);
      });

      // Position each Floating Showcase Box cleanly above its Star Anchor
      portalRefs.current.forEach((portal, idx) => {
        if (!portal) return;
        const delta = idx - currentStarFloat;
        const absD = Math.abs(delta);
        const starProj = projectedStars[idx]?.proj;

        if (absD >= 0.46 || !starProj) {
          portal.style.display = "none";
          portal.style.opacity = "0";
          portal.style.pointerEvents = "none";
          return;
        }

        portal.style.display = "flex";
        const norm = absD / 0.46;
        const opacity = Math.max(0, 1 - Math.pow(norm, 1.55));
        const scale = isReduced
          ? 1
          : delta >= 0
            ? 1 - delta * 0.52
            : 1 + Math.abs(delta) * 0.34;
        const tiltX = isReduced ? 0 : delta * 12 - pointerY * 2.1;
        const tiltY = isReduced ? 0 : pointerX * 2.4;

        const starYInStage = starProj.sy - (isMobile ? 54 : 58);
        const clampedStarY = Math.max(
          isMobile ? 420 : 410,
          Math.min(h - (isMobile ? 124 : 114), starYInStage)
        );
        const offsetX = isReduced ? 0 : (starProj.sx - w * 0.5) * 0.32;

        portal.style.opacity = opacity.toFixed(3);
        if (idx === 0) {
          // Star 01 spans from middle-top down to the glowing star anchor so there is zero empty top void
          portal.style.top = isMobile ? "10px" : "18px";
          portal.style.height = `${Math.max(360, clampedStarY - (isMobile ? 10 : 18)).toFixed(1)}px`;
          portal.style.transform = `translate3d(calc(-50% + ${offsetX.toFixed(1)}px), 0, 0) scale(${scale.toFixed(3)}) rotateX(${tiltX.toFixed(1)}deg) rotateY(${tiltY.toFixed(1)}deg)`;
        } else {
          portal.style.height = "auto";
          portal.style.top = `${clampedStarY.toFixed(1)}px`;
          portal.style.transform = `translate3d(calc(-50% + ${offsetX.toFixed(1)}px), -100%, 0) scale(${scale.toFixed(3)}) rotateX(${tiltX.toFixed(1)}deg) rotateY(${tiltY.toFixed(1)}deg)`;
        }
        portal.style.pointerEvents = absD < 0.28 ? "auto" : "none";
      });
    };

    const tick = (ts: number) => {
      if (!isHidden) {
        renderFrame(ts);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibility = () => {
      isHidden = document.visibilityState === "hidden";
      if (!isHidden) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [ambientGlowRef, cosmicLayerRef, nebulaLayerRef, pointerTargetRef, portalRefs, targetStarRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[4] h-full w-full block"
    />
  );
}
