"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MotionConfig } from "framer-motion";
import { ArrowDown, Code2 } from "lucide-react";
import {
  STAR_STATIONS,
  THEME_PRESETS,
  VERSE_LINKS,
  type ThemePreset,
} from "@/config/verse";
import { GalaxyCanvas } from "@/components/GalaxyCanvas";
import { StarPortals } from "@/components/StarPortals";

const DEFAULT_THEME =
  THEME_PRESETS.find((preset) => preset.id === "rose_kinetic") ?? THEME_PRESETS[0];

export function VerseShowcase() {
  const [theme, setTheme] = useState<ThemePreset>(DEFAULT_THEME);
  const [activeStarIdx, setActiveStarIdx] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const nebulaLayerRef = useRef<HTMLDivElement | null>(null);
  const cosmicLayerRef = useRef<HTMLDivElement | null>(null);
  const ambientGlowRef = useRef<HTMLDivElement | null>(null);
  const portalRefs = useRef<(HTMLElement | null)[]>([]);
  const targetStarRef = useRef(0);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const touchStartYRef = useRef<number | null>(null);
  const snapTimerRef = useRef<number | null>(null);
  const programmaticTargetRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
      }
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
      }
    };
  }, []);

  const jumpToStar = useCallback(
    (idx: number) => {
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
        snapTimerRef.current = null;
      }
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
      }
      const clamped = Math.max(0, Math.min(STAR_STATIONS.length - 1, idx));
      programmaticTargetRef.current = clamped;
      programmaticTimerRef.current = window.setTimeout(() => {
        programmaticTargetRef.current = null;
      }, 950);
      const track = scrollTrackRef.current;
      if (!track) return;
      const maxScroll = Math.max(1, track.scrollHeight - track.clientHeight);
      const top = (clamped / (STAR_STATIONS.length - 1)) * maxScroll;
      track.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [reducedMotion]
  );

  const handleScroll = useCallback(() => {
    const track = scrollTrackRef.current;
    if (!track) return;
    const maxScroll = Math.max(1, track.scrollHeight - track.clientHeight);
    const progress = Math.max(0, Math.min(1, track.scrollTop / maxScroll));
    targetStarRef.current = progress * (STAR_STATIONS.length - 1);
    setScrollPercent(progress * 100);
    const nearest = Math.round(targetStarRef.current);
    setActiveStarIdx((prev) => (prev === nearest ? prev : nearest));

    if (programmaticTargetRef.current !== null) {
      if (Math.abs(targetStarRef.current - programmaticTargetRef.current) < 0.03) {
        programmaticTargetRef.current = null;
      } else {
        return;
      }
    }

    if (snapTimerRef.current !== null) {
      window.clearTimeout(snapTimerRef.current);
    }
    snapTimerRef.current = window.setTimeout(() => {
      const distFromStar = Math.abs(targetStarRef.current - nearest);
      if (distFromStar > 0.04) {
        jumpToStar(nearest);
      }
    }, 210);
  }, [jumpToStar]);

  const cycleTheme = useCallback(() => {
    setTheme((prev) => {
      const nextIdx = (THEME_PRESETS.findIndex((t) => t.id === prev.id) + 1) % THEME_PRESETS.length;
      return THEME_PRESETS[nextIdx];
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        jumpToStar(activeStarIdx + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        jumpToStar(activeStarIdx - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeStarIdx, jumpToStar]);

  const activeStation = STAR_STATIONS[activeStarIdx];

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative h-screen w-screen overflow-hidden bg-[#020307] text-[#f5f7ff] select-none [perspective:1200px]"
        onPointerMove={(e) => {
          pointerTargetRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
          pointerTargetRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
        }}
      >
        {/* Layer 0: Blended Bioluminescent Nebula + Silk Constellation Cosmic Artwork */}
        <div
          ref={nebulaLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-12 z-0 will-change-transform"
          style={{ transform: "scale(1.07)" }}
        >
          <Image
            src="/images/starlo-nebula-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-26"
          />
        </div>

        <div
          ref={cosmicLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-12 z-0 will-change-transform mix-blend-screen"
          style={{ transform: "scale(1.09)" }}
        >
          <Image
            src="/images/starlo-hero-cosmic.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-44"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(2,3,7,0.52) 0%, rgba(2,3,7,0.82) 64%, rgba(2,3,7,0.96) 100%)",
          }}
        />

        {/* Layer 1: Deep Atmospheric Glow + Subtle Film Grain */}
        <div
          ref={ambientGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[15%] z-[1] transition-[background] duration-500 will-change-transform"
          style={{
            background: `radial-gradient(circle at ${activeStation.glowX}% ${activeStation.glowY}%, ${theme.primary}1e 0%, ${theme.secondary}0e 36%, transparent 68%), radial-gradient(circle at ${100 - activeStation.glowX}% ${100 - activeStation.glowY}%, ${theme.secondary}12 0%, transparent 52%)`,
          }}
        />

        <div
          aria-hidden="true"
          className="film-grain pointer-events-none absolute inset-0 z-[3] opacity-[0.04]"
        />

        {/* Layer 2: Multi-Depth 3D Parallax Star-Travel Canvas */}
        <GalaxyCanvas
          theme={theme}
          targetStarRef={targetStarRef}
          pointerTargetRef={pointerTargetRef}
          portalRefs={portalRefs}
          ambientGlowRef={ambientGlowRef}
          nebulaLayerRef={nebulaLayerRef}
          cosmicLayerRef={cosmicLayerRef}
          reducedMotion={reducedMotion}
        />

        {/* Beat Glow Perimeter Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] transition-shadow duration-500"
          style={{
            boxShadow: `inset 0 0 68px ${theme.primary}22, inset 0 0 124px ${theme.secondary}14`,
          }}
        />

        {/* Native Scroll Track Driving Z-Space Star Travel */}
        <div
          ref={scrollTrackRef}
          onScroll={handleScroll}
          tabIndex={0}
          aria-label="Scroll through Starlo galaxy stars"
          className="no-scrollbar absolute inset-0 z-10 overflow-y-auto focus:outline-none"
        >
          <div className="h-[750%] w-full" />
        </div>

        {/* Fixed Edge-Pinned Navigation Header */}
        <header className="fade-step-chrome pointer-events-none absolute top-3 left-3.5 right-3.5 md:top-4 md:left-6 md:right-6 z-40 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => jumpToStar(0)}
            className="pointer-events-auto inline-flex items-center gap-2.5 px-1 py-1 text-sm font-bold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-[7px] shadow-md"
              style={{
                background: "linear-gradient(180deg, #3a8aff 0%, #1848e8 100%)",
                boxShadow: `0 6px 18px ${theme.primary}55`,
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="7.5" stroke="rgba(215,234,255,0.65)" strokeWidth="1.3" />
                <path
                  d="M12 4.5 C12.5 9.8 14.2 11.5 19.5 12 C14.2 12.5 12.5 14.2 12 19.5 C11.5 14.2 9.8 12.5 4.5 12 C9.8 11.5 11.5 9.8 12 4.5 Z"
                  fill="#f5faff"
                />
              </svg>
            </span>
            <span>Starlo</span>
          </button>

          <nav
            aria-label="Primary sections"
            className="pointer-events-auto hidden md:flex items-center gap-0.5 rounded border border-white/15 bg-[#080b14]/65 px-1.5 py-1 backdrop-blur-xl shadow-xl"
          >
            {STAR_STATIONS.map((station, idx) => {
              const isCurrent = idx === activeStarIdx;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => jumpToStar(idx)}
                  className={`rounded-sm px-2.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.09em] transition focus-visible:outline-2 focus-visible:outline-white ${
                    isCurrent
                      ? "bg-white/15 text-white"
                      : "text-slate-300/70 hover:text-white"
                  }`}
                >
                  {station.navLabel}
                </button>
              );
            })}
          </nav>

          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={cycleTheme}
              title={`Theme: ${theme.name} (click to cycle)`}
              aria-label={`Cycle theme preset (current: ${theme.name})`}
              className="inline-flex md:hidden h-8 w-8 items-center justify-center rounded border border-white/15 bg-[#060912]/70 backdrop-blur-md"
            >
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
              />
            </button>
            <button
              type="button"
              onClick={() => jumpToStar(6)}
              className="rounded px-3.5 py-2 text-[11.5px] font-semibold text-white shadow-lg transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
            >
              Download .exe ↗
            </button>
          </div>
        </header>

        {/* Left Edge Utility Rail (Desktop) */}
        <aside
          aria-label="Quick utilities"
          className="fade-step-chrome hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-2"
        >
          <button
            type="button"
            onClick={cycleTheme}
            title={`Cycle Theme (${theme.name})`}
            aria-label={`Cycle theme preset (current: ${theme.name})`}
            className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-white/15 bg-[#060912]/65 backdrop-blur-md transition hover:border-white/35"
          >
            <span
              className="h-3 w-3 rounded-full"
              style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
            />
          </button>
          <a
            href={VERSE_LINKS.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub Repository"
            aria-label="GitHub Repository"
            className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-white/15 bg-[#060912]/65 text-slate-300/80 backdrop-blur-md transition hover:border-white/35 hover:text-white"
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={VERSE_LINKS.releases}
            target="_blank"
            rel="noopener noreferrer"
            title="Download Starlo Releases"
            aria-label="Download Starlo Releases"
            className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-white/15 bg-[#060912]/65 text-slate-300/80 backdrop-blur-md transition hover:border-white/35 hover:text-white"
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </aside>

        {/* Right Edge Star-Map Waypoint Rail (Desktop) */}
        <aside
          aria-label="Galaxy Star Map"
          className="fade-step-chrome hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2.5"
        >
          {STAR_STATIONS.map((st, idx) => {
            const isCurrent = idx === activeStarIdx;
            return (
              <button
                key={st.id}
                type="button"
                title={st.title}
                aria-label={`Jump to ${st.title}`}
                onClick={() => jumpToStar(idx)}
                className="flex h-5 w-5 items-center justify-center focus-visible:outline-2 focus-visible:outline-white"
              >
                <span
                  className={`block rounded-full transition-all ${
                    isCurrent ? "h-3 w-3 ring-4 ring-white/20" : "h-1.5 w-1.5 bg-white/35 hover:bg-white/75"
                  }`}
                  style={
                    isCurrent
                      ? { backgroundColor: theme.star, boxShadow: `0 0 14px ${theme.primary}` }
                      : undefined
                  }
                />
              </button>
            );
          })}
        </aside>

        {/* Main Star-Anchored Floating Showcase Portals */}
        <main
          className="pointer-events-none absolute top-14 bottom-16 left-0 right-0 z-30 overflow-hidden"
          onWheel={(e) => {
            if (scrollTrackRef.current) {
              scrollTrackRef.current.scrollTop += e.deltaY;
            }
          }}
          onTouchStart={(e) => {
            if (e.touches.length === 1) touchStartYRef.current = e.touches[0].clientY;
          }}
          onTouchMove={(e) => {
            if (touchStartYRef.current !== null && e.touches.length === 1 && scrollTrackRef.current) {
              const dy = touchStartYRef.current - e.touches[0].clientY;
              scrollTrackRef.current.scrollTop += dy * 1.4;
              touchStartYRef.current = e.touches[0].clientY;
            }
          }}
        >
          <StarPortals
            portalRefs={portalRefs}
            theme={theme}
            onSelectTheme={setTheme}
            onJumpToStar={jumpToStar}
          />
        </main>

        {/* Compact Bottom HUD */}
        <footer className="fade-step-chrome absolute bottom-2.5 left-3 right-3 md:bottom-3 md:left-6 md:right-6 z-40 flex items-center justify-between gap-3 rounded border border-white/12 bg-[#05070f]/75 px-3 py-2 md:px-4 backdrop-blur-xl">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="font-mono text-[10.5px] font-bold whitespace-nowrap"
              style={{ color: theme.star }}
            >
              {activeStation.index} / 07
            </span>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <div className="truncate text-xs font-semibold text-white">{activeStation.title}</div>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              aria-hidden="true"
              className="hidden md:block h-[3px] w-28 overflow-hidden rounded-full bg-white/15"
            >
              <div
                className="h-full transition-[width] duration-100"
                style={{
                  width: `${scrollPercent.toFixed(1)}%`,
                  background: `linear-gradient(90deg, ${theme.primary}, ${theme.star})`,
                }}
              />
            </div>

            <div className="flex md:hidden items-center gap-1">
              {STAR_STATIONS.map((st, idx) => {
                const isCurrent = idx === activeStarIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    aria-label={`Jump to ${st.title}`}
                    onClick={() => jumpToStar(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      isCurrent ? "w-4" : "w-1.5 bg-white/30"
                    }`}
                    style={isCurrent ? { backgroundColor: theme.star } : undefined}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => jumpToStar(activeStation.nextIndex)}
              className="rounded-sm px-2.5 py-1 text-[10.5px] font-bold tracking-wider text-white whitespace-nowrap transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-white"
              style={{ backgroundColor: theme.primary }}
            >
              {activeStation.ctaLabel}
            </button>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
