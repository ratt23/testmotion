export type SlideItem = {
  readonly number: string;
  readonly titleBefore: string;
  readonly titleHighlight: string;
  readonly titleAfter: string;
  readonly windowType: "terminal" | "browser";
  readonly windowTitle: string;
  readonly badge: string;
  readonly commandOrUrl: string;
  readonly points: readonly {
    readonly tag: string;
    readonly text: string;
  }[];
  readonly footerNote: string;
};

export type CaptionWord = {
  readonly text: string;
  readonly startSec: number;
  readonly endSec: number;
};

export type CaptionPage = {
  readonly startSec: number;
  readonly endSec: number;
  readonly words: readonly CaptionWord[];
};

export const SLIDES: readonly SlideItem[] = [
  {
    number: "00",
    titleBefore: "Bikin Video ",
    titleHighlight: "Motion Graphics",
    titleAfter: " Pakai Kode",
    windowType: "terminal",
    windowTitle: "bash — remotion-studio",
    badge: "REACT + TS",
    commandOrUrl: "$ npx create-video@latest --tailwind",
    points: [
      {
        tag: "01",
        text: "Komponen React + TypeScript yang modular & reusable",
      },
      {
        tag: "02",
        text: "Canvas vertikal 1080×1920 siap untuk Reels & TikTok",
      },
      {
        tag: "03",
        text: "Render deterministik presisi tinggi di 30 fps",
      },
    ],
    footerNote: "READY  •  900 FRAMES  •  30.00s",
  },
  {
    number: "01",
    titleBefore: "Animasi ",
    titleHighlight: "Spring Fisika",
    titleAfter: " Yang Responsif",
    windowType: "browser",
    windowTitle: "remotion.studio/motion-engine",
    badge: "SPRING UI",
    commandOrUrl: "https://remotion.studio/preview/spring-config",
    points: [
      {
        tag: "⚡",
        text: "spring({ damping: 12, stiffness: 180 }) terasa membal",
      },
      {
        tag: "🎯",
        text: "Setiap scene tersusun rapi dengan <Sequence>",
      },
      {
        tag: "🎨",
        text: "Styling dark mode cepat & konsisten pakai Tailwind",
      },
    ],
    footerNote: "DAMPING: 12  •  STIFFNESS: 180  •  60ms STAGGER",
  },
  {
    number: "02",
    titleBefore: "Layout ",
    titleHighlight: "Safe-Zone",
    titleAfter: " Anti Ketutup UI",
    windowType: "browser",
    windowTitle: "inspector://reels-safe-area",
    badge: "9:16 GRID",
    commandOrUrl: "layout://vertical-zones/50-15-35",
    points: [
      {
        tag: "50%",
        text: "Zona Atas — Nomor slide, judul, & kartu UI utama",
      },
      {
        tag: "15%",
        text: "Zona Tengah — Subtitle dinamis highlight per kata",
      },
      {
        tag: "35%",
        text: "Zona Bawah — Layer avatar + safe-zone 260px / 130px",
      },
    ],
    footerNote: "PADDING BOTTOM: 260px  •  PADDING RIGHT: 130px",
  },
];

