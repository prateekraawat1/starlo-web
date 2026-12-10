"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import {
  BEAT_VISUALIZERS,
  BORDER_MODES,
  FONT_SCALES,
  LYRIC_STYLES,
  STARLIGHT_SPEEDS,
  THEME_PRESETS,
  VERSE_LINKS,
  type BeatVisualizerMode,
  type BorderMode,
  type FontScale,
  type LyricStyleOption,
  type StarlightSpeed,
  type ThemePreset,
} from "@/config/verse";
import { EnginePreview, VisualizerStage } from "@/components/EnginePreview";

interface StarPortalsProps {
  portalRefs: React.MutableRefObject<(HTMLElement | null)[]>;
  theme: ThemePreset;
  onSelectTheme: (theme: ThemePreset) => void;
  onJumpToStar: (index: number) => void;
}

const MARQUEE_ITEMS = [
  "Constellation Stars",
  "Kinetic Stack",
  "Album Art Float",
  "Karaoke Flow",
  "Minimal Subtitles",
  "Corner Roam Beat Glow",
  "lrclib.net Sync",
];

function StarTether({ theme }: { theme: ThemePreset }) {
  return (
    <div
      aria-hidden="true"
      className="relative h-5 w-[1.5px] shrink-0 md:h-7"
      style={{
        background: `linear-gradient(180deg, rgba(255,255,255,0.85), ${theme.star} 60%, transparent)`,
        boxShadow: `0 0 14px ${theme.star}`,
      }}
    >
      <span
        className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-white"
        style={{ boxShadow: `0 0 12px ${theme.star}` }}
      />
    </div>
  );
}

