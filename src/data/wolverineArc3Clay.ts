import type { ClaySticker } from "../components/EplClayGifVideo";
import type { EduWordTiming } from "../components/EduClayScene";

export type Wolverine3VfxType =
  | "ghost-mist"
  | "forest-leaves"
  | "heart-pulse"
  | "blue-sparks"
  | "toxic-cave"
  | "gold-glints"
  | "gold-storm"
  | "athena-beam";

export type Wolverine3Scene = {
  readonly id: string;
  readonly sceneNumber: number;
  readonly headerBadge: string;
  readonly headerSubLabel: string;
  readonly headerTitle: string;
  readonly accentColor: string;
  readonly gifFile: string;
  readonly vfxType: Wolverine3VfxType;
  readonly startSec: number;
  readonly endSec: number;
};

export type WolverineArc3Config = {
  readonly id: string;
  readonly audioFile: string;
  readonly audioDurationSec: number;
  readonly totalFrames: number;
  readonly scenes: readonly Wolverine3Scene[];
  readonly stickers: readonly ClaySticker[];
  readonly words: readonly EduWordTiming[];
};

export const WOLVERINE_ARC3_CLAY: WolverineArc3Config = {
  "id": "WolverineArc3LandscapeClay",
  "audioFile": "vo-wolverine-arc3-master.mp3",
  "audioDurationSec": 167.967,
  "totalFrames": 5064,
  "scenes": [
    {
      "id": "w3-s1",
      "sceneNumber": 1,
      "headerBadge": "1 / 8 • WOLVERINE ARC 3",
      "headerSubLabel": "KANADA BARAT LAUT • KOTA HANTU",
      "headerTitle": "SILVER SABLE & NEW MORLOCKS",
      "accentColor": "#38BDF8",
      "gifFile": "wolverine-arc3/Gemini_Generated_Gif_x9t2sxx9t2sxx9t2.gif",
      "vfxType": "ghost-mist",
      "startSec": 0,
      "endSec": 36.129
    },
    {
      "id": "w3-s2",
      "sceneNumber": 2,
      "headerBadge": "2 / 8 • KAMP HUTAN",
      "headerSubLabel": "NEW MORLOCKS & ALPHA FLIGHT",
      "headerTitle": "LATIHAN BARENG SILVER SABLE",
      "accentColor": "#F59E0B",
      "gifFile": "wolverine-arc3/Gemini_Generated_Gif_kr6o0mkr6o0mkr6o.gif",
      "vfxType": "forest-leaves",
      "startSec": 36.129,
      "endSec": 58.968
    },
    {
      "id": "w3-s3",
      "sceneNumber": 3,
      "headerBadge": "3 / 8 • TRIK LICIK MEHTA",
      "headerSubLabel": "BIOMETRIK & REMOT SERANGAN JANTUNG",
      "headerTitle": "BENTROK ALPHA FLIGHT & VINDICATOR",
      "accentColor": "#EF4444",
      "gifFile": "wolverine-arc3/Gemini_Generated_Gif_fyla0sfyla0sfyla.gif",
      "vfxType": "heart-pulse",
      "startSec": 58.968,
      "endSec": 79.082
    },
    {
      "id": "w3-s4",
      "sceneNumber": 4,
      "headerBadge": "4 / 8 • SERANGAN BALIK",
      "headerSubLabel": "SABLE • DEEPFAKE • CHOWDOWN",
      "headerTitle": "REMOT DITELAN, MEHTA MUNDUR!",
      "accentColor": "#06B6D4",
      "gifFile": "wolverine-arc3/Gemini_Generated_Gif_5v9c4u5v9c4u5v9c.gif",
      "vfxType": "blue-sparks",
      "startSec": 79.082,
      "endSec": 97.492
    },
    {
      "id": "w3-s5",
      "sceneNumber": 5,
      "headerBadge": "5 / 8 • GUA COLDBUG",
      "headerSubLabel": "PENYELAMATAN TUSHAR",
      "headerTitle": "NALURI BERSERKER DI DALAM GUA",
      "accentColor": "#10B981",
      "gifFile": "wolverine-arc3/Gemini_Generated_Gif_xpfi2dxpfi2dxpfi.gif",
      "vfxType": "toxic-cave",
      "startSec": 97.492,
      "endSec": 111.001
    },
    {
      "id": "w3-s6",
      "sceneNumber": 6,
      "headerBadge": "6 / 8 • THE ADAMANTINE",
      "headerSubLabel": "JEJAK DARAH DI HUTAN",
      "headerTitle": "ERA ROMULUS BERAKHIR!",
      "accentColor": "#FACC15",
      "gifFile": "wolverine-arc3/Gemini_Generated_Gif_xpfi2dxpfi2dxpfi.gif",
      "vfxType": "gold-glints",
      "startSec": 111.001,
      "endSec": 127.196
    },
    {
      "id": "w3-s7",
      "sceneNumber": 7,
      "headerBadge": "7 / 8 • DEWA MUDA EMAS",
      "headerSubLabel": "HERCULES VS WOLVERINE",
      "headerTitle": "GADA ADAMANTINE TERBELAH DUA!",
      "accentColor": "#F59E0B",
      "gifFile": "wolverine-arc3/Gemini_Generated_Gif_1egz931egz931egz.gif",
      "vfxType": "gold-storm",
      "startSec": 127.196,
      "endSec": 145.778
    },
    {
      "id": "w3-s8",
      "sceneNumber": 8,
      "headerBadge": "8 / 8 • DEWI ATHENA TURUN!",
      "headerSubLabel": "PENUTUP ARC 3 → ARC 4",
      "headerTitle": "ENERGI BIRU MEMBEKUKAN KEDUANYA",
      "accentColor": "#3B82F6",
      "gifFile": "wolverine-arc3/Gemini_Generated_Gif_bv0d01bv0d01bv0d.gif",
      "vfxType": "athena-beam",
      "startSec": 145.778,
      "endSec": 168.801
    }
  ],
  "stickers": [
    {
      "id": "w3-st1",
      "emoji": "🔫",
      "title": "SILVER SABLE & NEW MORLOCKS",
      "subtitle": "PELURU BIUS DI KOTA HANTU KANADA",
      "bg": "#0284C7",
      "textColor": "#FFFFFF",
      "startSec": 4,
      "endSec": 35.88,
      "position": "top-right",
      "rotateDeg": 2.5
    },
    {
      "id": "w3-st2",
      "emoji": "🌲",
      "title": "MELATIH NEW MORLOCKS",
      "subtitle": "MEHTA KERAHKAN ALPHA FLIGHT!",
      "bg": "#D97706",
      "textColor": "#FFFFFF",
      "startSec": 39.13,
      "endSec": 58.72,
      "position": "top-right",
      "rotateDeg": -2
    },
    {
      "id": "w3-st3",
      "emoji": "❤️‍🔥",
      "title": "REMOT SERANGAN JANTUNG!",
      "subtitle": "BIOMETRIK SALAMAN • DITEMPEL PUCK",
      "bg": "#DC2626",
      "textColor": "#FFFFFF",
      "startSec": 62.97,
      "endSec": 78.83,
      "position": "top-right",
      "rotateDeg": 2.5
    },
    {
      "id": "w3-st4",
      "emoji": "❄️",
      "title": "ARMOR VINDICATOR BEKU!",
      "subtitle": "CHOWDOWN TELAN REMOT • MEHTA MUNDUR",
      "bg": "#06B6D4",
      "textColor": "#0A0E17",
      "startSec": 82.08,
      "endSec": 97.24,
      "position": "top-right",
      "rotateDeg": -2
    },
    {
      "id": "w3-st5",
      "emoji": "🐾",
      "title": "BERSERKER VS COLDBUG!",
      "subtitle": "SELAMATKAN TUSHAR DI GUA GELAP",
      "bg": "#059669",
      "textColor": "#FFFFFF",
      "startSec": 99.99,
      "endSec": 110.75,
      "position": "top-right",
      "rotateDeg": 2.5
    },
    {
      "id": "w3-st6",
      "emoji": "🩸",
      "title": "ERA ROMULUS BERAKHIR!",
      "subtitle": "THE ADAMANTINE PILIH DEWA MUDA",
      "bg": "#CA8A04",
      "textColor": "#FFFFFF",
      "startSec": 113.5,
      "endSec": 126.95,
      "position": "top-right",
      "rotateDeg": -2
    },
    {
      "id": "w3-st7",
      "emoji": "⚡",
      "title": "HERCULES BERMATA EMAS!",
      "subtitle": "GADA ADAMANTINE TERBELAH DUA!",
      "bg": "#F59E0B",
      "textColor": "#0A0E17",
      "startSec": 130.2,
      "endSec": 145.53,
      "position": "top-right",
      "rotateDeg": 2.5
    },
    {
      "id": "w3-st8",
      "emoji": "🏛️",
      "title": "DEWI ATHENA TURUN TANGAN!",
      "subtitle": "SEBRUTAL APA ARC 4? TULIS DI BAWAH!",
      "bg": "#2563EB",
      "textColor": "#FFFFFF",
      "startSec": 147.28,
      "endSec": 168.65,
      "position": "top-right",
      "rotateDeg": -2
    }
  ],
  "words": [
    {
      "text": "Setelah",
      "startSec": 0.133,
      "endSec": 0.631
    },
    {
      "text": "berdamai",
      "startSec": 0.631,
      "endSec": 1.199
    },
    {
      "text": "sama",
      "startSec": 1.199,
      "endSec": 1.483
    },
    {
      "text": "trauma",
      "startSec": 1.483,
      "endSec": 1.909
    },
    {
      "text": "lama",
      "startSec": 1.909,
      "endSec": 2.194
    },
    {
      "text": "dan",
      "startSec": 2.194,
      "endSec": 2.407
    },
    {
      "text": "beres",
      "startSec": 2.407,
      "endSec": 2.762
    },
    {
      "text": "sama",
      "startSec": 2.762,
      "endSec": 3.046
    },
    {
      "text": "urusan",
      "startSec": 3.046,
      "endSec": 3.472
    },
    {
      "text": "mafia",
      "startSec": 3.472,
      "endSec": 3.827
    },
    {
      "text": "di",
      "startSec": 3.827,
      "endSec": 3.984
    },
    {
      "text": "Arc",
      "startSec": 3.984,
      "endSec": 4.197,
      "isKeyword": true
    },
    {
      "text": "2,",
      "startSec": 4.197,
      "endSec": 4.929
    },
    {
      "text": "Logan",
      "startSec": 4.929,
      "endSec": 5.284,
      "isKeyword": true
    },
    {
      "text": "balik",
      "startSec": 5.284,
      "endSec": 5.639
    },
    {
      "text": "lagi",
      "startSec": 5.639,
      "endSec": 5.923
    },
    {
      "text": "ke",
      "startSec": 5.923,
      "endSec": 6.079
    },
    {
      "text": "Kanada",
      "startSec": 6.079,
      "endSec": 6.506
    },
    {
      "text": "Barat",
      "startSec": 6.506,
      "endSec": 6.861
    },
    {
      "text": "Laut",
      "startSec": 6.861,
      "endSec": 7.145
    },
    {
      "text": "di",
      "startSec": 7.145,
      "endSec": 7.301
    },
    {
      "text": "Arc",
      "startSec": 7.301,
      "endSec": 7.514,
      "isKeyword": true
    },
    {
      "text": "3",
      "startSec": 7.514,
      "endSec": 8.083
    },
    {
      "text": "Wolverine",
      "startSec": 8.083,
      "endSec": 8.722,
      "isKeyword": true
    },
    {
      "text": "2024.",
      "startSec": 8.722,
      "endSec": 9.418
    },
    {
      "text": "Kali",
      "startSec": 10.021,
      "endSec": 10.272
    },
    {
      "text": "ini",
      "startSec": 10.272,
      "endSec": 10.459
    },
    {
      "text": "ceritanya",
      "startSec": 10.459,
      "endSec": 11.022
    },
    {
      "text": "campur",
      "startSec": 11.022,
      "endSec": 11.397
    },
    {
      "text": "aduk:",
      "startSec": 11.397,
      "endSec": 11.791
    },
    {
      "text": "mulai",
      "startSec": 11.791,
      "endSec": 12.104
    },
    {
      "text": "dari",
      "startSec": 12.104,
      "endSec": 12.354
    },
    {
      "text": "ritual",
      "startSec": 12.354,
      "endSec": 12.729
    },
    {
      "text": "berkabung",
      "startSec": 12.729,
      "endSec": 13.292
    },
    {
      "text": "ala",
      "startSec": 13.292,
      "endSec": 13.48
    },
    {
      "text": "Jepang",
      "startSec": 13.48,
      "endSec": 13.855
    },
    {
      "text": "buat",
      "startSec": 13.855,
      "endSec": 14.105
    },
    {
      "text": "kawanan",
      "startSec": 14.105,
      "endSec": 14.543
    },
    {
      "text": "serigala",
      "startSec": 14.543,
      "endSec": 15.043
    },
    {
      "text": "sama",
      "startSec": 15.043,
      "endSec": 15.294
    },
    {
      "text": "ibunya,",
      "startSec": 15.294,
      "endSec": 15.813
    },
    {
      "text": "ketemu",
      "startSec": 15.813,
      "endSec": 16.188
    },
    {
      "text": "Silver",
      "startSec": 16.188,
      "endSec": 16.563
    },
    {
      "text": "Sable",
      "startSec": 16.563,
      "endSec": 16.876,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 16.876,
      "endSec": 17.064
    },
    {
      "text": "komunitas",
      "startSec": 17.064,
      "endSec": 17.626
    },
    {
      "text": "mutan",
      "startSec": 17.626,
      "endSec": 17.939
    },
    {
      "text": "pengungsi",
      "startSec": 17.939,
      "endSec": 18.502
    },
    {
      "text": "New",
      "startSec": 18.502,
      "endSec": 18.69
    },
    {
      "text": "Morlocks,",
      "startSec": 18.69,
      "endSec": 19.334,
      "isKeyword": true
    },
    {
      "text": "sampai",
      "startSec": 19.334,
      "endSec": 19.709
    },
    {
      "text": "dihadapin",
      "startSec": 19.709,
      "endSec": 20.272
    },
    {
      "text": "sama",
      "startSec": 20.272,
      "endSec": 20.522
    },
    {
      "text": "Alpha",
      "startSec": 20.522,
      "endSec": 20.835,
      "isKeyword": true
    },
    {
      "text": "Flight",
      "startSec": 20.835,
      "endSec": 21.21,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 21.21,
      "endSec": 21.46
    },
    {
      "text": "punya",
      "startSec": 21.46,
      "endSec": 21.773
    },
    {
      "text": "trik",
      "startSec": 21.773,
      "endSec": 22.023
    },
    {
      "text": "licik",
      "startSec": 22.023,
      "endSec": 22.336
    },
    {
      "text": "dan",
      "startSec": 22.336,
      "endSec": 22.523
    },
    {
      "text": "pertarungan",
      "startSec": 22.523,
      "endSec": 23.211
    },
    {
      "text": "gila",
      "startSec": 23.211,
      "endSec": 23.462
    },
    {
      "text": "melawan",
      "startSec": 23.462,
      "endSec": 23.899
    },
    {
      "text": "Hercules",
      "startSec": 23.899,
      "endSec": 24.4,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 24.4,
      "endSec": 24.65
    },
    {
      "text": "dirasuki",
      "startSec": 24.65,
      "endSec": 25.15
    },
    {
      "text": "kekuatan",
      "startSec": 25.15,
      "endSec": 25.651
    },
    {
      "text": "emas.",
      "startSec": 25.651,
      "endSec": 26.013,
      "isKeyword": true
    },
    {
      "text": "Pas",
      "startSec": 26.412,
      "endSec": 26.6
    },
    {
      "text": "kehabisan",
      "startSec": 26.6,
      "endSec": 27.164
    },
    {
      "text": "bensin",
      "startSec": 27.164,
      "endSec": 27.54
    },
    {
      "text": "di",
      "startSec": 27.54,
      "endSec": 27.678
    },
    {
      "text": "kota",
      "startSec": 27.678,
      "endSec": 27.928
    },
    {
      "text": "hantu,",
      "startSec": 27.928,
      "endSec": 28.385
    },
    {
      "text": "Logan",
      "startSec": 28.385,
      "endSec": 28.698,
      "isKeyword": true
    },
    {
      "text": "ketemu",
      "startSec": 28.698,
      "endSec": 29.074
    },
    {
      "text": "dua",
      "startSec": 29.074,
      "endSec": 29.262
    },
    {
      "text": "mutan",
      "startSec": 29.262,
      "endSec": 29.575
    },
    {
      "text": "muda,",
      "startSec": 29.575,
      "endSec": 29.97
    },
    {
      "text": "Chowdown",
      "startSec": 29.97,
      "endSec": 30.471,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 30.471,
      "endSec": 30.659
    },
    {
      "text": "Deepfake,",
      "startSec": 30.659,
      "endSec": 31.304,
      "isKeyword": true
    },
    {
      "text": "sebelum",
      "startSec": 31.304,
      "endSec": 31.742
    },
    {
      "text": "kena",
      "startSec": 31.742,
      "endSec": 31.993
    },
    {
      "text": "peluru",
      "startSec": 31.993,
      "endSec": 32.369
    },
    {
      "text": "bius",
      "startSec": 32.369,
      "endSec": 32.619
    },
    {
      "text": "dari",
      "startSec": 32.619,
      "endSec": 32.87
    },
    {
      "text": "Silver",
      "startSec": 32.87,
      "endSec": 33.246
    },
    {
      "text": "Sable",
      "startSec": 33.246,
      "endSec": 33.559,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 33.559,
      "endSec": 33.809
    },
    {
      "text": "disewa",
      "startSec": 33.809,
      "endSec": 34.185
    },
    {
      "text": "ngelindungin",
      "startSec": 34.185,
      "endSec": 34.937
    },
    {
      "text": "New",
      "startSec": 34.937,
      "endSec": 35.125
    },
    {
      "text": "Morlocks.",
      "startSec": 35.125,
      "endSec": 35.738,
      "isKeyword": true
    },
    {
      "text": "Begitu",
      "startSec": 36.129,
      "endSec": 36.477
    },
    {
      "text": "pasukan",
      "startSec": 36.477,
      "endSec": 36.882
    },
    {
      "text": "pengintai",
      "startSec": 36.882,
      "endSec": 37.403
    },
    {
      "text": "Department",
      "startSec": 37.403,
      "endSec": 37.982
    },
    {
      "text": "H",
      "startSec": 37.982,
      "endSec": 38.11
    },
    {
      "text": "dateng,",
      "startSec": 38.11,
      "endSec": 38.59
    },
    {
      "text": "Logan",
      "startSec": 38.59,
      "endSec": 38.88,
      "isKeyword": true
    },
    {
      "text": "sama",
      "startSec": 38.88,
      "endSec": 39.111
    },
    {
      "text": "Sable",
      "startSec": 39.111,
      "endSec": 39.401,
      "isKeyword": true
    },
    {
      "text": "kerja",
      "startSec": 39.401,
      "endSec": 39.691
    },
    {
      "text": "sama",
      "startSec": 39.691,
      "endSec": 39.922
    },
    {
      "text": "ngelumpuhin",
      "startSec": 39.922,
      "endSec": 40.559
    },
    {
      "text": "mereka",
      "startSec": 40.559,
      "endSec": 40.907
    },
    {
      "text": "tanpa",
      "startSec": 40.907,
      "endSec": 41.196
    },
    {
      "text": "ngebunuh,",
      "startSec": 41.196,
      "endSec": 41.792
    },
    {
      "text": "dan",
      "startSec": 41.792,
      "endSec": 41.966
    },
    {
      "text": "Logan",
      "startSec": 41.966,
      "endSec": 42.256,
      "isKeyword": true
    },
    {
      "text": "mutusin",
      "startSec": 42.256,
      "endSec": 42.661
    },
    {
      "text": "buat",
      "startSec": 42.661,
      "endSec": 42.893
    },
    {
      "text": "tinggal",
      "startSec": 42.893,
      "endSec": 43.298
    },
    {
      "text": "ngelatih",
      "startSec": 43.298,
      "endSec": 43.761
    },
    {
      "text": "para",
      "startSec": 43.761,
      "endSec": 43.993
    },
    {
      "text": "Morlocks.",
      "startSec": 43.993,
      "endSec": 44.56,
      "isKeyword": true
    },
    {
      "text": "Di",
      "startSec": 45.053,
      "endSec": 45.178
    },
    {
      "text": "markas",
      "startSec": 45.178,
      "endSec": 45.519
    },
    {
      "text": "Department",
      "startSec": 45.519,
      "endSec": 46.086
    },
    {
      "text": "H,",
      "startSec": 46.086,
      "endSec": 46.341
    },
    {
      "text": "Inspector",
      "startSec": 46.341,
      "endSec": 46.852
    },
    {
      "text": "Mira",
      "startSec": 46.852,
      "endSec": 47.079
    },
    {
      "text": "Mehta",
      "startSec": 47.079,
      "endSec": 47.362,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 47.362,
      "endSec": 47.589
    },
    {
      "text": "nyuri",
      "startSec": 47.589,
      "endSec": 47.873
    },
    {
      "text": "data",
      "startSec": 47.873,
      "endSec": 48.1
    },
    {
      "text": "biometrik",
      "startSec": 48.1,
      "endSec": 48.61,
      "isKeyword": true
    },
    {
      "text": "Logan",
      "startSec": 48.61,
      "endSec": 48.894,
      "isKeyword": true
    },
    {
      "text": "dulu",
      "startSec": 48.894,
      "endSec": 49.121
    },
    {
      "text": "langsung",
      "startSec": 49.121,
      "endSec": 49.575
    },
    {
      "text": "ngerespons",
      "startSec": 49.575,
      "endSec": 50.142
    },
    {
      "text": "dengan",
      "startSec": 50.142,
      "endSec": 50.482
    },
    {
      "text": "ngerahin",
      "startSec": 50.482,
      "endSec": 50.936
    },
    {
      "text": "Alpha",
      "startSec": 50.936,
      "endSec": 51.22,
      "isKeyword": true
    },
    {
      "text": "Flight.",
      "startSec": 51.22,
      "endSec": 51.662,
      "isKeyword": true
    },
    {
      "text": "Latihan",
      "startSec": 52.454,
      "endSec": 52.875
    },
    {
      "text": "jalan",
      "startSec": 52.875,
      "endSec": 53.175
    },
    {
      "text": "terus",
      "startSec": 53.175,
      "endSec": 53.475
    },
    {
      "text": "bareng",
      "startSec": 53.475,
      "endSec": 53.836
    },
    {
      "text": "Sable",
      "startSec": 53.836,
      "endSec": 54.136,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 54.136,
      "endSec": 54.316
    },
    {
      "text": "veteran",
      "startSec": 54.316,
      "endSec": 54.737
    },
    {
      "text": "Morlocks",
      "startSec": 54.737,
      "endSec": 55.217,
      "isKeyword": true
    },
    {
      "text": "kayak",
      "startSec": 55.217,
      "endSec": 55.517
    },
    {
      "text": "Ape",
      "startSec": 55.517,
      "endSec": 55.698
    },
    {
      "text": "sama",
      "startSec": 55.698,
      "endSec": 55.938
    },
    {
      "text": "Erg,",
      "startSec": 55.938,
      "endSec": 56.256
    },
    {
      "text": "dan",
      "startSec": 56.256,
      "endSec": 56.436
    },
    {
      "text": "hubungan",
      "startSec": 56.436,
      "endSec": 56.917
    },
    {
      "text": "Logan",
      "startSec": 56.917,
      "endSec": 57.217,
      "isKeyword": true
    },
    {
      "text": "sama",
      "startSec": 57.217,
      "endSec": 57.457
    },
    {
      "text": "Sable",
      "startSec": 57.457,
      "endSec": 57.758,
      "isKeyword": true
    },
    {
      "text": "makin",
      "startSec": 57.758,
      "endSec": 58.058
    },
    {
      "text": "deket.",
      "startSec": 58.058,
      "endSec": 58.466
    },
    {
      "text": "Tapi",
      "startSec": 58.968,
      "endSec": 59.184
    },
    {
      "text": "di",
      "startSec": 59.184,
      "endSec": 59.303
    },
    {
      "text": "tengah",
      "startSec": 59.303,
      "endSec": 59.627
    },
    {
      "text": "latihan,",
      "startSec": 59.627,
      "endSec": 60.128
    },
    {
      "text": "Mehta",
      "startSec": 60.128,
      "endSec": 60.398,
      "isKeyword": true
    },
    {
      "text": "dateng",
      "startSec": 60.398,
      "endSec": 60.722
    },
    {
      "text": "bareng",
      "startSec": 60.722,
      "endSec": 61.046
    },
    {
      "text": "Alpha",
      "startSec": 61.046,
      "endSec": 61.315,
      "isKeyword": true
    },
    {
      "text": "Flight",
      "startSec": 61.315,
      "endSec": 61.639,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 61.639,
      "endSec": 61.758
    },
    {
      "text": "bawah",
      "startSec": 61.758,
      "endSec": 62.028,
      "isKeyword": true
    },
    {
      "text": "Vindicator",
      "startSec": 62.028,
      "endSec": 62.567,
      "isKeyword": true
    },
    {
      "text": "baru",
      "startSec": 62.567,
      "endSec": 62.783
    },
    {
      "text": "yang",
      "startSec": 62.783,
      "endSec": 62.999
    },
    {
      "text": "arogan,",
      "startSec": 62.999,
      "endSec": 63.447
    },
    {
      "text": "memimpin",
      "startSec": 63.447,
      "endSec": 63.878
    },
    {
      "text": "Puck,",
      "startSec": 63.878,
      "endSec": 64.218,
      "isKeyword": true
    },
    {
      "text": "Snowbird,",
      "startSec": 64.218,
      "endSec": 64.774,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 64.774,
      "endSec": 64.936
    },
    {
      "text": "Marrina",
      "startSec": 64.936,
      "endSec": 65.314,
      "isKeyword": true
    },
    {
      "text": "secara",
      "startSec": 65.314,
      "endSec": 65.637
    },
    {
      "text": "paksa.",
      "startSec": 65.637,
      "endSec": 66.004
    },
    {
      "text": "Pas",
      "startSec": 66.475,
      "endSec": 66.628
    },
    {
      "text": "Logan",
      "startSec": 66.628,
      "endSec": 66.882,
      "isKeyword": true
    },
    {
      "text": "ngedesak",
      "startSec": 66.882,
      "endSec": 67.288
    },
    {
      "text": "Mehta",
      "startSec": 67.288,
      "endSec": 67.542,
      "isKeyword": true
    },
    {
      "text": "nyetopin",
      "startSec": 67.542,
      "endSec": 67.948
    },
    {
      "text": "serangan,",
      "startSec": 67.948,
      "endSec": 68.472
    },
    {
      "text": "Mehta",
      "startSec": 68.472,
      "endSec": 68.726,
      "isKeyword": true
    },
    {
      "text": "neken",
      "startSec": 68.726,
      "endSec": 68.98
    },
    {
      "text": "tombol",
      "startSec": 68.98,
      "endSec": 69.284
    },
    {
      "text": "remot",
      "startSec": 69.284,
      "endSec": 69.538,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 69.538,
      "endSec": 69.742
    },
    {
      "text": "langsung",
      "startSec": 69.742,
      "endSec": 70.148
    },
    {
      "text": "micu",
      "startSec": 70.148,
      "endSec": 70.351
    },
    {
      "text": "serangan",
      "startSec": 70.351,
      "endSec": 70.757
    },
    {
      "text": "jantung",
      "startSec": 70.757,
      "endSec": 71.113,
      "isKeyword": true
    },
    {
      "text": "masif",
      "startSec": 71.113,
      "endSec": 71.367
    },
    {
      "text": "di",
      "startSec": 71.367,
      "endSec": 71.479
    },
    {
      "text": "dada",
      "startSec": 71.479,
      "endSec": 71.682
    },
    {
      "text": "Logan.",
      "startSec": 71.682,
      "endSec": 72.027,
      "isKeyword": true
    },
    {
      "text": "Ternyata",
      "startSec": 72.53,
      "endSec": 72.966
    },
    {
      "text": "Mehta",
      "startSec": 72.966,
      "endSec": 73.239,
      "isKeyword": true
    },
    {
      "text": "nyuri",
      "startSec": 73.239,
      "endSec": 73.511
    },
    {
      "text": "data",
      "startSec": 73.511,
      "endSec": 73.729
    },
    {
      "text": "biometrik",
      "startSec": 73.729,
      "endSec": 74.22,
      "isKeyword": true
    },
    {
      "text": "Logan",
      "startSec": 74.22,
      "endSec": 74.492,
      "isKeyword": true
    },
    {
      "text": "pas",
      "startSec": 74.492,
      "endSec": 74.656
    },
    {
      "text": "salaman",
      "startSec": 74.656,
      "endSec": 75.037
    },
    {
      "text": "dulu",
      "startSec": 75.037,
      "endSec": 75.255
    },
    {
      "text": "buat",
      "startSec": 75.255,
      "endSec": 75.473
    },
    {
      "text": "bikin",
      "startSec": 75.473,
      "endSec": 75.746
    },
    {
      "text": "alat",
      "startSec": 75.746,
      "endSec": 75.964
    },
    {
      "text": "pemicu",
      "startSec": 75.964,
      "endSec": 76.291
    },
    {
      "text": "serangan",
      "startSec": 76.291,
      "endSec": 76.727
    },
    {
      "text": "jantung",
      "startSec": 76.727,
      "endSec": 77.108,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 77.108,
      "endSec": 77.326
    },
    {
      "text": "diam-diam",
      "startSec": 77.326,
      "endSec": 77.762
    },
    {
      "text": "ditempelin",
      "startSec": 77.762,
      "endSec": 78.307
    },
    {
      "text": "Puck.",
      "startSec": 78.307,
      "endSec": 78.623,
      "isKeyword": true
    },
    {
      "text": "Vindicator",
      "startSec": 79.082,
      "endSec": 79.629,
      "isKeyword": true
    },
    {
      "text": "mau",
      "startSec": 79.629,
      "endSec": 79.793
    },
    {
      "text": "nyiksa",
      "startSec": 79.793,
      "endSec": 80.121
    },
    {
      "text": "Ape",
      "startSec": 80.121,
      "endSec": 80.285
    },
    {
      "text": "dan",
      "startSec": 80.285,
      "endSec": 80.449
    },
    {
      "text": "Erg,",
      "startSec": 80.449,
      "endSec": 80.738
    },
    {
      "text": "tapi",
      "startSec": 80.738,
      "endSec": 80.957
    },
    {
      "text": "Puck,",
      "startSec": 80.957,
      "endSec": 81.301,
      "isKeyword": true
    },
    {
      "text": "Snowbird,",
      "startSec": 81.301,
      "endSec": 81.864,
      "isKeyword": true
    },
    {
      "text": "sama",
      "startSec": 81.864,
      "endSec": 82.083
    },
    {
      "text": "Marrina",
      "startSec": 82.083,
      "endSec": 82.466,
      "isKeyword": true
    },
    {
      "text": "nolak",
      "startSec": 82.466,
      "endSec": 82.739
    },
    {
      "text": "karena",
      "startSec": 82.739,
      "endSec": 83.067
    },
    {
      "text": "bukan",
      "startSec": 83.067,
      "endSec": 83.34
    },
    {
      "text": "gaya",
      "startSec": 83.34,
      "endSec": 83.559
    },
    {
      "text": "Alpha",
      "startSec": 83.559,
      "endSec": 83.832,
      "isKeyword": true
    },
    {
      "text": "Flight.",
      "startSec": 83.832,
      "endSec": 84.258,
      "isKeyword": true
    },
    {
      "text": "Sable",
      "startSec": 84.687,
      "endSec": 84.965,
      "isKeyword": true
    },
    {
      "text": "sukses",
      "startSec": 84.965,
      "endSec": 85.298
    },
    {
      "text": "ngebekuin",
      "startSec": 85.298,
      "endSec": 85.798
    },
    {
      "text": "sensor",
      "startSec": 85.798,
      "endSec": 86.131
    },
    {
      "text": "armor",
      "startSec": 86.131,
      "endSec": 86.408
    },
    {
      "text": "Vindicator",
      "startSec": 86.408,
      "endSec": 86.963,
      "isKeyword": true
    },
    {
      "text": "sampai",
      "startSec": 86.963,
      "endSec": 87.296
    },
    {
      "text": "jatuh",
      "startSec": 87.296,
      "endSec": 87.574
    },
    {
      "text": "nabrak",
      "startSec": 87.574,
      "endSec": 87.907
    },
    {
      "text": "kamp",
      "startSec": 87.907,
      "endSec": 88.129
    },
    {
      "text": "Mehta.",
      "startSec": 88.129,
      "endSec": 88.506,
      "isKeyword": true
    },
    {
      "text": "Meski",
      "startSec": 88.959,
      "endSec": 89.225
    },
    {
      "text": "kena",
      "startSec": 89.225,
      "endSec": 89.437
    },
    {
      "text": "sengatan",
      "startSec": 89.437,
      "endSec": 89.863
    },
    {
      "text": "serangan",
      "startSec": 89.863,
      "endSec": 90.288
    },
    {
      "text": "jantung",
      "startSec": 90.288,
      "endSec": 90.659,
      "isKeyword": true
    },
    {
      "text": "kedua,",
      "startSec": 90.659,
      "endSec": 91.047
    },
    {
      "text": "Logan",
      "startSec": 91.047,
      "endSec": 91.313,
      "isKeyword": true
    },
    {
      "text": "tetep",
      "startSec": 91.313,
      "endSec": 91.579
    },
    {
      "text": "nahan",
      "startSec": 91.579,
      "endSec": 91.844
    },
    {
      "text": "sampai",
      "startSec": 91.844,
      "endSec": 92.163
    },
    {
      "text": "Deepfake",
      "startSec": 92.163,
      "endSec": 92.588,
      "isKeyword": true
    },
    {
      "text": "berhasil",
      "startSec": 92.588,
      "endSec": 93.013
    },
    {
      "text": "ngerebut",
      "startSec": 93.013,
      "endSec": 93.438
    },
    {
      "text": "remot",
      "startSec": 93.438,
      "endSec": 93.704,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 93.704,
      "endSec": 93.863
    },
    {
      "text": "dilempar",
      "startSec": 93.863,
      "endSec": 94.288
    },
    {
      "text": "ke",
      "startSec": 94.288,
      "endSec": 94.405
    },
    {
      "text": "Chowdown",
      "startSec": 94.405,
      "endSec": 94.83,
      "isKeyword": true
    },
    {
      "text": "buat",
      "startSec": 94.83,
      "endSec": 95.042
    },
    {
      "text": "ditelan,",
      "startSec": 95.042,
      "endSec": 95.537
    },
    {
      "text": "bikin",
      "startSec": 95.537,
      "endSec": 95.802
    },
    {
      "text": "Mehta",
      "startSec": 95.802,
      "endSec": 96.068,
      "isKeyword": true
    },
    {
      "text": "kepaksa",
      "startSec": 96.068,
      "endSec": 96.44
    },
    {
      "text": "narik",
      "startSec": 96.44,
      "endSec": 96.705
    },
    {
      "text": "mundur",
      "startSec": 96.705,
      "endSec": 97.024
    },
    {
      "text": "pasukan.",
      "startSec": 97.024,
      "endSec": 97.492
    },
    {
      "text": "Pindah",
      "startSec": 97.492,
      "endSec": 97.912
    },
    {
      "text": "ke",
      "startSec": 97.912,
      "endSec": 98.066
    },
    {
      "text": "kamp",
      "startSec": 98.066,
      "endSec": 98.346
    },
    {
      "text": "baru,",
      "startSec": 98.346,
      "endSec": 98.787
    },
    {
      "text": "hubungan",
      "startSec": 98.787,
      "endSec": 99.347
    },
    {
      "text": "Logan",
      "startSec": 99.347,
      "endSec": 99.697,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 99.697,
      "endSec": 99.907
    },
    {
      "text": "Sable",
      "startSec": 99.907,
      "endSec": 100.257,
      "isKeyword": true
    },
    {
      "text": "makin",
      "startSec": 100.257,
      "endSec": 100.608
    },
    {
      "text": "intim.",
      "startSec": 100.608,
      "endSec": 101.084
    },
    {
      "text": "Pas",
      "startSec": 101.734,
      "endSec": 101.933
    },
    {
      "text": "anak",
      "startSec": 101.933,
      "endSec": 102.2
    },
    {
      "text": "mutan",
      "startSec": 102.2,
      "endSec": 102.533
    },
    {
      "text": "bernama",
      "startSec": 102.533,
      "endSec": 102.999
    },
    {
      "text": "Tushar",
      "startSec": 102.999,
      "endSec": 103.398,
      "isKeyword": true
    },
    {
      "text": "ilang,",
      "startSec": 103.398,
      "endSec": 103.884
    },
    {
      "text": "Logan",
      "startSec": 103.884,
      "endSec": 104.217,
      "isKeyword": true
    },
    {
      "text": "ngejar",
      "startSec": 104.217,
      "endSec": 104.617
    },
    {
      "text": "ke",
      "startSec": 104.617,
      "endSec": 104.763
    },
    {
      "text": "gua",
      "startSec": 104.763,
      "endSec": 104.963
    },
    {
      "text": "dan",
      "startSec": 104.963,
      "endSec": 105.162
    },
    {
      "text": "maksa",
      "startSec": 105.162,
      "endSec": 105.495
    },
    {
      "text": "naluri",
      "startSec": 105.495,
      "endSec": 105.895
    },
    {
      "text": "berserker-nya",
      "startSec": 105.895,
      "endSec": 106.694
    },
    {
      "text": "buat",
      "startSec": 106.694,
      "endSec": 106.96
    },
    {
      "text": "ngebantai",
      "startSec": 106.96,
      "endSec": 107.559
    },
    {
      "text": "mutan",
      "startSec": 107.559,
      "endSec": 107.892
    },
    {
      "text": "parasit",
      "startSec": 107.892,
      "endSec": 108.358
    },
    {
      "text": "Coldbug",
      "startSec": 108.358,
      "endSec": 108.824,
      "isKeyword": true
    },
    {
      "text": "demi",
      "startSec": 108.824,
      "endSec": 109.091
    },
    {
      "text": "nyelametin",
      "startSec": 109.091,
      "endSec": 109.756
    },
    {
      "text": "Tushar.",
      "startSec": 109.756,
      "endSec": 110.276,
      "isKeyword": true
    },
    {
      "text": "Di",
      "startSec": 111.001,
      "endSec": 111.145
    },
    {
      "text": "waktu",
      "startSec": 111.145,
      "endSec": 111.472
    },
    {
      "text": "yang",
      "startSec": 111.472,
      "endSec": 111.734
    },
    {
      "text": "sama,",
      "startSec": 111.734,
      "endSec": 112.147
    },
    {
      "text": "The",
      "startSec": 112.147,
      "endSec": 112.343
    },
    {
      "text": "Adamantine",
      "startSec": 112.343,
      "endSec": 112.998,
      "isKeyword": true
    },
    {
      "text": "mulai",
      "startSec": 112.998,
      "endSec": 113.325
    },
    {
      "text": "gerilya",
      "startSec": 113.325,
      "endSec": 113.783
    },
    {
      "text": "lagi,",
      "startSec": 113.783,
      "endSec": 114.196
    },
    {
      "text": "ngebantai",
      "startSec": 114.196,
      "endSec": 114.785
    },
    {
      "text": "tentara",
      "startSec": 114.785,
      "endSec": 115.244
    },
    {
      "text": "bayaran,",
      "startSec": 115.244,
      "endSec": 115.852
    },
    {
      "text": "dan",
      "startSec": 115.852,
      "endSec": 116.049
    },
    {
      "text": "ngumumin",
      "startSec": 116.049,
      "endSec": 116.573
    },
    {
      "text": "kalau",
      "startSec": 116.573,
      "endSec": 116.9
    },
    {
      "text": "era",
      "startSec": 116.9,
      "endSec": 117.096
    },
    {
      "text": "Romulus",
      "startSec": 117.096,
      "endSec": 117.555,
      "isKeyword": true
    },
    {
      "text": "udah",
      "startSec": 117.555,
      "endSec": 117.817
    },
    {
      "text": "kelar",
      "startSec": 117.817,
      "endSec": 118.144
    },
    {
      "text": "karena",
      "startSec": 118.144,
      "endSec": 118.537
    },
    {
      "text": "bakal",
      "startSec": 118.537,
      "endSec": 118.864
    },
    {
      "text": "ada",
      "startSec": 118.864,
      "endSec": 119.061
    },
    {
      "text": "'dewa",
      "startSec": 119.061,
      "endSec": 119.323
    },
    {
      "text": "muda'",
      "startSec": 119.323,
      "endSec": 119.585
    },
    {
      "text": "pengganti.",
      "startSec": 119.585,
      "endSec": 120.292
    },
    {
      "text": "Benar",
      "startSec": 120.86,
      "endSec": 121.17
    },
    {
      "text": "aja,",
      "startSec": 121.17,
      "endSec": 121.499
    },
    {
      "text": "pas",
      "startSec": 121.499,
      "endSec": 121.685
    },
    {
      "text": "nyium",
      "startSec": 121.685,
      "endSec": 121.995
    },
    {
      "text": "bau",
      "startSec": 121.995,
      "endSec": 122.181
    },
    {
      "text": "darah",
      "startSec": 122.181,
      "endSec": 122.491
    },
    {
      "text": "di",
      "startSec": 122.491,
      "endSec": 122.628
    },
    {
      "text": "hutan",
      "startSec": 122.628,
      "endSec": 122.938
    },
    {
      "text": "sekitar",
      "startSec": 122.938,
      "endSec": 123.372
    },
    {
      "text": "kamp,",
      "startSec": 123.372,
      "endSec": 123.763
    },
    {
      "text": "Logan",
      "startSec": 123.763,
      "endSec": 124.073,
      "isKeyword": true
    },
    {
      "text": "nemuin",
      "startSec": 124.073,
      "endSec": 124.445
    },
    {
      "text": "mayat",
      "startSec": 124.445,
      "endSec": 124.755
    },
    {
      "text": "Romulus",
      "startSec": 124.755,
      "endSec": 125.189,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 125.189,
      "endSec": 125.438
    },
    {
      "text": "udah",
      "startSec": 125.438,
      "endSec": 125.686
    },
    {
      "text": "tercabik-cabik.",
      "startSec": 125.686,
      "endSec": 126.604
    },
    {
      "text": "Muncul",
      "startSec": 127.196,
      "endSec": 127.553
    },
    {
      "text": "Hercules",
      "startSec": 127.553,
      "endSec": 128.029,
      "isKeyword": true
    },
    {
      "text": "bermata",
      "startSec": 128.029,
      "endSec": 128.445
    },
    {
      "text": "emas",
      "startSec": 128.445,
      "endSec": 128.683,
      "isKeyword": true
    },
    {
      "text": "megang",
      "startSec": 128.683,
      "endSec": 129.04
    },
    {
      "text": "gada",
      "startSec": 129.04,
      "endSec": 129.278,
      "isKeyword": true
    },
    {
      "text": "Adamantine",
      "startSec": 129.278,
      "endSec": 129.873,
      "isKeyword": true
    },
    {
      "text": "berlumuran",
      "startSec": 129.873,
      "endSec": 130.467
    },
    {
      "text": "darah",
      "startSec": 130.467,
      "endSec": 130.765
    },
    {
      "text": "karena",
      "startSec": 130.765,
      "endSec": 131.122
    },
    {
      "text": "udah",
      "startSec": 131.122,
      "endSec": 131.36
    },
    {
      "text": "dirasuki",
      "startSec": 131.36,
      "endSec": 131.836
    },
    {
      "text": "entitas",
      "startSec": 131.836,
      "endSec": 132.252
    },
    {
      "text": "emas",
      "startSec": 132.252,
      "endSec": 132.49,
      "isKeyword": true
    },
    {
      "text": "itu",
      "startSec": 132.49,
      "endSec": 132.668
    },
    {
      "text": "sebagai",
      "startSec": 132.668,
      "endSec": 133.085
    },
    {
      "text": "juara",
      "startSec": 133.085,
      "endSec": 133.382
    },
    {
      "text": "barunya.",
      "startSec": 133.382,
      "endSec": 133.906
    },
    {
      "text": "Sable",
      "startSec": 134.472,
      "endSec": 134.755,
      "isKeyword": true
    },
    {
      "text": "dilempar",
      "startSec": 134.755,
      "endSec": 135.208
    },
    {
      "text": "sampai",
      "startSec": 135.208,
      "endSec": 135.548
    },
    {
      "text": "pingsan,",
      "startSec": 135.548,
      "endSec": 136.075
    },
    {
      "text": "Logan",
      "startSec": 136.075,
      "endSec": 136.358,
      "isKeyword": true
    },
    {
      "text": "dihajar",
      "startSec": 136.358,
      "endSec": 136.755
    },
    {
      "text": "nembus",
      "startSec": 136.755,
      "endSec": 137.095
    },
    {
      "text": "kamp",
      "startSec": 137.095,
      "endSec": 137.321
    },
    {
      "text": "Morlocks",
      "startSec": 137.321,
      "endSec": 137.774,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 137.774,
      "endSec": 137.899
    },
    {
      "text": "tengah",
      "startSec": 137.899,
      "endSec": 138.239
    },
    {
      "text": "badai",
      "startSec": 138.239,
      "endSec": 138.522
    },
    {
      "text": "sementara",
      "startSec": 138.522,
      "endSec": 139.032
    },
    {
      "text": "warga",
      "startSec": 139.032,
      "endSec": 139.315
    },
    {
      "text": "dievakuasi.",
      "startSec": 139.315,
      "endSec": 139.984
    },
    {
      "text": "Secara",
      "startSec": 140.561,
      "endSec": 140.891
    },
    {
      "text": "mengejutkan,",
      "startSec": 140.891,
      "endSec": 141.622
    },
    {
      "text": "cakar",
      "startSec": 141.622,
      "endSec": 141.897
    },
    {
      "text": "adamantium",
      "startSec": 141.897,
      "endSec": 142.447,
      "isKeyword": true
    },
    {
      "text": "Logan",
      "startSec": 142.447,
      "endSec": 142.722,
      "isKeyword": true
    },
    {
      "text": "berhasil",
      "startSec": 142.722,
      "endSec": 143.162
    },
    {
      "text": "ngebela",
      "startSec": 143.162,
      "endSec": 143.547
    },
    {
      "text": "gada",
      "startSec": 143.547,
      "endSec": 143.767,
      "isKeyword": true
    },
    {
      "text": "Adamantine",
      "startSec": 143.767,
      "endSec": 144.317,
      "isKeyword": true
    },
    {
      "text": "Hercules",
      "startSec": 144.317,
      "endSec": 144.757,
      "isKeyword": true
    },
    {
      "text": "jadi",
      "startSec": 144.757,
      "endSec": 144.977
    },
    {
      "text": "dua.",
      "startSec": 144.977,
      "endSec": 145.241
    },
    {
      "text": "Pas",
      "startSec": 145.778,
      "endSec": 145.942
    },
    {
      "text": "keduanya",
      "startSec": 145.942,
      "endSec": 146.381
    },
    {
      "text": "mau",
      "startSec": 146.381,
      "endSec": 146.546
    },
    {
      "text": "nyerang",
      "startSec": 146.546,
      "endSec": 146.93
    },
    {
      "text": "balik,",
      "startSec": 146.93,
      "endSec": 147.331
    },
    {
      "text": "energi",
      "startSec": 147.331,
      "endSec": 147.66
    },
    {
      "text": "biru",
      "startSec": 147.66,
      "endSec": 147.88
    },
    {
      "text": "turun",
      "startSec": 147.88,
      "endSec": 148.154
    },
    {
      "text": "dari",
      "startSec": 148.154,
      "endSec": 148.374
    },
    {
      "text": "langit",
      "startSec": 148.374,
      "endSec": 148.703
    },
    {
      "text": "dan",
      "startSec": 148.703,
      "endSec": 148.868
    },
    {
      "text": "ngebekuin",
      "startSec": 148.868,
      "endSec": 149.362
    },
    {
      "text": "mereka",
      "startSec": 149.362,
      "endSec": 149.691
    },
    {
      "text": "berdua,",
      "startSec": 149.691,
      "endSec": 150.147
    },
    {
      "text": "ternyata",
      "startSec": 150.147,
      "endSec": 150.586
    },
    {
      "text": "dewi",
      "startSec": 150.586,
      "endSec": 150.806
    },
    {
      "text": "Athena",
      "startSec": 150.806,
      "endSec": 151.135,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 151.135,
      "endSec": 151.355
    },
    {
      "text": "muncul!",
      "startSec": 151.355,
      "endSec": 151.783
    },
    {
      "text": "Jadi",
      "startSec": 152.479,
      "endSec": 152.658
    },
    {
      "text": "di",
      "startSec": 152.658,
      "endSec": 152.757
    },
    {
      "text": "Arc",
      "startSec": 152.757,
      "endSec": 152.892,
      "isKeyword": true
    },
    {
      "text": "3",
      "startSec": 152.892,
      "endSec": 153.251
    },
    {
      "text": "ini,",
      "startSec": 153.251,
      "endSec": 153.489
    },
    {
      "text": "Logan",
      "startSec": 153.489,
      "endSec": 153.714,
      "isKeyword": true
    },
    {
      "text": "nggak",
      "startSec": 153.714,
      "endSec": 153.938
    },
    {
      "text": "cuma",
      "startSec": 153.938,
      "endSec": 154.118
    },
    {
      "text": "berjuang",
      "startSec": 154.118,
      "endSec": 154.477
    },
    {
      "text": "ngelindungin",
      "startSec": 154.477,
      "endSec": 155.016
    },
    {
      "text": "mutan",
      "startSec": 155.016,
      "endSec": 155.24
    },
    {
      "text": "baru",
      "startSec": 155.24,
      "endSec": 155.42
    },
    {
      "text": "dan",
      "startSec": 155.42,
      "endSec": 155.555
    },
    {
      "text": "nahan",
      "startSec": 155.555,
      "endSec": 155.779
    },
    {
      "text": "serangan",
      "startSec": 155.779,
      "endSec": 156.138
    },
    {
      "text": "jantung",
      "startSec": 156.138,
      "endSec": 156.453,
      "isKeyword": true
    },
    {
      "text": "dari",
      "startSec": 156.453,
      "endSec": 156.632
    },
    {
      "text": "dalam",
      "startSec": 156.632,
      "endSec": 156.857
    },
    {
      "text": "tubuhnya",
      "startSec": 156.857,
      "endSec": 157.216
    },
    {
      "text": "sendiri,",
      "startSec": 157.216,
      "endSec": 157.634
    },
    {
      "text": "tapi",
      "startSec": 157.634,
      "endSec": 157.813
    },
    {
      "text": "juga",
      "startSec": 157.813,
      "endSec": 157.993
    },
    {
      "text": "berhadapan",
      "startSec": 157.993,
      "endSec": 158.442
    },
    {
      "text": "langsung",
      "startSec": 158.442,
      "endSec": 158.801
    },
    {
      "text": "sama",
      "startSec": 158.801,
      "endSec": 158.981
    },
    {
      "text": "ancaman",
      "startSec": 158.981,
      "endSec": 159.295
    },
    {
      "text": "The",
      "startSec": 159.295,
      "endSec": 159.43
    },
    {
      "text": "Adamantine",
      "startSec": 159.43,
      "endSec": 159.879,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 159.879,
      "endSec": 160.058
    },
    {
      "text": "makin",
      "startSec": 160.058,
      "endSec": 160.283
    },
    {
      "text": "buas",
      "startSec": 160.283,
      "endSec": 160.463
    },
    {
      "text": "lewat",
      "startSec": 160.463,
      "endSec": 160.687
    },
    {
      "text": "tubuh",
      "startSec": 160.687,
      "endSec": 160.912
    },
    {
      "text": "Hercules.",
      "startSec": 160.912,
      "endSec": 161.352,
      "isKeyword": true
    },
    {
      "text": "Menurut",
      "startSec": 161.522,
      "endSec": 162.04
    },
    {
      "text": "lo,",
      "startSec": 162.04,
      "endSec": 162.374
    },
    {
      "text": "bakal",
      "startSec": 162.374,
      "endSec": 162.744
    },
    {
      "text": "sebrutal",
      "startSec": 162.744,
      "endSec": 163.337
    },
    {
      "text": "apa",
      "startSec": 163.337,
      "endSec": 163.559
    },
    {
      "text": "kelanjutannya",
      "startSec": 163.559,
      "endSec": 164.522
    },
    {
      "text": "pas",
      "startSec": 164.522,
      "endSec": 164.745
    },
    {
      "text": "Athena",
      "startSec": 164.745,
      "endSec": 165.189,
      "isKeyword": true
    },
    {
      "text": "turun",
      "startSec": 165.189,
      "endSec": 165.56
    },
    {
      "text": "tangan",
      "startSec": 165.56,
      "endSec": 166.004
    },
    {
      "text": "di",
      "startSec": 166.004,
      "endSec": 166.167
    },
    {
      "text": "Arc",
      "startSec": 166.167,
      "endSec": 166.39,
      "isKeyword": true
    },
    {
      "text": "4?",
      "startSec": 166.39,
      "endSec": 167.116
    },
    {
      "text": "Tulis",
      "startSec": 167.116,
      "endSec": 167.486
    },
    {
      "text": "di",
      "startSec": 167.486,
      "endSec": 167.649
    },
    {
      "text": "bawah!",
      "startSec": 167.649,
      "endSec": 168.153,
      "isKeyword": true
    }
  ]
} as const;
