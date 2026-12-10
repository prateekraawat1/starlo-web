"use client";

import { useEffect, useState } from "react";
import type {
  BeatVisualizerMode,
  BorderMode,
  FontScale,
  LyricStyleOption,
  StarlightSpeed,
  ThemePreset,
} from "@/config/verse";

interface EnginePreviewProps {
  styleId: LyricStyleOption["id"];
  theme: ThemePreset;
  speed?: StarlightSpeed;
  fontScale?: FontScale;
  compact?: boolean;
}

const CONSTELLATION_WORDS = ["Stay", "until", "all", "the"] as const;

export function EnginePreview({
  styleId,
  theme,
  speed = "balanced",
  fontScale = "standard",
  compact = false,
}: EnginePreviewProps) {
  const [activeWordIdx, setActiveWordIdx] = useState(3);

  useEffect(() => {
    const intervalMs = speed === "relaxed" ? 1300 : speed === "snappy" ? 650 : 950;
    const timer = window.setInterval(() => {
      setActiveWordIdx((prev) => (prev + 1) % CONSTELLATION_WORDS.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [speed]);

  const scaleClass =
    fontScale === "compact"
      ? "scale-95"
      : fontScale === "large"
        ? "scale-105"
        : "scale-100";

  if (styleId === "constellation") {
    const nodes = [
      { x: 215, y: 44, label: "Stay", lx: 215, ly: 63 },
      { x: 325, y: 36, label: "until", lx: 325, ly: 56 },
      { x: 255, y: 92, label: "all", lx: 255, ly: 112 },
      { x: 145, y: 62, label: "the", lx: 145, ly: 98 },
    ];
    const active = nodes[activeWordIdx];

    return (
      <svg
        viewBox="0 0 420 124"
        role="img"
        aria-label="Constellation Stars lyric preview"
        className={`w-full h-full ${compact ? "max-h-[104px]" : "max-h-[136px]"} transition-transform duration-300 ${scaleClass}`}
      >
        <path
          d="M45 78 L145 62 L255 92 L325 36 L215 44"
          fill="none"
          stroke={theme.line}
          strokeOpacity="0.76"
          strokeWidth="1.6"
        />
        <circle cx="45" cy="78" r="3" fill={theme.star} opacity="0.55" />
        <circle cx={active.x} cy={active.y} r="17" fill={theme.primary} opacity="0.24" />
        <circle
          cx={active.x}
          cy={active.y}
          r="14"
          fill="none"
          stroke={theme.star}
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <path
          d={`M${active.x} ${active.y - 13} C${active.x + 1} ${active.y - 3} ${active.x + 3} ${active.y - 1} ${active.x + 13} ${active.y} C${active.x + 3} ${active.y + 1} ${active.x + 1} ${active.y + 3} ${active.x} ${active.y + 13} C${active.x - 1} ${active.y + 3} ${active.x - 3} ${active.y + 1} ${active.x - 13} ${active.y} C${active.x - 3} ${active.y - 1} ${active.x - 1} ${active.y - 3} ${active.x} ${active.y - 13} Z`}
          fill="#f5f8ff"
        />
        {nodes.map((n, i) => {
          const isCurrent = i === activeWordIdx;
          return (
            <g key={n.label}>
              {!isCurrent ? <circle cx={n.x} cy={n.y} r="3.4" fill={theme.star} /> : null}
              <text
                x={n.lx}
                y={n.ly}
                textAnchor="middle"
                fill={isCurrent ? theme.star : "#dce6fa"}
                fontSize={isCurrent ? "20" : "11.5"}
                fontWeight={isCurrent ? "800" : "500"}
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (styleId === "kinetic_stack") {
    return (
      <div className={`flex flex-col items-center justify-center gap-1.5 ${scaleClass}`}>
        <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-white/85">
          <span>wait</span>
          <svg width="14" height="16" viewBox="0 0 16 18" fill="none" aria-hidden="true">
            <path
              d="M3 2H13L3 16H13L3 2Z"
              stroke={theme.star}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="-rotate-2 text-2xl sm:text-3xl font-black tracking-tight text-white">
          another
        </div>
        <div
          className="flex items-center gap-2 rounded-md px-4 py-1 text-lg sm:text-xl font-extrabold rotate-1 shadow-lg"
          style={{ backgroundColor: theme.star, color: "#0b0e17" }}
        >
          <span>minute</span>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="8" fill="#0b0e17" fillOpacity="0.2" />
            <path
              d="M10 5.5V10L7 12"
              stroke="#0b0e17"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    );
  }

  if (styleId === "album_kinetic") {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-0.5 rounded-md ${scaleClass}`}
        style={{
          background: `radial-gradient(circle at 28% 30%, ${theme.primary}52, ${theme.secondary}36 55%, #070a14)`,
        }}
      >
        <div className="text-xs font-semibold text-white/85">
          feel <span style={{ color: theme.star }}>♥</span>
        </div>
        <div className="text-sm font-bold text-white/95">the</div>
        <div className="text-2xl sm:text-3xl font-black text-white">
          stars <span style={{ color: theme.star }}>✦</span>
        </div>
        <div
          className="-rotate-1 rounded px-3.5 py-0.5 text-sm font-extrabold"
          style={{ backgroundColor: theme.star, color: "#0b0e17" }}
        >
          shine
        </div>
      </div>
    );
  }

  if (styleId === "karaoke_flow") {
    return (
      <div className={`w-full text-center space-y-1.5 ${scaleClass}`}>
        <div className="text-xs font-semibold text-white/35">Hold on just a second more</div>
        <div
          className="text-lg sm:text-xl font-extrabold text-white"
          style={{ textShadow: `0 0 18px ${theme.star}` }}
        >
          Stay until <span style={{ color: theme.star }}>all the</span> stars align
        </div>
        <div className="text-xs font-medium text-white/45">Floating across the midnight sky</div>
      </div>
    );
  }

  return (
    <div className={`w-full h-full flex items-end justify-center pb-2 ${scaleClass}`}>
      <div className="rounded-full border border-white/20 bg-black/80 px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-lg">
        Stay until all the <span style={{ color: theme.star }}>stars</span> shine
      </div>
    </div>
  );
}

interface VisualizerStageProps {
  vizMode: BeatVisualizerMode;
  borderMode: BorderMode;
  theme: ThemePreset;
}

const BAR_HEIGHTS = [16, 26, 38, 22, 42, 30, 18, 36, 44, 24, 34, 40, 20, 32, 42, 26, 36, 18, 28, 38, 24, 16];

export function VisualizerStage({ vizMode, borderMode, theme }: VisualizerStageProps) {
  if (vizMode === "Center Pulse Rings") {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <div
          className="animate-pulse-ring absolute h-28 w-28 rounded-full border-2"
          style={{ borderColor: theme.star, boxShadow: `0 0 28px ${theme.primary}` }}
        />
        <div
          className="animate-pulse-ring absolute h-18 w-18 rounded-full border"
          style={{ borderColor: theme.primary, animationDelay: "0.35s" }}
        />
        <span className="relative z-10 text-xs font-semibold text-white">
          {borderMode} • Center Pulse Rings
        </span>
      </div>
    );
  }

  if (vizMode === "Radial Beat Orbit") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-2">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/15">
          {Array.from({ length: 12 }, (_, idx) => {
            const angle = idx * 30;
            return (
              <span
                key={idx}
                className="animate-eq-bar absolute h-4 w-1 rounded-full"
                style={{
                  transform: `rotate(${angle}deg) translateY(-34px)`,
                  animationDelay: `${(idx * 0.06).toFixed(2)}s`,
                  background: `linear-gradient(180deg, ${theme.star}, ${theme.primary})`,
                }}
              />
            );
          })}
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: theme.star }} />
        </div>
        <span className="text-[11px] text-slate-300/75">{borderMode} • Radial Beat Orbit</span>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center gap-2.5">
      <div className="text-[11px] text-slate-300/75">
        {borderMode} • {vizMode}
      </div>
      <div className="flex h-11 items-end justify-center gap-1">
        {BAR_HEIGHTS.map((h, i) => (
          <span
            key={i}
            className="animate-eq-bar w-1.5 rounded-full"
            style={{
              height: `${vizMode === "Center Horizon Wave" ? Math.round(h * 0.78) : h}px`,
              animationDelay: `${(i * 0.05).toFixed(2)}s`,
              background: `linear-gradient(180deg, ${theme.star}, ${theme.primary})`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