export function StarPortals({
  portalRefs,
  theme,
  onSelectTheme,
  onJumpToStar,
}: StarPortalsProps) {
  const [activeStyle, setActiveStyle] = useState<LyricStyleOption>(LYRIC_STYLES[0]);
  const [activeViz, setActiveViz] = useState<BeatVisualizerMode>(BEAT_VISUALIZERS[0]);
  const [activeBorder, setActiveBorder] = useState<BorderMode>(BORDER_MODES[0]);
  const [activeSpeed, setActiveSpeed] = useState<StarlightSpeed>("balanced");
  const [activeScale, setActiveScale] = useState<FontScale>("standard");
  const [albumSync, setAlbumSync] = useState(false);
  const [nudgeMs, setNudgeMs] = useState(0);
  const [setupOs, setSetupOs] = useState<"win" | "mac">("win");
  const [copiedMac, setCopiedMac] = useState(false);

  const handleCopyMac = async () => {
    try {
      await navigator.clipboard.writeText(VERSE_LINKS.macInstallCmd);
      setCopiedMac(true);
      window.setTimeout(() => setCopiedMac(false), 1800);
    } catch {
      setCopiedMac(false);
    }
  };

  const setPortalRef = (idx: number) => (el: HTMLElement | null) => {
    portalRefs.current[idx] = el;
  };

  const boxClass =
    "w-full rounded-xl border border-white/15 bg-[#060912]/80 backdrop-blur-2xl p-3.5 sm:p-6 shadow-[0_30px_90px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,255,255,0.12)] max-h-[calc(100vh-190px)] md:max-h-none overflow-y-auto no-scrollbar";

  return (
    <>
      {/* STAR 01: HERO */}
      <section
        ref={setPortalRef(0)}
        aria-label="Star 01: Starlo Overview"
        className="star-portal absolute left-1/2 w-[calc(100%-24px)] md:w-[min(940px,calc(100%-148px))] flex-col items-center origin-bottom will-change-transform"
        style={{ display: "flex", opacity: 1 }}
      >
        <div className="flex w-full flex-col items-center gap-2.5 sm:gap-3.5 text-center pb-1">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span
              className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: theme.star }}
            >
              01 / Starlo Desktop Overlay
            </span>
            <span className="rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold text-white">
              Windows &amp; macOS • Free
            </span>
          </div>

          <h1 className="max-w-[780px] text-[30px] leading-[1.04] font-bold tracking-[-0.035em] text-white sm:text-5xl lg:text-[56px]">
            Spotify lyrics, turned into{" "}
            <em
              className="font-serif italic font-normal tracking-[-0.01em]"
              style={{ color: theme.star }}
            >
              living light.
            </em>
          </h1>

          <p className="max-w-[520px] text-xs sm:text-sm leading-relaxed text-slate-300/75">
            A translucent, click-through desktop overlay that lights each word the moment it’s sung
            — across constellations, kinetic type, and floating album art.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => onJumpToStar(6)}
              className="rounded px-4 py-2 text-xs sm:text-[13px] font-semibold text-white shadow-lg transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
            >
              Download for Windows
            </button>
            <button
              type="button"
              onClick={() => onJumpToStar(1)}
              className="rounded border border-white/20 bg-white/[0.06] px-4 py-2 text-xs sm:text-[13px] font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Travel the Galaxy ↓
            </button>
          </div>

          <div className="grid w-full max-w-[760px] grid-cols-1 md:grid-cols-[1.2fr_0.8fr] items-center gap-2.5 sm:gap-4 rounded-xl border border-white/15 bg-[#060912]/75 backdrop-blur-2xl p-3 sm:p-4 text-left shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
            <div>
              <div className="mb-1 flex items-center justify-between text-[11px] text-slate-300/70">
                <span className="font-semibold text-white">Constellation Stars Preview</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Midnight City • M83
                </span>
              </div>
              <div className="flex h-[92px] sm:h-[108px] items-center justify-center">
                <EnginePreview
                  styleId="constellation"
                  theme={theme}
                  speed={activeSpeed}
                  fontScale={activeScale}
                  compact
                />
              </div>
            </div>

            <div className="border-t pt-2.5 md:border-t-0 md:border-l md:pt-0 md:pl-4 border-white/10 flex flex-col gap-1">
              <div
                className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]"
                style={{ color: theme.star }}
              >
                Active Preset
              </div>
              <div className="text-sm sm:text-base font-bold text-white">{theme.name}</div>
              <p className="text-[11px] leading-snug text-slate-300/70">
                5 lyric engines · 6 colorways · 4 BPM beat visualizers · Zero-key lrclib.net sync.
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="w-full max-w-[760px] overflow-hidden pt-0.5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
          >
            <div className="marquee-track font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300/45">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-5">
                  <span>{item}</span>
                  <span>•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
        <StarTether theme={theme} />
      </section>

      {/* STAR 02: PLATFORMS */}
      <section
        ref={setPortalRef(1)}
        aria-label="Star 02: Windows and macOS"
        className="star-portal absolute left-1/2 w-[calc(100%-24px)] md:w-[min(900px,calc(100%-148px))] flex-col items-center origin-bottom will-change-transform"
        style={{ display: "none", opacity: 0 }}
      >
        <div className={boxClass}>
          <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
            <span
              className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: theme.star }}
            >
              02 / Windows &amp; macOS
            </span>
            <span className="rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold text-white">
              Click-Through Layer
            </span>
          </div>
          <h2 className="mb-1.5 text-xl sm:text-3xl font-bold tracking-tight text-white">
            One overlay,{" "}
            <em className="font-serif italic font-normal" style={{ color: theme.star }}>
              either computer.
            </em>
          </h2>
          <p className="mb-3.5 max-w-[640px] text-xs sm:text-[13px] leading-relaxed text-slate-300/75">
            Built to disappear into your workspace while Spotify plays—never blocking clicks, games,
            or code editors.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3 sm:p-4">
              <div className="mb-1 text-sm font-bold text-white">Windows — Over your desktop</div>
              <p className="mb-2.5 text-[11.5px] leading-relaxed text-slate-300/75">
                Standalone executable living in the system tray with global hotkeys and transparent
                always-on-top rendering.
              </p>
              <div className="flex justify-between border-t border-white/10 py-1 text-[11px]">
                <span className="text-slate-400">Package</span>
                <span className="font-medium text-white">Standalone Starlo.exe</span>
              </div>
              <div className="flex justify-between border-t border-white/10 py-1 text-[11px]">
                <span className="text-slate-400">Config</span>
                <span className="font-medium text-white">Per-user AppData</span>
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3 sm:p-4">
              <div className="mb-1 text-sm font-bold text-white">macOS — From source</div>
              <p className="mb-2.5 text-[11.5px] leading-relaxed text-slate-300/75">
                Run directly with Python 3.10+ for all 5 lyric engines, floating tray pill, and
                login Keychain secret storage.
              </p>
              <div className="flex justify-between border-t border-white/10 py-1 text-[11px]">
                <span className="text-slate-400">Runtime</span>
                <span className="font-medium text-white">Python 3.10+</span>
              </div>
              <div className="flex justify-between border-t border-white/10 py-1 text-[11px]">
                <span className="text-slate-400">Secrets</span>
                <span className="font-medium text-white">macOS Keychain</span>
              </div>
            </div>
          </div>
        </div>
        <StarTether theme={theme} />
      </section>

      {/* STAR 03: 5 LYRIC STYLES */}
      <section
        ref={setPortalRef(2)}
        aria-label="Star 03: 5 Lyric Engines"
        className="star-portal absolute left-1/2 w-[calc(100%-24px)] md:w-[min(900px,calc(100%-148px))] flex-col items-center origin-bottom will-change-transform"
        style={{ display: "none", opacity: 0 }}
      >
        <div className={boxClass}>
          <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
            <span
              className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: theme.star }}
            >
              03 / Styles
            </span>
            <span className="rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold text-white">
              5 Lyric Engines
            </span>
          </div>
          <h2 className="mb-1.5 text-xl sm:text-3xl font-bold tracking-tight text-white">
            Pick how the{" "}
            <em className="font-serif italic font-normal" style={{ color: theme.star }}>
              words arrive.
            </em>
          </h2>
          <p className="mb-3 max-w-[640px] text-xs sm:text-[13px] leading-relaxed text-slate-300/75">
            The word timings underneath stay locked to Spotify—only the visual engine changes.
          </p>

          <div
            role="tablist"
            aria-label="Lyric engines"
            className="mb-2.5 inline-flex flex-wrap gap-1 rounded border border-white/15 bg-white/[0.04] p-1"
          >
            {LYRIC_STYLES.map((st) => {
              const selected = st.id === activeStyle.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveStyle(st)}
                  className={`rounded px-2.5 py-1 text-[11px] font-medium transition ${
                    selected ? "text-white font-semibold" : "text-slate-300/75 hover:text-white"
                  }`}
                  style={selected ? { backgroundColor: theme.primary } : undefined}
                >
                  {st.name}
                </button>
              );
            })}
          </div>

          <div className="flex h-[130px] sm:h-[164px] items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#02040a]/80 p-3">
            <EnginePreview
              styleId={activeStyle.id}
              theme={theme}
              speed={activeSpeed}
              fontScale={activeScale}
            />
          </div>
          <p className="mt-2 text-[11.5px] text-slate-300/75">{activeStyle.description}</p>
        </div>
        <StarTether theme={theme} />
      </section>

      {/* STAR 04: BEAT GLOW & VISUALIZERS */}
      <section
        ref={setPortalRef(3)}
        aria-label="Star 04: Beat Glow and Visualizers"
        className="star-portal absolute left-1/2 w-[calc(100%-24px)] md:w-[min(900px,calc(100%-148px))] flex-col items-center origin-bottom will-change-transform"
        style={{ display: "none", opacity: 0 }}
      >
        <div className={boxClass}>
          <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
            <span
              className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: theme.star }}
            >
              04 / Beat Glow
            </span>
            <span className="rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold text-white">
              64–152 BPM Adaptive
            </span>
          </div>
          <h2 className="mb-1.5 text-xl sm:text-3xl font-bold tracking-tight text-white">
            Perimeter light that{" "}
            <em className="font-serif italic font-normal" style={{ color: theme.star }}>
              breathes with you.
            </em>
          </h2>
          <p className="mb-3 max-w-[640px] text-xs sm:text-[13px] leading-relaxed text-slate-300/75">
            Estimates lyric cadence BPM from word onsets to drive Corner Roam &amp; Perimeter Sweep
            edges alongside 4 audio visualizers.
          </p>

          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex flex-wrap gap-1 rounded border border-white/15 bg-white/[0.04] p-1">
              {BEAT_VISUALIZERS.map((viz) => {
                const selected = viz === activeViz;
                return (
                  <button
                    key={viz}
                    type="button"
                    onClick={() => setActiveViz(viz)}
                    className={`rounded px-2.5 py-1 text-[11px] font-medium transition ${
                      selected ? "text-white font-semibold" : "text-slate-300/75 hover:text-white"
                    }`}
                    style={selected ? { backgroundColor: theme.primary } : undefined}
                  >
                    {viz}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex gap-1 rounded border border-white/15 bg-white/[0.04] p-1">
              {BORDER_MODES.map((bm) => {
                const selected = bm === activeBorder;
                return (
                  <button
                    key={bm}
                    type="button"
                    onClick={() => setActiveBorder(bm)}
                    className={`rounded px-2.5 py-1 text-[11px] font-medium transition ${
                      selected ? "text-white font-semibold" : "text-slate-300/75 hover:text-white"
                    }`}
                    style={selected ? { backgroundColor: theme.primary } : undefined}
                  >
                    {bm}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex h-[126px] sm:h-[144px] items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#02040a]/80 p-3">
            <VisualizerStage vizMode={activeViz} borderMode={activeBorder} theme={theme} />
          </div>
        </div>
        <StarTether theme={theme} />
      </section>

      {/* STAR 05: MAKE IT YOURS */}
      <section
        ref={setPortalRef(4)}
        aria-label="Star 05: Customization Hub"
        className="star-portal absolute left-1/2 w-[calc(100%-24px)] md:w-[min(900px,calc(100%-148px))] flex-col items-center origin-bottom will-change-transform"
        style={{ display: "none", opacity: 0 }}
      >
        <div className={boxClass}>
          <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
            <span
              className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: theme.star }}
            >
              05 / Make It Yours
            </span>
            <span className="rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold text-white">
              6 Themes + Album Sync
            </span>
          </div>
          <h2 className="mb-1.5 text-xl sm:text-3xl font-bold tracking-tight text-white">
            Make every{" "}
            <em className="font-serif italic font-normal" style={{ color: theme.star }}>
              pixel yours.
            </em>
          </h2>
          <p className="mb-3 max-w-[640px] text-xs sm:text-[13px] leading-relaxed text-slate-300/75">
            Switch colorways live across the entire galaxy, sync hues to album artwork, or tune
            starlight speed and lyric scale.
          </p>

          <div className="mb-2.5 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {THEME_PRESETS.map((preset) => {
              const selected = preset.id === theme.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectTheme(preset)}
                  className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition ${
                    selected
                      ? "border-white/55 bg-white/15"
                      : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07]"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full"
                    style={{
                      background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})`,
                    }}
                  />
                  <span className="truncate text-xs font-semibold text-white">{preset.name}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
              <div className="mb-1.5 text-[11px] font-bold text-white">Starlight Speed</div>
              <div className="inline-flex flex-wrap gap-1 rounded border border-white/10 bg-black/40 p-0.5">
                {STARLIGHT_SPEEDS.map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setActiveSpeed(sp)}
                    className={`rounded px-2 py-1 text-[10.5px] capitalize transition ${
                      sp === activeSpeed ? "text-white font-semibold" : "text-slate-300/70"
                    }`}
                    style={sp === activeSpeed ? { backgroundColor: theme.primary } : undefined}
                  >
                    {sp}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
              <div className="mb-1.5 text-[11px] font-bold text-white">Lyric Scale</div>
              <div className="inline-flex flex-wrap gap-1 rounded border border-white/10 bg-black/40 p-0.5">
                {FONT_SCALES.map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => setActiveScale(sc)}
                    className={`rounded px-2 py-1 text-[10.5px] capitalize transition ${
                      sc === activeScale ? "text-white font-semibold" : "text-slate-300/70"
                    }`}
                    style={sc === activeScale ? { backgroundColor: theme.primary } : undefined}
                  >
                    {sc}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
              <div>
                <div className="text-[11px] font-bold text-white">Album-Sync Hues</div>
                <div className="text-[10.5px] text-slate-300/70">Match cover palette</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={albumSync}
                onClick={() => setAlbumSync((v) => !v)}
                className="relative h-6 w-11 rounded-full border border-white/20 transition"
                style={{ backgroundColor: albumSync ? theme.primary : "rgba(255,255,255,0.1)" }}
              >
                <span
                  className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                    albumSync ? "translate-x-5" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
        <StarTether theme={theme} />
      </section>

      {/* STAR 06: SYNC & TIMING NUDGE */}
      <section
        ref={setPortalRef(5)}
        aria-label="Star 06: Player Status and Timing Nudge"
        className="star-portal absolute left-1/2 w-[calc(100%-24px)] md:w-[min(900px,calc(100%-148px))] flex-col items-center origin-bottom will-change-transform"
        style={{ display: "none", opacity: 0 }}
      >
        <div className={boxClass}>
          <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
            <span
              className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: theme.star }}
            >
              06 / Player Status
            </span>
            <span className="rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold text-white">
              Zero-Key lrclib.net
            </span>
          </div>
          <h2 className="mb-1.5 text-xl sm:text-3xl font-bold tracking-tight text-white">
            Lyrics early or late?{" "}
            <em className="font-serif italic font-normal" style={{ color: theme.star }}>
              Nudge them.
            </em>
          </h2>
          <p className="mb-3 max-w-[640px] text-xs sm:text-[13px] leading-relaxed text-slate-300/75">
            Non-blocking Spotify polling pairs with LRU-cached LRC lines from lrclib.net, plus a
            live offset control (-2000ms to +2000ms).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3.5">
              <div className="mb-2 text-xs font-bold text-white">Live Diagnostics</div>
              <div className="flex justify-between border-t border-white/10 py-1.5 text-[11px]">
                <span className="text-slate-300/70">● Spotify Playback</span>
                <span className="font-semibold text-emerald-400">Synced</span>
              </div>
              <div className="flex justify-between border-t border-white/10 py-1.5 text-[11px]">
                <span className="text-slate-300/70">● LRC Source</span>
                <span className="font-semibold text-emerald-400">lrclib.net (Cached)</span>
              </div>
              <div className="flex justify-between border-t border-white/10 py-1.5 text-[11px]">
                <span className="text-slate-300/70">● Overlay Input</span>
                <span className="font-semibold text-emerald-400">Click-Through</span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.03] p-3.5">
              <div>
                <div className="mb-1 text-xs font-bold text-white">Interactive Timing Offset</div>
                <p className="text-[11px] leading-relaxed text-slate-300/70">
                  Shift synced lines earlier or later in 50ms steps whenever a track drifts.
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setNudgeMs((v) => Math.max(-2000, v - 50))}
                  className="rounded border border-white/20 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  -50 ms
                </button>
                <code className="font-mono text-sm font-bold text-white">
                  {nudgeMs > 0 ? `+${nudgeMs}` : nudgeMs} ms
                </code>
                <button
                  type="button"
                  onClick={() => setNudgeMs((v) => Math.min(2000, v + 50))}
                  className="rounded border border-white/20 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  +50 ms
                </button>
              </div>
            </div>
          </div>
        </div>
        <StarTether theme={theme} />
      </section>

      {/* STAR 07: SETUP & DOWNLOAD */}
      <section
        ref={setPortalRef(6)}
        aria-label="Star 07: Quick Start and Download"
        className="star-portal absolute left-1/2 w-[calc(100%-24px)] md:w-[min(900px,calc(100%-148px))] flex-col items-center origin-bottom will-change-transform"
        style={{ display: "none", opacity: 0 }}
      >
        <div className={boxClass}>
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2.5">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span
                  className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]"
                  style={{ color: theme.star }}
                >
                  07 / Setup
                </span>
                <span className="rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold text-white">
                  60 Seconds
                </span>
              </div>
              <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-white">
                Put the words on your{" "}
                <em className="font-serif italic font-normal" style={{ color: theme.star }}>
                  screen.
                </em>
              </h2>
            </div>

            <div className="inline-flex gap-1 rounded border border-white/15 bg-white/[0.04] p-1">
              <button
                type="button"
                onClick={() => setSetupOs("win")}
                className={`rounded px-2.5 py-1 text-[11px] font-semibold transition ${
                  setupOs === "win" ? "text-white" : "text-slate-300/75 hover:text-white"
                }`}
                style={setupOs === "win" ? { backgroundColor: theme.primary } : undefined}
              >
                Windows .exe
              </button>
              <button
                type="button"
                onClick={() => setSetupOs("mac")}
                className={`rounded px-2.5 py-1 text-[11px] font-semibold transition ${
                  setupOs === "mac" ? "text-white" : "text-slate-300/75 hover:text-white"
                }`}
                style={setupOs === "mac" ? { backgroundColor: theme.primary } : undefined}
              >
                macOS Source
              </button>
            </div>
          </div>

          <div className="mb-3 flex flex-wrap items-center gap-2">
            <a
              href={VERSE_LINKS.releases}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded bg-[#f5f7ff] px-3.5 py-2 text-xs font-bold text-[#05070d] transition hover:brightness-95"
            >
              <span>Download Starlo.exe</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={VERSE_LINKS.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-white/20 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              <span>View GitHub Source</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            {setupOs === "mac" ? (
              <button
                type="button"
                onClick={handleCopyMac}
                className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-black/50 px-3 py-2 font-mono text-[11px] text-slate-200 hover:border-white/30"
              >
                {copiedMac ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copiedMac ? "Copied command" : VERSE_LINKS.macInstallCmd}</span>
              </button>
            ) : null}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {(setupOs === "win"
              ? [
                  {
                    n: "01",
                    t: "Download Starlo.exe",
                    d: "Grab the standalone executable from GitHub Releases—no Python needed.",
                  },
                  {
                    n: "02",
                    t: "Connect Spotify",
                    d: `Add your Spotify Client ID & Secret once (redirect ${VERSE_LINKS.redirectUri}).`,
                  },
                  {
                    n: "03",
                    t: "Save & Launch",
                    d: "Switch engines, themes & Beat Glow anytime from the Windows tray.",
                  },
                ]
              : [
                  {
                    n: "01",
                    t: "Clone & Install",
                    d: "Install Python 3.10+ and run pip install -r requirements.txt.",
                  },
                  {
                    n: "02",
                    t: "Store in Keychain",
                    d: "Enter your Spotify Client ID & Secret once—stored in macOS Keychain.",
                  },
                  {
                    n: "03",
                    t: "Run python main.py",
                    d: "Launch the overlay, menu bar controls, and floating settings pill.",
                  },
                ]
            ).map((step) => (
              <div key={step.n} className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                <div
                  className="mb-1.5 inline-flex h-5 w-5 items-center justify-center rounded text-[10px] font-extrabold text-white"
                  style={{ backgroundColor: theme.primary }}
                >
                  {step.n}
                </div>
                <div className="mb-0.5 text-xs font-bold text-white">{step.t}</div>
                <div className="text-[11px] leading-snug text-slate-300/75">{step.d}</div>
              </div>
            ))}
          </div>
        </div>
        <StarTether theme={theme} />
      </section>
    </>
  );
}
