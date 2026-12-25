import type { ClaySticker } from "../components/EplClayGifVideo";
import type { EduWordTiming } from "../components/EduClayScene";

export type WolverineVfxType =
  | "oil-lamp"
  | "mist"
  | "candle-flicker"
  | "purple-aura"
  | "purple-cracks"
  | "green-spores"
  | "fireflies"
  | "noir-rain"
  | "spotlight"
  | "twilight-split";

export type WolverineScene = {
  readonly id: string;
  readonly sceneNumber: number;
  readonly headerBadge: string;
  readonly headerSubLabel: string;
  readonly headerTitle: string;
  readonly accentColor: string;
  readonly gifFile: string;
  readonly vfxType: WolverineVfxType;
  readonly startSec: number;
  readonly endSec: number;
};

export type WolverineArc2Config = {
  readonly id: string;
  readonly audioFile: string;
  readonly audioDurationSec: number;
  readonly totalFrames: number;
  readonly scenes: readonly WolverineScene[];
  readonly stickers: readonly ClaySticker[];
  readonly words: readonly EduWordTiming[];
};

export const WOLVERINE_ARC2_CLAY: WolverineArc2Config = {
  "id": "WolverineArc2Clay",
  "audioFile": "vo-wolverine-arc2-master.mp3",
  "audioDurationSec": 240.222,
  "totalFrames": 7232,
  "scenes": [
    {
      "id": "w-s1",
      "sceneNumber": 1,
      "headerBadge": "1 / 10 • WOLVERINE ARC 2",
      "headerSubLabel": "SURAT ELIZABETH HOWLETT",
      "headerTitle": "PANGGILAN DARI MASA LALU",
      "accentColor": "#F59E0B",
      "gifFile": "wolverine-arc2/scene01.gif",
      "vfxType": "oil-lamp",
      "startSec": 0,
      "endSec": 28.791
    },
    {
      "id": "w-s2",
      "sceneNumber": 2,
      "headerBadge": "2 / 10 • HOWLETT ESTATE",
      "headerSubLabel": "MIRA MEHTA & MARAUDERS",
      "headerTitle": "JEBAKAN BIOMETRIK & SABRETOOTH",
      "accentColor": "#38BDF8",
      "gifFile": "wolverine-arc2/scene02.gif",
      "vfxType": "mist",
      "startSec": 28.791,
      "endSec": 60.706
    },
    {
      "id": "w-s3",
      "sceneNumber": 3,
      "headerBadge": "3 / 10 • RUMAH MASA KECIL",
      "headerSubLabel": "ARWAH & ELIZABETH TERBORGOL",
      "headerTitle": "TEROR SABRETOOTH DI RUANG TAMU",
      "accentColor": "#EF4444",
      "gifFile": "wolverine-arc2/scene03.gif",
      "vfxType": "candle-flicker",
      "startSec": 60.706,
      "endSec": 91.745
    },
    {
      "id": "w-s4",
      "sceneNumber": 4,
      "headerBadge": "4 / 10 • PLOT TWIST!",
      "headerSubLabel": "JASON WYNGARDE",
      "headerTitle": "BUKAN IBUNYA — ITU MASTERMIND!",
      "accentColor": "#A855F7",
      "gifFile": "wolverine-arc2/scene04.gif",
      "vfxType": "purple-aura",
      "startSec": 91.745,
      "endSec": 126.282
    },
    {
      "id": "w-s5",
      "sceneNumber": 5,
      "headerBadge": "5 / 10 • TRUK ILUSI",
      "headerSubLabel": "PASCA-KRAKOA",
      "headerTitle": "ILUSI DITEBAS, PENYAMARAN BONGKAR",
      "accentColor": "#C084FC",
      "gifFile": "wolverine-arc2/scene05.gif",
      "vfxType": "purple-cracks",
      "startSec": 126.282,
      "endSec": 148.964
    },
    {
      "id": "w-s6",
      "sceneNumber": 6,
      "headerBadge": "6 / 10 • LABIRIN TRAUMA",
      "headerSubLabel": "BERDAMAI DENGAN LUKA LAMA",
      "headerTitle": "LABIRIN RUNTUH, MASTERMIND TEWAS",
      "accentColor": "#10B981",
      "gifFile": "wolverine-arc2/scene06.gif",
      "vfxType": "green-spores",
      "startSec": 148.964,
      "endSec": 168.806
    },
    {
      "id": "w-s7",
      "sceneNumber": 7,
      "headerBadge": "7 / 10 • RAWA LOUISIANA",
      "headerSubLabel": "DONNA ANGELINA ANDIAMO",
      "headerTitle": "TELEPON DARI BOS MAFIA CHICAGO",
      "accentColor": "#FACC15",
      "gifFile": "wolverine-arc2/scene07.gif",
      "vfxType": "fireflies",
      "startSec": 168.806,
      "endSec": 183.966
    },
    {
      "id": "w-s8",
      "sceneNumber": 8,
      "headerBadge": "8 / 10 • PACTUM PACIS",
      "headerSubLabel": "JAS & FEDORA CHICAGO",
      "headerTitle": "SUMPAH BARU: DON LOGAN!",
      "accentColor": "#F97316",
      "gifFile": "wolverine-arc2/scene08.gif",
      "vfxType": "noir-rain",
      "startSec": 183.966,
      "endSec": 205.817
    },
    {
      "id": "w-s9",
      "sceneNumber": 9,
      "headerBadge": "9 / 10 • MARKAS FLANAGAN",
      "headerSubLabel": "TANPA CAKAR • TANPA BUNUH",
      "headerTitle": "UJIAN NYALI DI SARANG MAFIA",
      "accentColor": "#EF4444",
      "gifFile": "wolverine-arc2/scene09.gif",
      "vfxType": "spotlight",
      "startSec": 205.817,
      "endSec": 220.766
    },
    {
      "id": "w-s10",
      "sceneNumber": 10,
      "headerBadge": "10 / 10 • PENUTUP ARC 2",
      "headerSubLabel": "MASTERMIND VS DON LOGAN",
      "headerTitle": "MANA BAGIAN PALING NGENA?",
      "accentColor": "#22C55E",
      "gifFile": "wolverine-arc2/scene10.gif",
      "vfxType": "twilight-split",
      "startSec": 220.766,
      "endSec": 241.055
    }
  ],
  "stickers": [
    {
      "id": "w-st1",
      "emoji": "✉️",
      "title": "SURAT ELIZABETH HOWLETT",
      "subtitle": "AROMA MENDIANG IBU LOGAN!",
      "bg": "#D97706",
      "textColor": "#FFFFFF",
      "startSec": 4,
      "endSec": 28.54,
      "position": "top-right",
      "rotateDeg": 3
    },
    {
      "id": "w-st2",
      "emoji": "🧬",
      "title": "BIOMETRIK DICURI • SABRETOOTH!",
      "subtitle": "MIRA MEHTA & MARAUDERS MENYERGAP",
      "bg": "#0284C7",
      "textColor": "#FFFFFF",
      "startSec": 32.79,
      "endSec": 60.46,
      "position": "left",
      "rotateDeg": -3
    },
    {
      "id": "w-st3",
      "emoji": "⛓️",
      "title": "ELIZABETH TERBORGOL!",
      "subtitle": "SABRETOOTH MENJULANG DI ATASNYA",
      "bg": "#DC2626",
      "textColor": "#FFFFFF",
      "startSec": 66.71,
      "endSec": 91.5,
      "position": "top-right",
      "rotateDeg": 3
    },
    {
      "id": "w-st4",
      "emoji": "🎭",
      "title": "PLOT TWIST: MASTERMIND!",
      "subtitle": "BUKAN IBUNYA — JASON WYNGARDE!",
      "bg": "#9333EA",
      "textColor": "#FFFFFF",
      "startSec": 120.78,
      "endSec": 126.03,
      "position": "left",
      "rotateDeg": -3
    },
    {
      "id": "w-st5",
      "emoji": "💥",
      "title": "ILUSI DITEBAS!",
      "subtitle": "KEKUATAN BARU PASCA-KRAKOA",
      "bg": "#A855F7",
      "textColor": "#FFFFFF",
      "startSec": 130.28,
      "endSec": 148.71,
      "position": "top-right",
      "rotateDeg": 3
    },
    {
      "id": "w-st6",
      "emoji": "🌿",
      "title": "LABIRIN TRAUMA RUNTUH!",
      "subtitle": "MASTERMIND TEWAS DI DUNIA NYATA",
      "bg": "#059669",
      "textColor": "#FFFFFF",
      "startSec": 152.96,
      "endSec": 168.56,
      "position": "left",
      "rotateDeg": -2
    },
    {
      "id": "w-st7",
      "emoji": "📞",
      "title": "DONNA ANGELINA ANDIAMO",
      "subtitle": "BOS MAFIA CHICAGO • UTANG SEABAD",
      "bg": "#CA8A04",
      "textColor": "#FFFFFF",
      "startSec": 170.81,
      "endSec": 183.72,
      "position": "top-right",
      "rotateDeg": 3
    },
    {
      "id": "w-st8",
      "emoji": "🎩",
      "title": "SUMPAH: DON LOGAN!",
      "subtitle": "PACTUM PACIS • JAS & FEDORA",
      "bg": "#EA580C",
      "textColor": "#FFFFFF",
      "startSec": 187.97,
      "endSec": 205.57,
      "position": "left",
      "rotateDeg": -3
    },
    {
      "id": "w-st9",
      "emoji": "🥊",
      "title": "TANPA CAKAR • TANPA BUNUH!",
      "subtitle": "TAHAN PELURU & PENYEMBUR API!",
      "bg": "#DC2626",
      "textColor": "#FFFFFF",
      "startSec": 206.82,
      "endSec": 220.52,
      "position": "top-right",
      "rotateDeg": 3
    },
    {
      "id": "w-st10",
      "emoji": "💬",
      "title": "MASTERMIND ATAU DON LOGAN?",
      "subtitle": "TULIS BAGIAN PALING NGENA DI BAWAH!",
      "bg": "#22C55E",
      "textColor": "#052E16",
      "startSec": 234.25,
      "endSec": 240.91,
      "position": "bottom-center",
      "rotateDeg": 2
    }
  ],
  "words": [
    {
      "text": "Kalau",
      "startSec": 0.133,
      "endSec": 0.486
    },
    {
      "text": "di",
      "startSec": 0.486,
      "endSec": 0.641
    },
    {
      "text": "Arc",
      "startSec": 0.641,
      "endSec": 0.852,
      "isKeyword": true
    },
    {
      "text": "1",
      "startSec": 0.852,
      "endSec": 1.416
    },
    {
      "text": "Logan",
      "startSec": 1.416,
      "endSec": 1.768,
      "isKeyword": true
    },
    {
      "text": "baru",
      "startSec": 1.768,
      "endSec": 2.05
    },
    {
      "text": "mulai",
      "startSec": 2.05,
      "endSec": 2.403
    },
    {
      "text": "berurusan",
      "startSec": 2.403,
      "endSec": 3.037
    },
    {
      "text": "sama",
      "startSec": 3.037,
      "endSec": 3.319
    },
    {
      "text": "logam",
      "startSec": 3.319,
      "endSec": 3.671
    },
    {
      "text": "purba",
      "startSec": 3.671,
      "endSec": 4.023
    },
    {
      "text": "dan",
      "startSec": 4.023,
      "endSec": 4.235
    },
    {
      "text": "mutan",
      "startSec": 4.235,
      "endSec": 4.587
    },
    {
      "text": "terkutuk,",
      "startSec": 4.587,
      "endSec": 5.313
    },
    {
      "text": "masuk",
      "startSec": 5.313,
      "endSec": 5.665
    },
    {
      "text": "ke",
      "startSec": 5.665,
      "endSec": 5.82
    },
    {
      "text": "Arc",
      "startSec": 5.82,
      "endSec": 6.032,
      "isKeyword": true
    },
    {
      "text": "2",
      "startSec": 6.032,
      "endSec": 6.596
    },
    {
      "text": "di",
      "startSec": 6.596,
      "endSec": 6.751
    },
    {
      "text": "Wolverine",
      "startSec": 6.751,
      "endSec": 7.385,
      "isKeyword": true
    },
    {
      "text": "2024",
      "startSec": 7.385,
      "endSec": 7.949
    },
    {
      "text": "ceritanya",
      "startSec": 7.949,
      "endSec": 8.583
    },
    {
      "text": "geser",
      "startSec": 8.583,
      "endSec": 8.935
    },
    {
      "text": "ke",
      "startSec": 8.935,
      "endSec": 9.09
    },
    {
      "text": "urusan",
      "startSec": 9.09,
      "endSec": 9.513
    },
    {
      "text": "yang",
      "startSec": 9.513,
      "endSec": 9.795
    },
    {
      "text": "jauh",
      "startSec": 9.795,
      "endSec": 10.077
    },
    {
      "text": "lebih",
      "startSec": 10.077,
      "endSec": 10.429
    },
    {
      "text": "personal",
      "startSec": 10.429,
      "endSec": 10.993
    },
    {
      "text": "dan",
      "startSec": 10.993,
      "endSec": 11.204
    },
    {
      "text": "bikin",
      "startSec": 11.204,
      "endSec": 11.557
    },
    {
      "text": "kepala",
      "startSec": 11.557,
      "endSec": 11.98
    },
    {
      "text": "panas:",
      "startSec": 11.98,
      "endSec": 12.494
    },
    {
      "text": "trauma",
      "startSec": 12.494,
      "endSec": 12.917
    },
    {
      "text": "masa",
      "startSec": 12.917,
      "endSec": 13.199
    },
    {
      "text": "lalu,",
      "startSec": 13.199,
      "endSec": 13.643
    },
    {
      "text": "manipulasi",
      "startSec": 13.643,
      "endSec": 14.347
    },
    {
      "text": "pikiran,",
      "startSec": 14.347,
      "endSec": 15.003
    },
    {
      "text": "sampai",
      "startSec": 15.003,
      "endSec": 15.426
    },
    {
      "text": "nyamar",
      "startSec": 15.426,
      "endSec": 15.848
    },
    {
      "text": "jadi",
      "startSec": 15.848,
      "endSec": 16.13
    },
    {
      "text": "bos",
      "startSec": 16.13,
      "endSec": 16.342
    },
    {
      "text": "mafia",
      "startSec": 16.342,
      "endSec": 16.694,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 16.694,
      "endSec": 16.849
    },
    {
      "text": "Chicago.",
      "startSec": 16.849,
      "endSec": 17.469,
      "isKeyword": true
    },
    {
      "text": "Semuanya",
      "startSec": 17.94,
      "endSec": 18.452
    },
    {
      "text": "bermula",
      "startSec": 18.452,
      "endSec": 18.9
    },
    {
      "text": "dari",
      "startSec": 18.9,
      "endSec": 19.156
    },
    {
      "text": "satu",
      "startSec": 19.156,
      "endSec": 19.412
    },
    {
      "text": "hal",
      "startSec": 19.412,
      "endSec": 19.604
    },
    {
      "text": "yang",
      "startSec": 19.604,
      "endSec": 19.86
    },
    {
      "text": "nggak",
      "startSec": 19.86,
      "endSec": 20.18
    },
    {
      "text": "mungkin",
      "startSec": 20.18,
      "endSec": 20.628
    },
    {
      "text": "diabaikan",
      "startSec": 20.628,
      "endSec": 21.204
    },
    {
      "text": "Logan,",
      "startSec": 21.204,
      "endSec": 21.671,
      "isKeyword": true
    },
    {
      "text": "surat",
      "startSec": 21.671,
      "endSec": 21.991
    },
    {
      "text": "dengan",
      "startSec": 21.991,
      "endSec": 22.375
    },
    {
      "text": "aroma",
      "startSec": 22.375,
      "endSec": 22.695
    },
    {
      "text": "yang",
      "startSec": 22.695,
      "endSec": 22.951
    },
    {
      "text": "persis",
      "startSec": 22.951,
      "endSec": 23.335
    },
    {
      "text": "kayak",
      "startSec": 23.335,
      "endSec": 23.655
    },
    {
      "text": "mendiang",
      "startSec": 23.655,
      "endSec": 24.167
    },
    {
      "text": "ibunya,",
      "startSec": 24.167,
      "endSec": 24.698
    },
    {
      "text": "Elizabeth",
      "startSec": 24.698,
      "endSec": 25.274,
      "isKeyword": true
    },
    {
      "text": "Howlett,",
      "startSec": 25.274,
      "endSec": 25.869,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 25.869,
      "endSec": 26.125
    },
    {
      "text": "manggil",
      "startSec": 26.125,
      "endSec": 26.573
    },
    {
      "text": "dia",
      "startSec": 26.573,
      "endSec": 26.765
    },
    {
      "text": "balik",
      "startSec": 26.765,
      "endSec": 27.085
    },
    {
      "text": "ke",
      "startSec": 27.085,
      "endSec": 27.226
    },
    {
      "text": "Howlett",
      "startSec": 27.226,
      "endSec": 27.674,
      "isKeyword": true
    },
    {
      "text": "Estate.",
      "startSec": 27.674,
      "endSec": 28.173
    },
    {
      "text": "Meski",
      "startSec": 28.791,
      "endSec": 29.101
    },
    {
      "text": "Logan",
      "startSec": 29.101,
      "endSec": 29.41,
      "isKeyword": true
    },
    {
      "text": "udah",
      "startSec": 29.41,
      "endSec": 29.658
    },
    {
      "text": "nyadar",
      "startSec": 29.658,
      "endSec": 30.029
    },
    {
      "text": "kalau",
      "startSec": 30.029,
      "endSec": 30.338
    },
    {
      "text": "surat",
      "startSec": 30.338,
      "endSec": 30.648
    },
    {
      "text": "ini",
      "startSec": 30.648,
      "endSec": 30.833
    },
    {
      "text": "baunya",
      "startSec": 30.833,
      "endSec": 31.205
    },
    {
      "text": "jebakan",
      "startSec": 31.205,
      "endSec": 31.638
    },
    {
      "text": "banget,",
      "startSec": 31.638,
      "endSec": 32.151
    },
    {
      "text": "dia",
      "startSec": 32.151,
      "endSec": 32.337
    },
    {
      "text": "tetep",
      "startSec": 32.337,
      "endSec": 32.647
    },
    {
      "text": "jalan.",
      "startSec": 32.647,
      "endSec": 33.067
    },
    {
      "text": "Di",
      "startSec": 33.642,
      "endSec": 33.788
    },
    {
      "text": "luar",
      "startSec": 33.788,
      "endSec": 34.053
    },
    {
      "text": "bar,",
      "startSec": 34.053,
      "endSec": 34.404
    },
    {
      "text": "dia",
      "startSec": 34.404,
      "endSec": 34.602
    },
    {
      "text": "dihadapi",
      "startSec": 34.602,
      "endSec": 35.132
    },
    {
      "text": "pasukan",
      "startSec": 35.132,
      "endSec": 35.596
    },
    {
      "text": "Department",
      "startSec": 35.596,
      "endSec": 36.258
    },
    {
      "text": "H",
      "startSec": 36.258,
      "endSec": 36.404
    },
    {
      "text": "tanpa",
      "startSec": 36.404,
      "endSec": 36.735
    },
    {
      "text": "ngeluarin",
      "startSec": 36.735,
      "endSec": 37.331
    },
    {
      "text": "cakar,",
      "startSec": 37.331,
      "endSec": 37.814,
      "isKeyword": true
    },
    {
      "text": "lalu",
      "startSec": 37.814,
      "endSec": 38.079
    },
    {
      "text": "ketemu",
      "startSec": 38.079,
      "endSec": 38.476
    },
    {
      "text": "Inspector",
      "startSec": 38.476,
      "endSec": 39.072
    },
    {
      "text": "Mira",
      "startSec": 39.072,
      "endSec": 39.337
    },
    {
      "text": "Mehta,",
      "startSec": 39.337,
      "endSec": 39.82,
      "isKeyword": true
    },
    {
      "text": "agen",
      "startSec": 39.82,
      "endSec": 40.085
    },
    {
      "text": "wanita",
      "startSec": 40.085,
      "endSec": 40.483
    },
    {
      "text": "yang",
      "startSec": 40.483,
      "endSec": 40.747
    },
    {
      "text": "dulu",
      "startSec": 40.747,
      "endSec": 41.012
    },
    {
      "text": "sempat",
      "startSec": 41.012,
      "endSec": 41.41
    },
    {
      "text": "dibiarin",
      "startSec": 41.41,
      "endSec": 41.939
    },
    {
      "text": "hidup",
      "startSec": 41.939,
      "endSec": 42.27
    },
    {
      "text": "dan",
      "startSec": 42.27,
      "endSec": 42.469
    },
    {
      "text": "sekarang",
      "startSec": 42.469,
      "endSec": 42.999
    },
    {
      "text": "naik",
      "startSec": 42.999,
      "endSec": 43.264
    },
    {
      "text": "pangkat.",
      "startSec": 43.264,
      "endSec": 43.846
    },
    {
      "text": "Pas",
      "startSec": 44.389,
      "endSec": 44.578
    },
    {
      "text": "mereka",
      "startSec": 44.578,
      "endSec": 44.954
    },
    {
      "text": "salaman",
      "startSec": 44.954,
      "endSec": 45.394
    },
    {
      "text": "di",
      "startSec": 45.394,
      "endSec": 45.532
    },
    {
      "text": "depan",
      "startSec": 45.532,
      "endSec": 45.845
    },
    {
      "text": "umum,",
      "startSec": 45.845,
      "endSec": 46.241
    },
    {
      "text": "Mehta",
      "startSec": 46.241,
      "endSec": 46.555,
      "isKeyword": true
    },
    {
      "text": "diam-diam",
      "startSec": 46.555,
      "endSec": 47.057
    },
    {
      "text": "nyuri",
      "startSec": 47.057,
      "endSec": 47.371
    },
    {
      "text": "data",
      "startSec": 47.371,
      "endSec": 47.622
    },
    {
      "text": "biometrik",
      "startSec": 47.622,
      "endSec": 48.187,
      "isKeyword": true
    },
    {
      "text": "Logan.",
      "startSec": 48.187,
      "endSec": 48.613,
      "isKeyword": true
    },
    {
      "text": "Begitu",
      "startSec": 49.169,
      "endSec": 49.56
    },
    {
      "text": "nyampe",
      "startSec": 49.56,
      "endSec": 49.951
    },
    {
      "text": "Howlett",
      "startSec": 49.951,
      "endSec": 50.406,
      "isKeyword": true
    },
    {
      "text": "Estate",
      "startSec": 50.406,
      "endSec": 50.797
    },
    {
      "text": "yang",
      "startSec": 50.797,
      "endSec": 51.057
    },
    {
      "text": "udah",
      "startSec": 51.057,
      "endSec": 51.318
    },
    {
      "text": "terbengkalai,",
      "startSec": 51.318,
      "endSec": 52.248
    },
    {
      "text": "Logan",
      "startSec": 52.248,
      "endSec": 52.574,
      "isKeyword": true
    },
    {
      "text": "disergap",
      "startSec": 52.574,
      "endSec": 53.095
    },
    {
      "text": "anggota",
      "startSec": 53.095,
      "endSec": 53.55
    },
    {
      "text": "asli",
      "startSec": 53.55,
      "endSec": 53.811
    },
    {
      "text": "Marauders",
      "startSec": 53.811,
      "endSec": 54.397,
      "isKeyword": true
    },
    {
      "text": "kayak",
      "startSec": 54.397,
      "endSec": 54.722
    },
    {
      "text": "Harpoon",
      "startSec": 54.722,
      "endSec": 55.178
    },
    {
      "text": "sama",
      "startSec": 55.178,
      "endSec": 55.438
    },
    {
      "text": "Vertigo,",
      "startSec": 55.438,
      "endSec": 56.044
    },
    {
      "text": "terus",
      "startSec": 56.044,
      "endSec": 56.369
    },
    {
      "text": "nyium",
      "startSec": 56.369,
      "endSec": 56.695
    },
    {
      "text": "aroma",
      "startSec": 56.695,
      "endSec": 57.02
    },
    {
      "text": "musuh",
      "startSec": 57.02,
      "endSec": 57.346
    },
    {
      "text": "bebuyutan",
      "startSec": 57.346,
      "endSec": 57.931
    },
    {
      "text": "yang",
      "startSec": 57.931,
      "endSec": 58.192
    },
    {
      "text": "mestinya",
      "startSec": 58.192,
      "endSec": 58.713
    },
    {
      "text": "udah",
      "startSec": 58.713,
      "endSec": 58.973
    },
    {
      "text": "mati:",
      "startSec": 58.973,
      "endSec": 59.383
    },
    {
      "text": "Sabretooth.",
      "startSec": 59.383,
      "endSec": 60.151,
      "isKeyword": true
    },
    {
      "text": "Masuk",
      "startSec": 60.706,
      "endSec": 60.991
    },
    {
      "text": "ke",
      "startSec": 60.991,
      "endSec": 61.117
    },
    {
      "text": "dalem",
      "startSec": 61.117,
      "endSec": 61.402
    },
    {
      "text": "rumah",
      "startSec": 61.402,
      "endSec": 61.687
    },
    {
      "text": "masa",
      "startSec": 61.687,
      "endSec": 61.915
    },
    {
      "text": "kecilnya,",
      "startSec": 61.915,
      "endSec": 62.503
    },
    {
      "text": "suasananya",
      "startSec": 62.503,
      "endSec": 63.073
    },
    {
      "text": "makin",
      "startSec": 63.073,
      "endSec": 63.358
    },
    {
      "text": "nggak",
      "startSec": 63.358,
      "endSec": 63.644
    },
    {
      "text": "beres.",
      "startSec": 63.644,
      "endSec": 64.031
    },
    {
      "text": "Logan",
      "startSec": 64.424,
      "endSec": 64.734,
      "isKeyword": true
    },
    {
      "text": "diserang",
      "startSec": 64.734,
      "endSec": 65.228
    },
    {
      "text": "cowok",
      "startSec": 65.228,
      "endSec": 65.538
    },
    {
      "text": "dari",
      "startSec": 65.538,
      "endSec": 65.785
    },
    {
      "text": "bar",
      "startSec": 65.785,
      "endSec": 65.971
    },
    {
      "text": "tadi",
      "startSec": 65.971,
      "endSec": 66.218
    },
    {
      "text": "yang",
      "startSec": 66.218,
      "endSec": 66.465
    },
    {
      "text": "dipaksa",
      "startSec": 66.465,
      "endSec": 66.898
    },
    {
      "text": "Sabretooth",
      "startSec": 66.898,
      "endSec": 67.517,
      "isKeyword": true
    },
    {
      "text": "karena",
      "startSec": 67.517,
      "endSec": 67.888
    },
    {
      "text": "adiknya",
      "startSec": 67.888,
      "endSec": 68.321
    },
    {
      "text": "diculik,",
      "startSec": 68.321,
      "endSec": 68.896
    },
    {
      "text": "dan",
      "startSec": 68.896,
      "endSec": 69.082
    },
    {
      "text": "adiknya",
      "startSec": 69.082,
      "endSec": 69.515
    },
    {
      "text": "ditemuin",
      "startSec": 69.515,
      "endSec": 70.01
    },
    {
      "text": "tewas",
      "startSec": 70.01,
      "endSec": 70.319
    },
    {
      "text": "mengenaskan",
      "startSec": 70.319,
      "endSec": 70.999
    },
    {
      "text": "pakai",
      "startSec": 70.999,
      "endSec": 71.309
    },
    {
      "text": "gaun",
      "startSec": 71.309,
      "endSec": 71.556
    },
    {
      "text": "hijau",
      "startSec": 71.556,
      "endSec": 71.865
    },
    {
      "text": "ibu",
      "startSec": 71.865,
      "endSec": 72.051
    },
    {
      "text": "Logan.",
      "startSec": 72.051,
      "endSec": 72.471,
      "isKeyword": true
    },
    {
      "text": "Arwah",
      "startSec": 73.146,
      "endSec": 73.492
    },
    {
      "text": "John",
      "startSec": 73.492,
      "endSec": 73.769
    },
    {
      "text": "Howlett",
      "startSec": 73.769,
      "endSec": 74.254,
      "isKeyword": true
    },
    {
      "text": "sama",
      "startSec": 74.254,
      "endSec": 74.531
    },
    {
      "text": "Thomas",
      "startSec": 74.531,
      "endSec": 74.946
    },
    {
      "text": "Logan",
      "startSec": 74.946,
      "endSec": 75.292,
      "isKeyword": true
    },
    {
      "text": "ikut",
      "startSec": 75.292,
      "endSec": 75.569
    },
    {
      "text": "muncul",
      "startSec": 75.569,
      "endSec": 75.985
    },
    {
      "text": "nyedot",
      "startSec": 75.985,
      "endSec": 76.4
    },
    {
      "text": "nyawa",
      "startSec": 76.4,
      "endSec": 76.746
    },
    {
      "text": "Logan,",
      "startSec": 76.746,
      "endSec": 77.252,
      "isKeyword": true
    },
    {
      "text": "sampai",
      "startSec": 77.252,
      "endSec": 77.667
    },
    {
      "text": "terdengar",
      "startSec": 77.667,
      "endSec": 78.29
    },
    {
      "text": "suara",
      "startSec": 78.29,
      "endSec": 78.636
    },
    {
      "text": "cewek",
      "startSec": 78.636,
      "endSec": 78.982
    },
    {
      "text": "yang",
      "startSec": 78.982,
      "endSec": 79.259
    },
    {
      "text": "mohon",
      "startSec": 79.259,
      "endSec": 79.605
    },
    {
      "text": "belas",
      "startSec": 79.605,
      "endSec": 79.952
    },
    {
      "text": "kasihan",
      "startSec": 79.952,
      "endSec": 80.436
    },
    {
      "text": "buat",
      "startSec": 80.436,
      "endSec": 80.713
    },
    {
      "text": "anak",
      "startSec": 80.713,
      "endSec": 80.99
    },
    {
      "text": "laki-lakinya",
      "startSec": 80.99,
      "endSec": 81.752
    },
    {
      "text": "yang",
      "startSec": 81.752,
      "endSec": 82.028
    },
    {
      "text": "masih",
      "startSec": 82.028,
      "endSec": 82.375
    },
    {
      "text": "hidup.",
      "startSec": 82.375,
      "endSec": 82.845
    },
    {
      "text": "Pas",
      "startSec": 83.221,
      "endSec": 83.383
    },
    {
      "text": "pintu",
      "startSec": 83.383,
      "endSec": 83.654
    },
    {
      "text": "didobrak,",
      "startSec": 83.654,
      "endSec": 84.21
    },
    {
      "text": "Elizabeth",
      "startSec": 84.21,
      "endSec": 84.697,
      "isKeyword": true
    },
    {
      "text": "Howlett",
      "startSec": 84.697,
      "endSec": 85.075,
      "isKeyword": true
    },
    {
      "text": "kelihatan",
      "startSec": 85.075,
      "endSec": 85.562
    },
    {
      "text": "terborgol",
      "startSec": 85.562,
      "endSec": 86.048,
      "isKeyword": true
    },
    {
      "text": "dalam",
      "startSec": 86.048,
      "endSec": 86.318
    },
    {
      "text": "kondisi",
      "startSec": 86.318,
      "endSec": 86.697
    },
    {
      "text": "hidup.",
      "startSec": 86.697,
      "endSec": 87.064
    },
    {
      "text": "Lampu",
      "startSec": 87.064,
      "endSec": 87.334
    },
    {
      "text": "sempet",
      "startSec": 87.334,
      "endSec": 87.659
    },
    {
      "text": "mati",
      "startSec": 87.659,
      "endSec": 87.875
    },
    {
      "text": "nyala,",
      "startSec": 87.875,
      "endSec": 88.269
    },
    {
      "text": "dan",
      "startSec": 88.269,
      "endSec": 88.432
    },
    {
      "text": "pas",
      "startSec": 88.432,
      "endSec": 88.594
    },
    {
      "text": "nyala",
      "startSec": 88.594,
      "endSec": 88.864
    },
    {
      "text": "lagi,",
      "startSec": 88.864,
      "endSec": 89.204
    },
    {
      "text": "Sabretooth",
      "startSec": 89.204,
      "endSec": 89.745,
      "isKeyword": true
    },
    {
      "text": "udah",
      "startSec": 89.745,
      "endSec": 89.961
    },
    {
      "text": "berdiri",
      "startSec": 89.961,
      "endSec": 90.34
    },
    {
      "text": "menjulang",
      "startSec": 90.34,
      "endSec": 90.826
    },
    {
      "text": "di",
      "startSec": 90.826,
      "endSec": 90.945
    },
    {
      "text": "atas",
      "startSec": 90.945,
      "endSec": 91.161
    },
    {
      "text": "Elizabeth.",
      "startSec": 91.161,
      "endSec": 91.745,
      "isKeyword": true
    },
    {
      "text": "Pertarungan",
      "startSec": 91.745,
      "endSec": 92.499
    },
    {
      "text": "brutal",
      "startSec": 92.499,
      "endSec": 92.911
    },
    {
      "text": "pecah",
      "startSec": 92.911,
      "endSec": 93.254
    },
    {
      "text": "di",
      "startSec": 93.254,
      "endSec": 93.405
    },
    {
      "text": "seluruh",
      "startSec": 93.405,
      "endSec": 93.885
    },
    {
      "text": "penjuru",
      "startSec": 93.885,
      "endSec": 94.365
    },
    {
      "text": "rumah",
      "startSec": 94.365,
      "endSec": 94.708
    },
    {
      "text": "sampai",
      "startSec": 94.708,
      "endSec": 95.12
    },
    {
      "text": "ke",
      "startSec": 95.12,
      "endSec": 95.27
    },
    {
      "text": "kamar",
      "startSec": 95.27,
      "endSec": 95.613
    },
    {
      "text": "tempat",
      "startSec": 95.613,
      "endSec": 96.025
    },
    {
      "text": "ibunya",
      "startSec": 96.025,
      "endSec": 96.437
    },
    {
      "text": "dulu",
      "startSec": 96.437,
      "endSec": 96.711
    },
    {
      "text": "bunuh",
      "startSec": 96.711,
      "endSec": 97.054
    },
    {
      "text": "diri.",
      "startSec": 97.054,
      "endSec": 97.452
    },
    {
      "text": "Sadar",
      "startSec": 98.468,
      "endSec": 98.789
    },
    {
      "text": "ada",
      "startSec": 98.789,
      "endSec": 98.982
    },
    {
      "text": "kekuatan",
      "startSec": 98.982,
      "endSec": 99.497
    },
    {
      "text": "aneh",
      "startSec": 99.497,
      "endSec": 99.754
    },
    {
      "text": "yang",
      "startSec": 99.754,
      "endSec": 100.011
    },
    {
      "text": "terus",
      "startSec": 100.011,
      "endSec": 100.333
    },
    {
      "text": "ngungkit",
      "startSec": 100.333,
      "endSec": 100.848
    },
    {
      "text": "trauma",
      "startSec": 100.848,
      "endSec": 101.233
    },
    {
      "text": "masa",
      "startSec": 101.233,
      "endSec": 101.491
    },
    {
      "text": "kecilnya,",
      "startSec": 101.491,
      "endSec": 102.153
    },
    {
      "text": "Logan",
      "startSec": 102.153,
      "endSec": 102.475,
      "isKeyword": true
    },
    {
      "text": "berhenti",
      "startSec": 102.475,
      "endSec": 102.989
    },
    {
      "text": "nyembunyiin",
      "startSec": 102.989,
      "endSec": 103.697
    },
    {
      "text": "sisi",
      "startSec": 103.697,
      "endSec": 103.954
    },
    {
      "text": "liarnya",
      "startSec": 103.954,
      "endSec": 104.404
    },
    {
      "text": "di",
      "startSec": 104.404,
      "endSec": 104.546
    },
    {
      "text": "depan",
      "startSec": 104.546,
      "endSec": 104.868
    },
    {
      "text": "ibunya",
      "startSec": 104.868,
      "endSec": 105.253
    },
    {
      "text": "dan",
      "startSec": 105.253,
      "endSec": 105.446
    },
    {
      "text": "ngehajar",
      "startSec": 105.446,
      "endSec": 105.961
    },
    {
      "text": "Sabretooth",
      "startSec": 105.961,
      "endSec": 106.604,
      "isKeyword": true
    },
    {
      "text": "habis-habisan.",
      "startSec": 106.604,
      "endSec": 107.492
    },
    {
      "text": "Penuh",
      "startSec": 108.423,
      "endSec": 108.774
    },
    {
      "text": "darah,",
      "startSec": 108.774,
      "endSec": 109.286
    },
    {
      "text": "Logan",
      "startSec": 109.286,
      "endSec": 109.637,
      "isKeyword": true
    },
    {
      "text": "minta",
      "startSec": 109.637,
      "endSec": 109.988
    },
    {
      "text": "maaf",
      "startSec": 109.988,
      "endSec": 110.269
    },
    {
      "text": "karena",
      "startSec": 110.269,
      "endSec": 110.691
    },
    {
      "text": "tetep",
      "startSec": 110.691,
      "endSec": 111.042
    },
    {
      "text": "jadi",
      "startSec": 111.042,
      "endSec": 111.322
    },
    {
      "text": "'monster',",
      "startSec": 111.322,
      "endSec": 111.975,
      "isKeyword": true
    },
    {
      "text": "tapi",
      "startSec": 111.975,
      "endSec": 112.256
    },
    {
      "text": "Elizabeth",
      "startSec": 112.256,
      "endSec": 112.888,
      "isKeyword": true
    },
    {
      "text": "meluk",
      "startSec": 112.888,
      "endSec": 113.239
    },
    {
      "text": "dan",
      "startSec": 113.239,
      "endSec": 113.45
    },
    {
      "text": "nenangin",
      "startSec": 113.45,
      "endSec": 114.011
    },
    {
      "text": "dia",
      "startSec": 114.011,
      "endSec": 114.222
    },
    {
      "text": "sampai",
      "startSec": 114.222,
      "endSec": 114.643
    },
    {
      "text": "Logan",
      "startSec": 114.643,
      "endSec": 114.994,
      "isKeyword": true
    },
    {
      "text": "nangis",
      "startSec": 114.994,
      "endSec": 115.416
    },
    {
      "text": "sejadi-jadinya.",
      "startSec": 115.416,
      "endSec": 116.455
    },
    {
      "text": "Eh,",
      "startSec": 117.206,
      "endSec": 117.557
    },
    {
      "text": "ternyata",
      "startSec": 117.557,
      "endSec": 118.182
    },
    {
      "text": "ada",
      "startSec": 118.182,
      "endSec": 118.416
    },
    {
      "text": "twist",
      "startSec": 118.416,
      "endSec": 118.807,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 118.807,
      "endSec": 118.979
    },
    {
      "text": "akhir",
      "startSec": 118.979,
      "endSec": 119.369
    },
    {
      "text": "halaman:",
      "startSec": 119.369,
      "endSec": 120.095
    },
    {
      "text": "yang",
      "startSec": 120.095,
      "endSec": 120.408
    },
    {
      "text": "meluk",
      "startSec": 120.408,
      "endSec": 120.798
    },
    {
      "text": "Logan",
      "startSec": 120.798,
      "endSec": 121.189,
      "isKeyword": true
    },
    {
      "text": "itu",
      "startSec": 121.189,
      "endSec": 121.423
    },
    {
      "text": "bukan",
      "startSec": 121.423,
      "endSec": 121.813
    },
    {
      "text": "ibunya,",
      "startSec": 121.813,
      "endSec": 122.462
    },
    {
      "text": "melainkan",
      "startSec": 122.462,
      "endSec": 123.164
    },
    {
      "text": "Mastermind",
      "startSec": 123.164,
      "endSec": 123.945,
      "isKeyword": true
    },
    {
      "text": "alias",
      "startSec": 123.945,
      "endSec": 124.336
    },
    {
      "text": "Jason",
      "startSec": 124.336,
      "endSec": 124.726
    },
    {
      "text": "Wyngarde!",
      "startSec": 124.726,
      "endSec": 125.492
    },
    {
      "text": "Pas",
      "startSec": 126.282,
      "endSec": 126.455
    },
    {
      "text": "Logan",
      "startSec": 126.455,
      "endSec": 126.743,
      "isKeyword": true
    },
    {
      "text": "ngebawa",
      "startSec": 126.743,
      "endSec": 127.147
    },
    {
      "text": "'Elizabeth'",
      "startSec": 127.147,
      "endSec": 127.667,
      "isKeyword": true
    },
    {
      "text": "kabur",
      "startSec": 127.667,
      "endSec": 127.955
    },
    {
      "text": "pakai",
      "startSec": 127.955,
      "endSec": 128.244
    },
    {
      "text": "truk,",
      "startSec": 128.244,
      "endSec": 128.607
    },
    {
      "text": "dia",
      "startSec": 128.607,
      "endSec": 128.78
    },
    {
      "text": "mulai",
      "startSec": 128.78,
      "endSec": 129.069
    },
    {
      "text": "ngerasa",
      "startSec": 129.069,
      "endSec": 129.473
    },
    {
      "text": "ada",
      "startSec": 129.473,
      "endSec": 129.646
    },
    {
      "text": "yang",
      "startSec": 129.646,
      "endSec": 129.877
    },
    {
      "text": "janggal.",
      "startSec": 129.877,
      "endSec": 130.385
    },
    {
      "text": "Dia",
      "startSec": 131.064,
      "endSec": 131.248
    },
    {
      "text": "keceplosan",
      "startSec": 131.248,
      "endSec": 131.862
    },
    {
      "text": "nyebut",
      "startSec": 131.862,
      "endSec": 132.231
    },
    {
      "text": "'X-Men'",
      "startSec": 132.231,
      "endSec": 132.476,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 132.476,
      "endSec": 132.661
    },
    {
      "text": "mereka",
      "startSec": 132.661,
      "endSec": 133.029
    },
    {
      "text": "ngelewatin",
      "startSec": 133.029,
      "endSec": 133.643
    },
    {
      "text": "buldoser",
      "startSec": 133.643,
      "endSec": 134.135
    },
    {
      "text": "sama",
      "startSec": 134.135,
      "endSec": 134.38
    },
    {
      "text": "pejalan",
      "startSec": 134.38,
      "endSec": 134.81
    },
    {
      "text": "kaki",
      "startSec": 134.81,
      "endSec": 135.056
    },
    {
      "text": "yang",
      "startSec": 135.056,
      "endSec": 135.302
    },
    {
      "text": "sama",
      "startSec": 135.302,
      "endSec": 135.547
    },
    {
      "text": "dua",
      "startSec": 135.547,
      "endSec": 135.732
    },
    {
      "text": "kali.",
      "startSec": 135.732,
      "endSec": 136.088
    },
    {
      "text": "Begitu",
      "startSec": 136.884,
      "endSec": 137.271
    },
    {
      "text": "ilusinya",
      "startSec": 137.271,
      "endSec": 137.788
    },
    {
      "text": "ditebas,",
      "startSec": 137.788,
      "endSec": 138.389
    },
    {
      "text": "ketahuanlah",
      "startSec": 138.389,
      "endSec": 139.099
    },
    {
      "text": "penyamaran",
      "startSec": 139.099,
      "endSec": 139.745
    },
    {
      "text": "Mastermind.",
      "startSec": 139.745,
      "endSec": 140.507,
      "isKeyword": true
    },
    {
      "text": "Dia",
      "startSec": 140.507,
      "endSec": 140.701
    },
    {
      "text": "ngaku",
      "startSec": 140.701,
      "endSec": 141.024
    },
    {
      "text": "kekuatan",
      "startSec": 141.024,
      "endSec": 141.541
    },
    {
      "text": "baca",
      "startSec": 141.541,
      "endSec": 141.799
    },
    {
      "text": "pikirannya",
      "startSec": 141.799,
      "endSec": 142.445
    },
    {
      "text": "berkembang",
      "startSec": 142.445,
      "endSec": 143.091
    },
    {
      "text": "pasca-Krakoa",
      "startSec": 143.091,
      "endSec": 143.802
    },
    {
      "text": "dan",
      "startSec": 143.802,
      "endSec": 143.995
    },
    {
      "text": "secara",
      "startSec": 143.995,
      "endSec": 144.383
    },
    {
      "text": "sinting",
      "startSec": 144.383,
      "endSec": 144.835
    },
    {
      "text": "pengen",
      "startSec": 144.835,
      "endSec": 145.223
    },
    {
      "text": "'ngasuh'",
      "startSec": 145.223,
      "endSec": 145.61
    },
    {
      "text": "sisi",
      "startSec": 145.61,
      "endSec": 145.868
    },
    {
      "text": "anak",
      "startSec": 145.868,
      "endSec": 146.127
    },
    {
      "text": "kecil",
      "startSec": 146.127,
      "endSec": 146.45
    },
    {
      "text": "ketakutan",
      "startSec": 146.45,
      "endSec": 147.031
    },
    {
      "text": "di",
      "startSec": 147.031,
      "endSec": 147.173
    },
    {
      "text": "dalam",
      "startSec": 147.173,
      "endSec": 147.496
    },
    {
      "text": "diri",
      "startSec": 147.496,
      "endSec": 147.755
    },
    {
      "text": "Logan.",
      "startSec": 147.755,
      "endSec": 148.194,
      "isKeyword": true
    },
    {
      "text": "Logan",
      "startSec": 148.964,
      "endSec": 149.277,
      "isKeyword": true
    },
    {
      "text": "sempat",
      "startSec": 149.277,
      "endSec": 149.652
    },
    {
      "text": "kejebak",
      "startSec": 149.652,
      "endSec": 150.09
    },
    {
      "text": "di",
      "startSec": 150.09,
      "endSec": 150.228
    },
    {
      "text": "labirin",
      "startSec": 150.228,
      "endSec": 150.666,
      "isKeyword": true
    },
    {
      "text": "raksasa",
      "startSec": 150.666,
      "endSec": 151.104
    },
    {
      "text": "penuh",
      "startSec": 151.104,
      "endSec": 151.417
    },
    {
      "text": "bayangan",
      "startSec": 151.417,
      "endSec": 151.918
    },
    {
      "text": "ibunya",
      "startSec": 151.918,
      "endSec": 152.293
    },
    {
      "text": "yang",
      "startSec": 152.293,
      "endSec": 152.544
    },
    {
      "text": "nyalahin",
      "startSec": 152.544,
      "endSec": 153.044
    },
    {
      "text": "dia",
      "startSec": 153.044,
      "endSec": 153.232
    },
    {
      "text": "sebagai",
      "startSec": 153.232,
      "endSec": 153.67
    },
    {
      "text": "monster,",
      "startSec": 153.67,
      "endSec": 154.252,
      "isKeyword": true
    },
    {
      "text": "tapi",
      "startSec": 154.252,
      "endSec": 154.502
    },
    {
      "text": "akhirnya",
      "startSec": 154.502,
      "endSec": 155.003
    },
    {
      "text": "dia",
      "startSec": 155.003,
      "endSec": 155.191
    },
    {
      "text": "sadar",
      "startSec": 155.191,
      "endSec": 155.504
    },
    {
      "text": "kalau",
      "startSec": 155.504,
      "endSec": 155.817
    },
    {
      "text": "dia",
      "startSec": 155.817,
      "endSec": 156.004
    },
    {
      "text": "cuma",
      "startSec": 156.004,
      "endSec": 156.255
    },
    {
      "text": "anak",
      "startSec": 156.255,
      "endSec": 156.505
    },
    {
      "text": "kecil",
      "startSec": 156.505,
      "endSec": 156.818
    },
    {
      "text": "yang",
      "startSec": 156.818,
      "endSec": 157.068
    },
    {
      "text": "ketakutan",
      "startSec": 157.068,
      "endSec": 157.632
    },
    {
      "text": "dan",
      "startSec": 157.632,
      "endSec": 157.819
    },
    {
      "text": "nggak",
      "startSec": 157.819,
      "endSec": 158.132
    },
    {
      "text": "pantes",
      "startSec": 158.132,
      "endSec": 158.508
    },
    {
      "text": "disalahin.",
      "startSec": 158.508,
      "endSec": 159.184
    },
    {
      "text": "Labirinnya",
      "startSec": 159.862,
      "endSec": 160.493
    },
    {
      "text": "runtuh,",
      "startSec": 160.493,
      "endSec": 161.018
    },
    {
      "text": "Mastermind",
      "startSec": 161.018,
      "endSec": 161.649,
      "isKeyword": true
    },
    {
      "text": "ditebas",
      "startSec": 161.649,
      "endSec": 162.092
    },
    {
      "text": "sampai",
      "startSec": 162.092,
      "endSec": 162.47
    },
    {
      "text": "tewas",
      "startSec": 162.47,
      "endSec": 162.786
    },
    {
      "text": "di",
      "startSec": 162.786,
      "endSec": 162.925
    },
    {
      "text": "dunia",
      "startSec": 162.925,
      "endSec": 163.241
    },
    {
      "text": "nyata,",
      "startSec": 163.241,
      "endSec": 163.702
    },
    {
      "text": "tapi",
      "startSec": 163.702,
      "endSec": 163.955
    },
    {
      "text": "kata-kata",
      "startSec": 163.955,
      "endSec": 164.46
    },
    {
      "text": "terakhir",
      "startSec": 164.46,
      "endSec": 164.966
    },
    {
      "text": "Mastermind",
      "startSec": 164.966,
      "endSec": 165.597,
      "isKeyword": true
    },
    {
      "text": "ninggalin",
      "startSec": 165.597,
      "endSec": 166.166
    },
    {
      "text": "keraguan",
      "startSec": 166.166,
      "endSec": 166.671
    },
    {
      "text": "pahit",
      "startSec": 166.671,
      "endSec": 166.987
    },
    {
      "text": "soal",
      "startSec": 166.987,
      "endSec": 167.239
    },
    {
      "text": "mana",
      "startSec": 167.239,
      "endSec": 167.492
    },
    {
      "text": "yang",
      "startSec": 167.492,
      "endSec": 167.745
    },
    {
      "text": "bener-bener",
      "startSec": 167.745,
      "endSec": 168.376
    },
    {
      "text": "nyata.",
      "startSec": 168.376,
      "endSec": 168.806
    },
    {
      "text": "Habis",
      "startSec": 168.806,
      "endSec": 169.148
    },
    {
      "text": "dihajar",
      "startSec": 169.148,
      "endSec": 169.627
    },
    {
      "text": "mental",
      "startSec": 169.627,
      "endSec": 170.038
    },
    {
      "text": "habis-habisan,",
      "startSec": 170.038,
      "endSec": 171.016
    },
    {
      "text": "Logan",
      "startSec": 171.016,
      "endSec": 171.358,
      "isKeyword": true
    },
    {
      "text": "nenggelamin",
      "startSec": 171.358,
      "endSec": 172.111
    },
    {
      "text": "diri",
      "startSec": 172.111,
      "endSec": 172.385
    },
    {
      "text": "pakai",
      "startSec": 172.385,
      "endSec": 172.727
    },
    {
      "text": "minuman",
      "startSec": 172.727,
      "endSec": 173.206
    },
    {
      "text": "keras",
      "startSec": 173.206,
      "endSec": 173.548
    },
    {
      "text": "di",
      "startSec": 173.548,
      "endSec": 173.699
    },
    {
      "text": "rawa",
      "startSec": 173.699,
      "endSec": 173.973
    },
    {
      "text": "Louisiana,",
      "startSec": 173.973,
      "endSec": 174.746,
      "isKeyword": true
    },
    {
      "text": "sampai",
      "startSec": 174.746,
      "endSec": 175.156
    },
    {
      "text": "dapet",
      "startSec": 175.156,
      "endSec": 175.499
    },
    {
      "text": "telepon",
      "startSec": 175.499,
      "endSec": 175.978
    },
    {
      "text": "dari",
      "startSec": 175.978,
      "endSec": 176.251
    },
    {
      "text": "Donna",
      "startSec": 176.251,
      "endSec": 176.593
    },
    {
      "text": "Angelina",
      "startSec": 176.593,
      "endSec": 177.141
    },
    {
      "text": "Andiamo,",
      "startSec": 177.141,
      "endSec": 177.777,
      "isKeyword": true
    },
    {
      "text": "bos",
      "startSec": 177.777,
      "endSec": 177.983
    },
    {
      "text": "keluarga",
      "startSec": 177.983,
      "endSec": 178.53
    },
    {
      "text": "mafia",
      "startSec": 178.53,
      "endSec": 178.872,
      "isKeyword": true
    },
    {
      "text": "Chicago",
      "startSec": 178.872,
      "endSec": 179.351,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 179.351,
      "endSec": 179.625
    },
    {
      "text": "kakek",
      "startSec": 179.625,
      "endSec": 179.967
    },
    {
      "text": "buyutnya",
      "startSec": 179.967,
      "endSec": 180.515
    },
    {
      "text": "dulu",
      "startSec": 180.515,
      "endSec": 180.788
    },
    {
      "text": "pernah",
      "startSec": 180.788,
      "endSec": 181.199
    },
    {
      "text": "ditolong",
      "startSec": 181.199,
      "endSec": 181.746
    },
    {
      "text": "Logan",
      "startSec": 181.746,
      "endSec": 182.088,
      "isKeyword": true
    },
    {
      "text": "seabad",
      "startSec": 182.088,
      "endSec": 182.499
    },
    {
      "text": "lalu.",
      "startSec": 182.499,
      "endSec": 182.896
    },
    {
      "text": "Klan",
      "startSec": 183.966,
      "endSec": 184.263
    },
    {
      "text": "Andiamo",
      "startSec": 184.263,
      "endSec": 184.782,
      "isKeyword": true
    },
    {
      "text": "mau",
      "startSec": 184.782,
      "endSec": 185.004
    },
    {
      "text": "bikin",
      "startSec": 185.004,
      "endSec": 185.375
    },
    {
      "text": "perjanjian",
      "startSec": 185.375,
      "endSec": 186.116
    },
    {
      "text": "damai",
      "startSec": 186.116,
      "endSec": 186.487
    },
    {
      "text": "darah",
      "startSec": 186.487,
      "endSec": 186.858
    },
    {
      "text": "Pactum",
      "startSec": 186.858,
      "endSec": 187.302,
      "isKeyword": true
    },
    {
      "text": "Pacis",
      "startSec": 187.302,
      "endSec": 187.673,
      "isKeyword": true
    },
    {
      "text": "sama",
      "startSec": 187.673,
      "endSec": 187.97
    },
    {
      "text": "klan",
      "startSec": 187.97,
      "endSec": 188.266
    },
    {
      "text": "rival",
      "startSec": 188.266,
      "endSec": 188.637
    },
    {
      "text": "Linus",
      "startSec": 188.637,
      "endSec": 189.008
    },
    {
      "text": "Flanagan,",
      "startSec": 189.008,
      "endSec": 189.771,
      "isKeyword": true
    },
    {
      "text": "tapi",
      "startSec": 189.771,
      "endSec": 190.068
    },
    {
      "text": "syaratnya",
      "startSec": 190.068,
      "endSec": 190.735
    },
    {
      "text": "pemimpin",
      "startSec": 190.735,
      "endSec": 191.328
    },
    {
      "text": "Andiamo",
      "startSec": 191.328,
      "endSec": 191.847,
      "isKeyword": true
    },
    {
      "text": "harus",
      "startSec": 191.847,
      "endSec": 192.218
    },
    {
      "text": "dateng",
      "startSec": 192.218,
      "endSec": 192.663
    },
    {
      "text": "sendirian",
      "startSec": 192.663,
      "endSec": 193.33
    },
    {
      "text": "ke",
      "startSec": 193.33,
      "endSec": 193.493
    },
    {
      "text": "markas",
      "startSec": 193.493,
      "endSec": 193.938
    },
    {
      "text": "Flanagan",
      "startSec": 193.938,
      "endSec": 194.531,
      "isKeyword": true
    },
    {
      "text": "tanpa",
      "startSec": 194.531,
      "endSec": 194.902
    },
    {
      "text": "ngebunuh",
      "startSec": 194.902,
      "endSec": 195.495
    },
    {
      "text": "satu",
      "startSec": 195.495,
      "endSec": 195.792
    },
    {
      "text": "pun",
      "startSec": 195.792,
      "endSec": 196.014
    },
    {
      "text": "anak",
      "startSec": 196.014,
      "endSec": 196.311
    },
    {
      "text": "buah",
      "startSec": 196.311,
      "endSec": 196.607
    },
    {
      "text": "Flanagan",
      "startSec": 196.607,
      "endSec": 197.201,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 197.201,
      "endSec": 197.497
    },
    {
      "text": "pasti",
      "startSec": 197.497,
      "endSec": 197.868
    },
    {
      "text": "bakal",
      "startSec": 197.868,
      "endSec": 198.239
    },
    {
      "text": "nyergap.",
      "startSec": 198.239,
      "endSec": 198.891
    },
    {
      "text": "Logan",
      "startSec": 199.943,
      "endSec": 200.275,
      "isKeyword": true
    },
    {
      "text": "sementara",
      "startSec": 200.275,
      "endSec": 200.874
    },
    {
      "text": "disumpah",
      "startSec": 200.874,
      "endSec": 201.406
    },
    {
      "text": "jadi",
      "startSec": 201.406,
      "endSec": 201.672
    },
    {
      "text": "'Don",
      "startSec": 201.672,
      "endSec": 201.871,
      "isKeyword": true
    },
    {
      "text": "Logan',",
      "startSec": 201.871,
      "endSec": 202.357,
      "isKeyword": true
    },
    {
      "text": "jalan",
      "startSec": 202.357,
      "endSec": 202.689
    },
    {
      "text": "masuk",
      "startSec": 202.689,
      "endSec": 203.022
    },
    {
      "text": "ke",
      "startSec": 203.022,
      "endSec": 203.168
    },
    {
      "text": "markas",
      "startSec": 203.168,
      "endSec": 203.567
    },
    {
      "text": "Flanagan",
      "startSec": 203.567,
      "endSec": 204.099,
      "isKeyword": true
    },
    {
      "text": "pakai",
      "startSec": 204.099,
      "endSec": 204.431
    },
    {
      "text": "jas",
      "startSec": 204.431,
      "endSec": 204.631
    },
    {
      "text": "dan",
      "startSec": 204.631,
      "endSec": 204.83
    },
    {
      "text": "fedora,",
      "startSec": 204.83,
      "endSec": 205.382,
      "isKeyword": true
    },
    {
      "text": "nahan",
      "startSec": 205.817,
      "endSec": 206.134
    },
    {
      "text": "serangan",
      "startSec": 206.134,
      "endSec": 206.64
    },
    {
      "text": "tongkat,",
      "startSec": 206.64,
      "endSec": 207.229
    },
    {
      "text": "pisau,",
      "startSec": 207.229,
      "endSec": 207.691
    },
    {
      "text": "peluru,",
      "startSec": 207.691,
      "endSec": 208.216
    },
    {
      "text": "sampai",
      "startSec": 208.216,
      "endSec": 208.596
    },
    {
      "text": "penyembur",
      "startSec": 208.596,
      "endSec": 209.166
    },
    {
      "text": "api",
      "startSec": 209.166,
      "endSec": 209.356
    },
    {
      "text": "tanpa",
      "startSec": 209.356,
      "endSec": 209.673
    },
    {
      "text": "ngeluarin",
      "startSec": 209.673,
      "endSec": 210.242
    },
    {
      "text": "cakar,",
      "startSec": 210.242,
      "endSec": 210.705,
      "isKeyword": true
    },
    {
      "text": "terus",
      "startSec": 210.705,
      "endSec": 211.021
    },
    {
      "text": "ngelumpuhin",
      "startSec": 211.021,
      "endSec": 211.718
    },
    {
      "text": "semuanya",
      "startSec": 211.718,
      "endSec": 212.224
    },
    {
      "text": "tanpa",
      "startSec": 212.224,
      "endSec": 212.541
    },
    {
      "text": "ngebunuh.",
      "startSec": 212.541,
      "endSec": 213.161
    },
    {
      "text": "Gara-gara",
      "startSec": 213.942,
      "endSec": 214.452
    },
    {
      "text": "nyali",
      "startSec": 214.452,
      "endSec": 214.771
    },
    {
      "text": "segila",
      "startSec": 214.771,
      "endSec": 215.154
    },
    {
      "text": "itu,",
      "startSec": 215.154,
      "endSec": 215.492
    },
    {
      "text": "Linus",
      "startSec": 215.492,
      "endSec": 215.81
    },
    {
      "text": "akhirnya",
      "startSec": 215.81,
      "endSec": 216.32
    },
    {
      "text": "tanda",
      "startSec": 216.32,
      "endSec": 216.639
    },
    {
      "text": "tangan",
      "startSec": 216.639,
      "endSec": 217.022
    },
    {
      "text": "perjanjian",
      "startSec": 217.022,
      "endSec": 217.66
    },
    {
      "text": "damai,",
      "startSec": 217.66,
      "endSec": 218.125
    },
    {
      "text": "dan",
      "startSec": 218.125,
      "endSec": 218.316
    },
    {
      "text": "utang",
      "startSec": 218.316,
      "endSec": 218.635
    },
    {
      "text": "budi",
      "startSec": 218.635,
      "endSec": 218.89
    },
    {
      "text": "Logan",
      "startSec": 218.89,
      "endSec": 219.209,
      "isKeyword": true
    },
    {
      "text": "pun",
      "startSec": 219.209,
      "endSec": 219.4
    },
    {
      "text": "lunas.",
      "startSec": 219.4,
      "endSec": 219.834
    },
    {
      "text": "Jadi",
      "startSec": 220.766,
      "endSec": 221.024
    },
    {
      "text": "di",
      "startSec": 221.024,
      "endSec": 221.166
    },
    {
      "text": "Arc",
      "startSec": 221.166,
      "endSec": 221.36,
      "isKeyword": true
    },
    {
      "text": "2",
      "startSec": 221.36,
      "endSec": 221.876
    },
    {
      "text": "ini,",
      "startSec": 221.876,
      "endSec": 222.218
    },
    {
      "text": "Logan",
      "startSec": 222.218,
      "endSec": 222.541,
      "isKeyword": true
    },
    {
      "text": "ngelewatin",
      "startSec": 222.541,
      "endSec": 223.186
    },
    {
      "text": "fase",
      "startSec": 223.186,
      "endSec": 223.445
    },
    {
      "text": "paling",
      "startSec": 223.445,
      "endSec": 223.832
    },
    {
      "text": "rawan",
      "startSec": 223.832,
      "endSec": 224.154
    },
    {
      "text": "secara",
      "startSec": 224.154,
      "endSec": 224.542
    },
    {
      "text": "mental:",
      "startSec": 224.542,
      "endSec": 225.077
    },
    {
      "text": "berdamai",
      "startSec": 225.077,
      "endSec": 225.594
    },
    {
      "text": "sama",
      "startSec": 225.594,
      "endSec": 225.852
    },
    {
      "text": "luka",
      "startSec": 225.852,
      "endSec": 226.11
    },
    {
      "text": "lama",
      "startSec": 226.11,
      "endSec": 226.368
    },
    {
      "text": "dari",
      "startSec": 226.368,
      "endSec": 226.626
    },
    {
      "text": "ibunya",
      "startSec": 226.626,
      "endSec": 227.014
    },
    {
      "text": "dan",
      "startSec": 227.014,
      "endSec": 227.207
    },
    {
      "text": "ngebuktiin",
      "startSec": 227.207,
      "endSec": 227.853
    },
    {
      "text": "kalau",
      "startSec": 227.853,
      "endSec": 228.176
    },
    {
      "text": "dia",
      "startSec": 228.176,
      "endSec": 228.369
    },
    {
      "text": "bisa",
      "startSec": 228.369,
      "endSec": 228.627
    },
    {
      "text": "nahan",
      "startSec": 228.627,
      "endSec": 228.95
    },
    {
      "text": "insting",
      "startSec": 228.95,
      "endSec": 229.402
    },
    {
      "text": "membunuhnya",
      "startSec": 229.402,
      "endSec": 230.112
    },
    {
      "text": "bahkan",
      "startSec": 230.112,
      "endSec": 230.499
    },
    {
      "text": "pas",
      "startSec": 230.499,
      "endSec": 230.693
    },
    {
      "text": "dikepung",
      "startSec": 230.693,
      "endSec": 231.209
    },
    {
      "text": "senjata",
      "startSec": 231.209,
      "endSec": 231.661
    },
    {
      "text": "di",
      "startSec": 231.661,
      "endSec": 231.803
    },
    {
      "text": "sarang",
      "startSec": 231.803,
      "endSec": 232.19
    },
    {
      "text": "mafia.",
      "startSec": 232.19,
      "endSec": 232.629,
      "isKeyword": true
    },
    {
      "text": "Menurut",
      "startSec": 233.351,
      "endSec": 233.798
    },
    {
      "text": "lo,",
      "startSec": 233.798,
      "endSec": 234.086
    },
    {
      "text": "mana",
      "startSec": 234.086,
      "endSec": 234.342
    },
    {
      "text": "bagian",
      "startSec": 234.342,
      "endSec": 234.725
    },
    {
      "text": "paling",
      "startSec": 234.725,
      "endSec": 235.109
    },
    {
      "text": "ngena",
      "startSec": 235.109,
      "endSec": 235.429
    },
    {
      "text": "di",
      "startSec": 235.429,
      "endSec": 235.569
    },
    {
      "text": "Arc",
      "startSec": 235.569,
      "endSec": 235.761,
      "isKeyword": true
    },
    {
      "text": "2",
      "startSec": 235.761,
      "endSec": 236.272
    },
    {
      "text": "ini,",
      "startSec": 236.272,
      "endSec": 236.611
    },
    {
      "text": "plot",
      "startSec": 236.611,
      "endSec": 236.867
    },
    {
      "text": "twist",
      "startSec": 236.867,
      "endSec": 237.186,
      "isKeyword": true
    },
    {
      "text": "Mastermind",
      "startSec": 237.186,
      "endSec": 237.826,
      "isKeyword": true
    },
    {
      "text": "atau",
      "startSec": 237.826,
      "endSec": 238.081
    },
    {
      "text": "aksi",
      "startSec": 238.081,
      "endSec": 238.337
    },
    {
      "text": "Logan",
      "startSec": 238.337,
      "endSec": 238.657,
      "isKeyword": true
    },
    {
      "text": "jadi",
      "startSec": 238.657,
      "endSec": 238.912
    },
    {
      "text": "Don",
      "startSec": 238.912,
      "endSec": 239.104,
      "isKeyword": true
    },
    {
      "text": "Logan?",
      "startSec": 239.104,
      "endSec": 239.539
    },
    {
      "text": "Tulis",
      "startSec": 239.539,
      "endSec": 239.858
    },
    {
      "text": "di",
      "startSec": 239.858,
      "endSec": 239.999
    },
    {
      "text": "bawah!",
      "startSec": 239.999,
      "endSec": 240.434,
      "isKeyword": true
    }
  ]
} as const;
