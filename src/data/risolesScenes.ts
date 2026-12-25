export type ClayWordTiming = {
  readonly text: string;
  readonly startSec: number;
  readonly endSec: number;
};

export type ClaySceneData = {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly highlight: string;
  readonly imageFile: string;
  readonly audioFile: string;
  readonly audioDurationSec: number;
  readonly durationInFrames: number;
  readonly bgTop: string;
  readonly bgBottom: string;
  readonly accentBg: string;
  readonly accentShadow: string;
  readonly pillBg: string;
  readonly stickerText: string;
  readonly words: readonly ClayWordTiming[];
};

const buildWordTimings = (
  sentence: string,
  audioDurationSec: number,
  audioOffsetSec = 0.2,
): readonly ClayWordTiming[] => {
  const rawWords = sentence.trim().split(/\s+/);
  // Account for breath pauses on commas and ellipsis per natural-voiceover-reels pacing
  const weights = rawWords.map((w) => {
    const base = Math.max(2, w.replace(/[^a-zA-Z0-9]/g, "").length);
    const pauseBonus = w.includes("...") ? 4.5 : w.endsWith(",") || w.endsWith("?") ? 2 : 0;
    return base + pauseBonus;
  });
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);

  let cursor = audioOffsetSec;
  return rawWords.map((word, idx) => {
    const share = (weights[idx] / totalWeight) * audioDurationSec;
    const startSec = Number(cursor.toFixed(3));
    cursor += share;
    const endSec = Number(cursor.toFixed(3));
    return {
      text: word.replace(/\.\.\./g, ""),
      startSec,
      endSec,
    };
  });
};

export const RISOLES_SCENES: readonly ClaySceneData[] = [
  {
    id: "scene-1",
    badge: "01 • ASAL USUL",
    title: "Ternyata dari",
    highlight: "Prancis!",
    imageFile: "clay-risoles-1.jpg",
    audioFile: "vo-risoles-1.mp3",
    audioDurationSec: 5.387,
    durationInFrames: 180, // 6.0s at 30fps
    bgTop: "#FFF7E8",
    bgBottom: "#FFE5D9",
    accentBg: "#FF8FA3",
    accentShadow: "#D9667B",
    pillBg: "#74C0FC",
    stickerText: "🇫🇷 BONJOUR!",
    words: buildWordTimings(
      "Tahu gak? Risoles yang sering kamu beli di pasar... ternyata asalnya dari Prancis, lho!",
      5.387,
    ),
  },
  {
    id: "scene-2",
    badge: "02 • ABAD KE-13",
    title: "Arti Kata",
    highlight: "Rissoler",
    imageFile: "clay-risoles-2.jpg",
    audioFile: "vo-risoles-2.mp3",
    audioDurationSec: 6.795,
    durationInFrames: 222, // 7.4s at 30fps
    bgTop: "#FFFBE6",
    bgBottom: "#D8F3DC",
    accentBg: "#F59E0B",
    accentShadow: "#C27803",
    pillBg: "#63E6BE",
    stickerText: "✨ COKELAT KEEMASAN",
    words: buildWordTimings(
      "Nah, namanya dari kata rissoler... artinya menggoreng sampai cokelat keemasan, sejak abad ke-13!",
      6.795,
    ),
  },
  {
    id: "scene-3",
    badge: "03 • ERA BELANDA",
    title: "Masuk ke",
    highlight: "Nusantara",
    imageFile: "clay-risoles-3.jpg",
    audioFile: "vo-risoles-3.mp3",
    audioDurationSec: 5.912,
    durationInFrames: 195, // 6.5s at 30fps
    bgTop: "#E7F5FF",
    bgBottom: "#FFF3D6",
    accentBg: "#4DABF7",
    accentShadow: "#228BE6",
    pillBg: "#FFA94D",
    stickerText: "⛵ TEPUNG PANIR",
    words: buildWordTimings(
      "Terus, resep ini dibawa orang Belanda ke Indonesia... jadi kulit tipis berbalut tepung panir renyah!",
      5.912,
    ),
  },
  {
    id: "scene-4",
    badge: "04 • FAVORIT KITA",
    title: "Risoles",
    highlight: "Lumer Banget!",
    imageFile: "clay-risoles-4.jpg",
    audioFile: "vo-risoles-4.mp3",
    audioDurationSec: 8.073,
    durationInFrames: 270, // 9.0s at 30fps
    bgTop: "#FFE8DF",
    bgBottom: "#E6FCF5",
    accentBg: "#FF7B54",
    accentShadow: "#D65632",
    pillBg: "#96F2D7",
    stickerText: "🌶️ + CABE RAWIT!",
    words: buildWordTimings(
      "Sekarang, risoles jadi jajanan favorit kita... dari isi ragout klasik, sampai risoles mayo yang lumer!",
      8.073,
    ),
  },
];

export const TOTAL_RISOLES_FRAMES = RISOLES_SCENES.reduce(
  (sum, s) => sum + s.durationInFrames,
  0,
);
