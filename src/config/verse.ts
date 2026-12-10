export interface ThemePreset {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  star: string;
  line: string;
}

export interface LyricStyleOption {
  id: "constellation" | "kinetic_stack" | "album_kinetic" | "karaoke_flow" | "minimal_subtitles";
  name: string;
  description: string;
}

export interface StarStation {
  index: string;
  id: string;
  navLabel: string;
  title: string;
  ctaLabel: string;
  nextIndex: number;
  wx: number;
  wy: number;
  glowX: number;
  glowY: number;
}

export const VERSE_LINKS = {
  githubRepo: "https://github.com/prateekraawat1/starlo-app",
  releases: "https://github.com/prateekraawat1/starlo-app/releases",
  redirectUri: "http://127.0.0.1:8888/callback",
  macInstallCmd: "pip install -r requirements.txt && python main.py",
} as const;

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "needle_cobalt",
    name: "Needle Cobalt",
    primary: "#208aff",
    secondary: "#2e36ff",
    star: "#74a4ff",
    line: "#769ce8",
  },
  {
    id: "aurora_mint",
    name: "Aurora Mint",
    primary: "#1de9b6",
    secondary: "#008cff",
    star: "#6effd8",
    line: "#5ec8e8",
  },
  {
    id: "solar_ember",
    name: "Solar Ember",
    primary: "#ff9f43",
    secondary: "#ff4b6e",
    star: "#ffd084",
    line: "#ff9982",
  },
  {
    id: "violet_nebula",
    name: "Violet Nebula",
    primary: "#c56bff",
    secondary: "#4c57ff",
    star: "#dfa8ff",
    line: "#a38eff",
  },
  {
    id: "arctic_silver",
    name: "Arctic Silver",
    primary: "#c4dcff",
    secondary: "#5887e8",
    star: "#eef5ff",
    line: "#9cbbe8",
  },
  {
    id: "rose_kinetic",
    name: "Rose Kinetic",
    primary: "#ff7aa8",
    secondary: "#ff4582",
    star: "#ff82ae",
    line: "#ffeef4",
  },
];

export const LYRIC_STYLES: LyricStyleOption[] = [
  {
    id: "constellation",
    name: "Constellation Stars",
    description: "4-pointed concave sparkle stars linked by gliding starlight filaments.",
  },
  {
    id: "kinetic_stack",
    name: "Kinetic Stack",
    description: "Bold stacked typography with tilted highlight pills and inline word glyphs.",
  },
  {
    id: "album_kinetic",
    name: "Album Art Float",
    description: "Blurred album artwork backdrop with moody vignette and bottom-to-center lyrics.",
  },
  {
    id: "karaoke_flow",
    name: "Karaoke Flow",
    description: "Multi-line scrolling lyrics with word-by-word glow.",
  },
  {
    id: "minimal_subtitles",
    name: "Minimal Subtitles",
    description: "Compact bottom capsule bar that keeps your center screen clear.",
  },
];

export const BEAT_VISUALIZERS = [
  "Border Equalizer",
  "Center Pulse Rings",
  "Center Horizon Wave",
  "Radial Beat Orbit",
] as const;

export type BeatVisualizerMode = (typeof BEAT_VISUALIZERS)[number];

export const BORDER_MODES = ["Corner Roam", "Perimeter Sweep"] as const;
export type BorderMode = (typeof BORDER_MODES)[number];

export const STARLIGHT_SPEEDS = ["relaxed", "balanced", "snappy"] as const;
export type StarlightSpeed = (typeof STARLIGHT_SPEEDS)[number];

export const FONT_SCALES = ["compact", "standard", "large"] as const;
export type FontScale = (typeof FONT_SCALES)[number];

export const STAR_STATIONS: StarStation[] = [
  {
    index: "01",
    id: "overview",
    navLabel: "Overview",
    title: "Starlo — Living Light",
    ctaLabel: "NEXT STAR ↓",
    nextIndex: 1,
    wx: 0,
    wy: 0,
    glowX: 18,
    glowY: 42,
  },
  {
    index: "02",
    id: "platforms",
    navLabel: "Platforms",
    title: "Windows & macOS",
    ctaLabel: "NEXT STAR ↓",
    nextIndex: 2,
    wx: -0.34,
    wy: -0.16,
    glowX: 78,
    glowY: 28,
  },
  {
    index: "03",
    id: "styles",
    navLabel: "Styles",
    title: "5 Lyric Engines",
    ctaLabel: "NEXT STAR ↓",
    nextIndex: 3,
    wx: 0.36,
    wy: 0.14,
    glowX: 24,
    glowY: 72,
  },
  {
    index: "04",
    id: "beat-glow",
    navLabel: "Beat Glow",
    title: "Beat Glow & Visualizers",
    ctaLabel: "NEXT STAR ↓",
    nextIndex: 4,
    wx: -0.3,
    wy: 0.16,
    glowX: 82,
    glowY: 66,
  },
  {
    index: "05",
    id: "customize",
    navLabel: "Customize",
    title: "Make It Yours",
    ctaLabel: "NEXT STAR ↓",
    nextIndex: 5,
    wx: 0.32,
    wy: -0.14,
    glowX: 20,
    glowY: 30,
  },
  {
    index: "06",
    id: "sync",
    navLabel: "Sync",
    title: "Sync & Timing Nudge",
    ctaLabel: "NEXT STAR ↓",
    nextIndex: 6,
    wx: -0.22,
    wy: 0.12,
    glowX: 74,
    glowY: 76,
  },
  {
    index: "07",
    id: "setup",
    navLabel: "Setup",
    title: "Setup in 60 Seconds",
    ctaLabel: "BACK TO HERO ↑",
    nextIndex: 0,
    wx: 0,
    wy: 0,
    glowX: 50,
    glowY: 82,
  },
];
