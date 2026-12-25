import type { ClaySceneData, ClayWordTiming } from "./risolesScenes";

const buildWordTimings = (
  sentence: string,
  audioDurationSec: number,
  audioOffsetSec = 0.2,
): readonly ClayWordTiming[] => {
  const rawWords = sentence.trim().split(/\s+/);
  const weights = rawWords.map((w) => {
    const base = Math.max(2, w.replace(/[^a-zA-Z0-9]/g, "").length);
    const pauseBonus = w.includes("...")
      ? 4.5
      : w.endsWith(",") || w.endsWith("?")
        ? 2
        : 0;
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

export const PADANG_SCENES: readonly ClaySceneData[] = [
  {
    id: "padang-1",
    badge: "01 • ASAL MINANG",
    title: "Rahasia",
    highlight: "Nasi Padang!",
    imageFile: "clay-padang-1.jpg",
    audioFile: "vo-padang-1.mp3",
    audioDurationSec: 4.529,
    durationInFrames: 156, // 5.2s at 30fps
    bgTop: "#FFF7E8",
    bgBottom: "#FFE3DC",
    accentBg: "#F9735B",
    accentShadow: "#CE503A",
    pillBg: "#FFD166",
    stickerText: "🏠 RUMAH GADANG",
    words: buildWordTimings(
      "Pernah gak kepikiran... kenapa Nasi Padang bisa ada di hampir setiap sudut kota?",
      4.529,
    ),
  },
  {
    id: "padang-2",
    badge: "02 • ABAD KE-19",
    title: "Budaya",
    highlight: "Merantau",
    imageFile: "clay-padang-2.jpg",
    audioFile: "vo-padang-2.mp3",
    audioDurationSec: 7.038,
    durationInFrames: 231, // 7.7s at 30fps
    bgTop: "#FFFBE6",
    bgBottom: "#D8F3DC",
    accentBg: "#2FB380",
    accentShadow: "#1E855D",
    pillBg: "#FFA94D",
    stickerText: "🌶️ KAYA REMPAH",
    words: buildWordTimings(
      "Nah, semua berawal dari budaya merantau orang Minang... sejak abad ke-19 ke seluruh Nusantara!",
      7.038,
    ),
  },
  {
    id: "padang-3",
    badge: "03 • GAYA HIDANG",
    title: "Tumpuk",
    highlight: "Piring Ikonik",
    imageFile: "clay-padang-3.jpg",
    audioFile: "vo-padang-3.mp3",
    audioDurationSec: 6.355,
    durationInFrames: 210, // 7.0s at 30fps
    bgTop: "#E7F5FF",
    bgBottom: "#FFF3D6",
    accentBg: "#4DABF7",
    accentShadow: "#228BE6",
    pillBg: "#FF8FA3",
    stickerText: "🍽️ GAYA HIDANG!",
    words: buildWordTimings(
      "Dulu, rumah makan Padang lahir buat para pedagang... dengan gaya hidang tumpuk piring yang ikonik!",
      6.355,
    ),
  },
  {
    id: "padang-4",
    badge: "04 • MENDUNIA",
    title: "Rendang",
    highlight: "Terenak Dunia!",
    imageFile: "clay-padang-4.jpg",
    audioFile: "vo-padang-4.mp3",
    audioDurationSec: 7.696,
    durationInFrames: 261, // 8.7s at 30fps
    bgTop: "#FFE8DF",
    bgBottom: "#E6FCF5",
    accentBg: "#F59E0B",
    accentShadow: "#C27803",
    pillBg: "#63E6BE",
    stickerText: "🏆 #1 DI DUNIA!",
    words: buildWordTimings(
      "Sekarang, Nasi Padang dan rendang jadi kebanggaan Indonesia... bahkan pernah dinobatkan makanan terenak di dunia!",
      7.696,
    ),
  },
];

export const TOTAL_PADANG_FRAMES = PADANG_SCENES.reduce(
  (sum, s) => sum + s.durationInFrames,
  0,
);