export const CAPTION_PAGES: readonly CaptionPage[] = [
  // Scene 00: 0s - 10s
  {
    startSec: 0.0,
    endSec: 2.5,
    words: [
      { text: "Bikin", startSec: 0.0, endSec: 0.55 },
      { text: "motion", startSec: 0.55, endSec: 1.15 },
      { text: "graphics", startSec: 1.15, endSec: 1.85 },
      { text: "modern", startSec: 1.85, endSec: 2.5 },
    ],
  },
  {
    startSec: 2.5,
    endSec: 5.0,
    words: [
      { text: "langsung", startSec: 2.5, endSec: 3.1 },
      { text: "dari", startSec: 3.1, endSec: 3.6 },
      { text: "React", startSec: 3.6, endSec: 4.3 },
      { text: "TypeScript", startSec: 4.3, endSec: 5.0 },
    ],
  },
  {
    startSec: 5.0,
    endSec: 7.5,
    words: [
      { text: "format", startSec: 5.0, endSec: 5.6 },
      { text: "vertikal", startSec: 5.6, endSec: 6.25 },
      { text: "Reels", startSec: 6.25, endSec: 6.85 },
      { text: "TikTok", startSec: 6.85, endSec: 7.5 },
    ],
  },
  {
    startSec: 7.5,
    endSec: 10.0,
    words: [
      { text: "tajam", startSec: 7.5, endSec: 8.15 },
      { text: "di", startSec: 8.15, endSec: 8.6 },
      { text: "1080p", startSec: 8.6, endSec: 9.3 },
      { text: "30fps", startSec: 9.3, endSec: 10.0 },
    ],
  },
  // Scene 01: 10s - 20s
  {
    startSec: 10.0,
    endSec: 12.5,
    words: [
      { text: "Transisi", startSec: 10.0, endSec: 10.65 },
      { text: "masuk", startSec: 10.65, endSec: 11.25 },
      { text: "pakai", startSec: 11.25, endSec: 11.8 },
      { text: "spring", startSec: 11.8, endSec: 12.5 },
    ],
  },
  {
    startSec: 12.5,
    endSec: 15.0,
    words: [
      { text: "gerakan", startSec: 12.5, endSec: 13.15 },
      { text: "membal", startSec: 13.15, endSec: 13.8 },
      { text: "halus", startSec: 13.8, endSec: 14.35 },
      { text: "responsif", startSec: 14.35, endSec: 15.0 },
    ],
  },
  {
    startSec: 15.0,
    endSec: 17.5,
    words: [
      { text: "tiga", startSec: 15.0, endSec: 15.6 },
      { text: "scene", startSec: 15.6, endSec: 16.2 },
      { text: "rapi", startSec: 16.2, endSec: 16.8 },
      { text: "berurutan", startSec: 16.8, endSec: 17.5 },
    ],
  },
  {
    startSec: 17.5,
    endSec: 20.0,
    words: [
      { text: "styling", startSec: 17.5, endSec: 18.15 },
      { text: "cepat", startSec: 18.15, endSec: 18.75 },
      { text: "dengan", startSec: 18.75, endSec: 19.3 },
      { text: "Tailwind", startSec: 19.3, endSec: 20.0 },
    ],
  },
  // Scene 02: 20s - 30s
  {
    startSec: 20.0,
    endSec: 22.5,
    words: [
      { text: "Layout", startSec: 20.0, endSec: 20.65 },
      { text: "terbagi", startSec: 20.65, endSec: 21.3 },
      { text: "tiga", startSec: 21.3, endSec: 21.85 },
      { text: "zona", startSec: 21.85, endSec: 22.5 },
    ],
  },
  {
    startSec: 22.5,
    endSec: 25.0,
    words: [
      { text: "caption", startSec: 22.5, endSec: 23.15 },
      { text: "aktif", startSec: 23.15, endSec: 23.75 },
      { text: "sorot", startSec: 23.75, endSec: 24.35 },
      { text: "biru", startSec: 24.35, endSec: 25.0 },
    ],
  },
  {
    startSec: 25.0,
    endSec: 27.5,
    words: [
      { text: "avatar", startSec: 25.0, endSec: 25.65 },
      { text: "siap", startSec: 25.65, endSec: 26.2 },
      { text: "di", startSec: 26.2, endSec: 26.7 },
      { text: "bawah", startSec: 26.7, endSec: 27.5 },
    ],
  },
  {
    startSec: 27.5,
    endSec: 30.0,
    words: [
      { text: "aman", startSec: 27.5, endSec: 28.1 },
      { text: "dari", startSec: 28.1, endSec: 28.65 },
      { text: "UI", startSec: 28.65, endSec: 29.25 },
      { text: "Reels!", startSec: 29.25, endSec: 30.0 },
    ],
  },
];
