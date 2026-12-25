import type { EduClaySegment, EduWordTiming } from "../components/EduClayScene";

const KEYWORDS = new Set([
  "part",
  "4",
  "5",
  "final",
  "jaksa",
  "makar",
  "sidang",
  "tersangka",
  "pengadilan",
  "penyadapan",
  "diniatkan",
  "melumpuhkan",
  "hak",
  "saksi",
  "ahli",
  "hakim",
  "pengawasan",
  "sadap",
  "aparat",
  "politik",
  "privasi",
  "sipil",
  "follow",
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

export const HUKUM4_SEGMENTS: readonly EduClaySegment[] = [
  {
    id: "hukum4-1",
    badge: "01 • HOOK (PART 4)",
    subLabel: "TANTANGAN SIDANG",
    headline: "Part 4: Kenapa Kasus Ini Nggak Mudah Dibuktikan di Sidang?",
    imageFile: "clay-hukum4-1.jpg",
    audioFile: "vo-hukum4-1.mp3",
    audioDurationSec: 9.883,
    durationInFrames: 315, // 10.5s at 30fps
    words: buildEduWordTimings(
      "Di Part 4 ini, kita bahas sisi yang jarang disorot: sebenarnya, seberapa berat tantangan jaksa untuk membuktikan pasal makar di ruang sidang nanti?",
      9.883,
    ),
  },
  {
    id: "hukum4-2",
    badge: "02 • BEBAN PEMBUKTIAN",
    subLabel: "PROSES PERADILAN",
    headline: "Beban Pembuktian & Hak Pembelaan",
    tableRows: [
      { label: "POIN 1", value: "Niat Khusus (Mens Rea)" },
      { label: "POIN 2", value: "Hubungan Kausal Langsung" },
      { label: "POIN 3", value: "Hak Pembelaan & Saksi Ahli Tersangka" },
    ],
    imageFile: "clay-hukum4-2.jpg",
    audioFile: "vo-hukum4-2.mp3",
    audioDurationSec: 25.47,
    durationInFrames: 783, // 26.1s at 30fps
    words: buildEduWordTimings(
      "Dalam hukum pidana, menetapkan tersangka baru langkah awal. Di pengadilan nanti, jaksa wajib membuktikan hubungan langsung bahwa penyadapan tersebut memang diniatkan untuk melumpuhkan negara, bukan sekadar pelanggaran prosedur atau penyalahgunaan wewenang biasa. Di sisi lain, para tersangka juga punya hak penuh untuk membantah dan menghadirkan saksi ahli.",
      25.47,
    ),
  },
  {
    id: "hukum4-3",
    badge: "03 • DAMPAK KE DEPAN",
    subLabel: "REFORMASI PENGAWASAN",
    headline: "Evaluasi Sistem Pengawasan & Keamanan Data Negara",
    tableRows: [
      { label: "FOKUS 1", value: "Pengawasan Ketat Alat Sadap di Tubuh Aparat" },
      { label: "FOKUS 2", value: "Cegah Penyalahgunaan untuk Politik Praktis" },
    ],
    imageFile: "clay-hukum4-3.jpg",
    audioFile: "vo-hukum4-3.mp3",
    audioDurationSec: 15.836,
    durationInFrames: 495, // 16.5s at 30fps
    words: buildEduWordTimings(
      "Apa pun putusan hakim nanti, kasus ini membuka mata kita soal pentingnya pengawasan ketat terhadap penggunaan alat sadap di tubuh aparat. Jangan sampai teknologi keamanan negara justru disalahgunakan untuk kepentingan politik praktis atau mengancam privasi pejabat negara sekalipun.",
      15.836,
    ),
  },
  {
    id: "hukum4-4",
    badge: "04 • NEXT: PART 5 (FINAL)",
    subLabel: "EPISODE PENUTUP",
    headline: "NEXT: PART 5 (FINAL) — Kesimpulan & Pelajaran Besar Bagi Publik",
    imageFile: "clay-hukum4-4.jpg",
    audioFile: "vo-hukum4-4.mp3",
    audioDurationSec: 12.357,
    durationInFrames: 402, // 13.4s at 30fps
    words: buildEduWordTimings(
      "Di Part 5 sekaligus episode final nanti, kita akan rangkum benang merah dari awal sampai akhir serta apa saja yang wajib kita kawal sebagai masyarakat sipil. Pastikan kamu follow biar nggak ketinggalan episode penutupnya!",
      12.357,
    ),
  },
];

export const TOTAL_HUKUM4_FRAMES = HUKUM4_SEGMENTS.reduce(
  (sum, s) => sum + s.durationInFrames,
  0,
);
