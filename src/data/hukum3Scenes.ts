import type { EduClaySegment, EduWordTiming } from "../components/EduClayScene";

const KEYWORDS = new Set([
  "part",
  "3",
  "tersangka",
  "makar",
  "bukti",
  "penyidik",
  "forensik",
  "digital",
  "penyadapan",
  "aliran",
  "dana",
  "perintah",
  "kesepakatan",
  "etik",
  "internal",
  "disiplin",
  "wewenang",
  "pidana",
  "pengadilan",
  "terbuka",
  "transparansi",
  "persidangan",
  "hakim",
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

export const HUKUM3_SEGMENTS: readonly EduClaySegment[] = [
  {
    id: "hukum3-1",
    badge: "01 • HOOK (PART 3)",
    subLabel: "SERI FINAL",
    headline: "Part 3: Apa Bukti & Langkah Hukum Selanjutnya?",
    imageFile: "clay-hukum3-1.jpg",
    audioFile: "vo-hukum3-1.mp3",
    audioDurationSec: 13.686,
    durationInFrames: 429, // 14.3s at 30fps
    words: buildEduWordTimings(
      "Di Part 3 ini, kita bahas pertanyaan paling krusial: kalau sudah ditetapkan sebagai tersangka dugaan makar, bukti apa saja yang dicari penyidik dan bagaimana proses hukum selanjutnya?",
      13.686,
    ),
  },
  {
    id: "hukum3-2",
    badge: "02 • BARANG BUKTI",
    subLabel: "3 PILAR PEMBUKTIAN",
    headline: "Fokus Pemeriksaan Barang Bukti",
    tableRows: [
      { label: "BUKTI 1", value: "Forensik Digital (Perangkat & Alat Sadap)" },
      { label: "BUKTI 2", value: "Penelusuran Aliran Dana Operasi" },
      { label: "BUKTI 3", value: "Jejak Komunikasi & Perintah Langsung" },
    ],
    imageFile: "clay-hukum3-2.jpg",
    audioFile: "vo-hukum3-2.mp3",
    audioDurationSec: 23.095,
    durationInFrames: 711, // 23.7s at 30fps
    words: buildEduWordTimings(
      "Dalam perkara seperti ini, pembuktian bertumpu pada tiga hal utama. Pertama, jejak forensik digital dari perangkat lunak atau alat penyadapan yang digunakan. Kedua, penelusuran aliran dana untuk membiayai operasi. Ketiga, bukti komunikasi atau perintah langsung yang membuktikan adanya kesepakatan bersama untuk melemahkan pemerintahan.",
      23.095,
    ),
  },
  {
    id: "hukum3-3",
    badge: "03 • DUA JALUR HUKUM",
    subLabel: "ETIK VS PIDANA",
    headline: "Sidang Kode Etik vs Pengadilan Pidana",
    tableRows: [
      { label: "KODE ETIK", value: "Internal — Disiplin & Penyalahgunaan Wewenang" },
      { label: "PIDANA", value: "Pengadilan Umum Terbuka — Uji Unsur Makar" },
    ],
    imageFile: "clay-hukum3-3.jpg",
    audioFile: "vo-hukum3-3.mp3",
    audioDurationSec: 20.274,
    durationInFrames: 627, // 20.9s at 30fps
    words: buildEduWordTimings(
      "Karena kasus ini melibatkan oknum aparat penegak hukum, prosesnya berjalan di dua jalur. Pertama, sidang kode etik profesi secara internal untuk menguji pelanggaran disiplin dan penyalahgunaan wewenang. Kedua, proses peradilan pidana di pengadilan umum yang terbuka untuk membuktikan unsur pasal makarnya secara sah dan meyakinkan.",
      20.274,
    ),
  },
  {
    id: "hukum3-4",
    badge: "04 • PENUTUP SERI",
    subLabel: "TRANSPARANSI PUBLIK",
    headline: "Kawal Transparansi Hukum | Asas Praduga Tak Bersalah",
    imageFile: "clay-hukum3-4.jpg",
    audioFile: "vo-hukum3-4.mp3",
    audioDurationSec: 13.622,
    durationInFrames: 438, // 14.6s at 30fps
    words: buildEduWordTimings(
      "Itulah kenapa transparansi di persidangan nanti sangat penting kita kawal bersama, tanpa mendahului putusan hakim. Dari Part 1 sampai Part 3, bagian mana yang menurutmu paling menarik buat dikritisi? Tulis di komentar ya!",
      13.622,
    ),
  },
];

export const TOTAL_HUKUM3_FRAMES = HUKUM3_SEGMENTS.reduce(
  (sum, s) => sum + s.durationInFrames,
  0,
);
