import type { EduClaySegment, EduWordTiming } from "../components/EduClayScene";

const KEYWORDS = new Set([
  "makar",
  "penyadapan",
  "presiden",
  "bareskrim",
  "polri",
  "ilegal",
  "permufakatan",
  "191",
  "193",
  "kuhp",
  "niat",
  "menggulingkan",
  "pelaksanaan",
  "pengadilan",
  "siber",
  "persidangan",
  "komentar",
]);

const buildEduWordTimings = (
  sentence: string,
  audioDurationSec: number,
  audioOffsetSec = 0.2,
): readonly EduWordTiming[] => {
  const rawWords = sentence.trim().split(/\s+/);
  const weights = rawWords.map((w) => {
    const clean = w.replace(/[^a-zA-Z0-9]/g, "");
    const base = Math.max(2, clean.length);
    const pauseBonus =
      w.endsWith(".") || w.endsWith("?")
        ? 4.2
        : w.endsWith(",") || w.endsWith(":")
          ? 2.2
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
    const normalized = word.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    return {
      text: word,
      startSec,
      endSec,
      isKeyword: KEYWORDS.has(normalized),
    };
  });
};

export const HUKUM_SEGMENTS: readonly EduClaySegment[] = [
  {
    id: "hukum-1",
    badge: "01 • HOOK",
    subLabel: "EDUKASI HUKUM",
    headline: "Penyadapan Pejabat Tinggi Dikenai Pasal Makar?",
    imageFile: "clay-hukum-1.jpg",
    audioFile: "vo-hukum-1.mp3",
    audioDurationSec: 11.506,
    durationInFrames: 363, // 12.1s at 30fps
    words: buildEduWordTimings(
      "Belakangan ramai soal penetapan tersangka dugaan makar terkait penyadapan komunikasi Presiden Prabowo Subianto. Kok bisa tindakan penyadapan dikaitkan dengan pasal makar?",
      11.506,
    ),
  },
  {
    id: "hukum-2",
    badge: "02 • DASAR PENYIDIKAN",
    subLabel: "VERSI APARAT",
    headline: "Keterangan Penyidik Bareskrim Polri (Nov 2026)",
    imageFile: "clay-hukum-2.jpg",
    audioFile: "vo-hukum-2.mp3",
    audioDurationSec: 16.491,
    durationInFrames: 513, // 17.1s at 30fps
    words: buildEduWordTimings(
      "Berdasarkan keterangan penyidik Bareskrim Polri, penyadapan ilegal terhadap kepala negara dan pejabat tinggi diduga tidak berdiri sendiri, melainkan bagian dari permufakatan terstruktur untuk melemahkan wibawa dan jalannya pemerintahan yang sah.",
      16.491,
    ),
  },
  {
    id: "hukum-3",
    badge: "03 • SYARAT HUKUM & PAKAR",
    subLabel: "KUHP NASIONAL",
    headline: "Pasal 191 & 193 KUHP Nasional",
    tableRows: [
      {
        label: "SYARAT 1",
        value: "Adanya Niat Menggulingkan / Melumpuhkan Presiden",
      },
      {
        label: "SYARAT 2",
        value: "Sudah Ada Permulaan Pelaksanaan Nyata",
      },
    ],
    imageFile: "clay-hukum-3.jpg",
    audioFile: "vo-hukum-3.mp3",
    audioDurationSec: 25.09,
    durationInFrames: 771, // 25.7s at 30fps
    words: buildEduWordTimings(
      "Namun menurut ketentuan Pasal 191 dan 193 KUHP Nasional, suatu tindakan baru terbukti sebagai makar jika memenuhi dua syarat: adanya niat untuk menggulingkan atau membuat Presiden tidak mampu memerintah, serta sudah ada permulaan pelaksanaan nyata. Para pakar hukum pidana pun menegaskan, pembuktian di pengadilan nanti harus menguji secara ketat apakah penyadapan tersebut benar-benar bertujuan melumpuhkan negara.",
      25.09,
    ),
  },
  {
    id: "hukum-4",
    badge: "04 • PENUTUP & CTA",
    subLabel: "DISKUSI SEHAT",
    headline: "Asas Praduga Tak Bersalah & Pembuktian Pengadilan",
    imageFile: "clay-hukum-4.jpg",
    audioFile: "vo-hukum-4.mp3",
    audioDurationSec: 14.754,
    durationInFrames: 474, // 15.8s at 30fps
    words: buildEduWordTimings(
      "Jadi, kita perlu membedakan antara dugaan penyadapan ilegal sebagai tindak pidana siber, dengan pembuktian unsur makar di persidangan nanti. Gimana pendapatmu soal batas pembuktian kasus ini? Yuk diskusi sehat di kolom komentar.",
      14.754,
    ),
  },
];

export const TOTAL_HUKUM_FRAMES = HUKUM_SEGMENTS.reduce(
  (sum, s) => sum + s.durationInFrames,
  0,
);
