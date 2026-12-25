import type { EduClaySegment, EduWordTiming } from "../components/EduClayScene";

const KEYWORDS = new Set([
  "part",
  "5",
  "penutup",
  "makar",
  "penyadapan",
  "presiden",
  "kesimpulan",
  "kritik",
  "demokratis",
  "kuhp",
  "2026",
  "tersangka",
  "pengadilan",
  "kebal",
  "hukum",
  "aparat",
  "intelijen",
  "politik",
  "kritis",
  "objektif",
  "praduga",
  "tamat",
  "simpan",
  "bagikan",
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
      w.endsWith(".") || w.endsWith("?") || w.endsWith("!")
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

export const HUKUM5_SEGMENTS: readonly EduClaySegment[] = [
  {
    id: "hukum5-1",
    badge: "01 • PART 5 (FINAL)",
    subLabel: "EPISODE PENUTUP",
    headline: "PART 5 (FINAL): Benang Merah & Pelajaran Besar Kasus Dugaan Makar",
    imageFile: "clay-hukum5-1.jpg",
    audioFile: "vo-hukum5-1.mp3",
    audioDurationSec: 11.428,
    durationInFrames: 363, // 12.1s at 30fps
    words: buildEduWordTimings(
      "Sampai juga kita di Part 5 sekaligus episode penutup soal kasus dugaan makar lewat penyadapan Presiden. Jadi, apa kesimpulan besar yang wajib kita pegang sebagai warga negara?",
      11.428,
    ),
  },
  {
    id: "hukum5-2",
    badge: "02 • BENANG MERAH",
    subLabel: "RANGKUMAN PART 1–4",
    headline: "3 Hal Penting yang Kita Pelajari",
    tableRows: [
      { label: "POIN 1", value: "Beda Tegas Kritik Demokratis vs Makar" },
      { label: "POIN 2", value: "Aturan Baru KUHP Nasional 2026" },
      { label: "POIN 3", value: "Uji Bukti Terbuka di Pengadilan" },
    ],
    imageFile: "clay-hukum2-3.jpg",
    audioFile: "vo-hukum5-2.mp3",
    audioDurationSec: 24.989,
    durationInFrames: 768, // 25.6s at 30fps
    words: buildEduWordTimings(
      "Dari empat bagian sebelumnya, kita belajar tiga hal penting. Pertama, hukum kita membedakan secara tegas antara kritik demokratis dengan tindakan nyata untuk melumpuhkan kepala negara. Kedua, KUHP Nasional 2026 memperluas cakupan persiapan makar. Ketiga, status tersangka baru pintu awal, semua tuduhan penyadapan hingga aliran dana tetap harus diuji terbuka di pengadilan.",
      24.989,
    ),
  },
  {
    id: "hukum5-3",
    badge: "03 • PESAN KUNCI",
    subLabel: "SUPREMASI HUKUM",
    headline: "Tegakkan Supremasi Hukum & Pengawasan Teknologi Negara",
    tableRows: [
      { label: "PRINSIP 1", value: "Tidak Ada Pihak yang Kebal Hukum" },
      { label: "PRINSIP 2", value: "Pengawasan Ketat Alat Intelijen & Sadap" },
    ],
    imageFile: "clay-hukum5-3.jpg",
    audioFile: "vo-hukum5-3.mp3",
    audioDurationSec: 15.454,
    durationInFrames: 483, // 16.1s at 30fps
    words: buildEduWordTimings(
      "Pelajaran terbesarnya: tidak ada satu pun pihak yang kebal hukum, bahkan aparat penegak hukum sekalipun. Di saat yang sama, negara wajib memastikan alat intelijen dan teknologi penyadapan diawasi ketat agar tidak disalahgunakan demi kepentingan politik.",
      15.454,
    ),
  },
  {
    id: "hukum5-4",
    badge: "04 • TAMAT & CTA",
    subLabel: "KAWAL BERSAMA",
    headline: "Kawal Sidang Terbuka | Simpan & Bagikan Seri Ini",
    imageFile: "clay-hukum3-4.jpg",
    audioFile: "vo-hukum5-4.mp3",
    audioDurationSec: 16.469,
    durationInFrames: 525, // 17.5s at 30fps
    words: buildEduWordTimings(
      "Tugas kita sekarang adalah mengawal persidangan nanti secara kritis, objektif, dan tetap menjunjung asas praduga tak bersalah. Terima kasih sudah mengikuti seri ini dari Part 1 sampai tamat. Simpan dan bagikan video ini supaya makin banyak yang melek hukum!",
      16.469,
    ),
  },
];

export const TOTAL_HUKUM5_FRAMES = HUKUM5_SEGMENTS.reduce(
  (sum, s) => sum + s.durationInFrames,
  0,
);
