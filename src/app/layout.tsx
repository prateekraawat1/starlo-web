import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Starlo — Spotify Lyrics, Turned Into Living Light",
  description:
    "A translucent, click-through desktop overlay for Windows and macOS that turns live synced Spotify lyrics into star constellations, kinetic stacked type, and floating album art.",
  keywords: [
    "Starlo",
    "Spotify lyrics overlay",
    "desktop lyrics visualizer",
    "click-through overlay",
    "lrclib",
    "Windows",
    "macOS",
  ],
  openGraph: {
    title: "Starlo — Spotify Lyrics, Turned Into Living Light",
    description:
      "5 lyric engines, 6 theme colorways, and adaptive BPM Beat Glow for your desktop.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="h-full bg-background text-foreground font-sans selection:bg-[#208aff]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
