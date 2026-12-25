import type { ClaySticker } from "../components/EplClayGifVideo";
import type { EduWordTiming } from "../components/EduClayScene";

export type EplGabunganScene = {
  readonly id: string;
  readonly sceneNumber: 1 | 2 | 3;
  readonly headerBadge: string;
  readonly headerSubLabel: string;
  readonly headerTitle: string;
  readonly accentColor: string;
  readonly gifFile: string;
  readonly audioFile: string;
  readonly audioDurationSec: number;
  readonly durationFrames: number;
  readonly stickers: readonly ClaySticker[];
  readonly words: readonly EduWordTiming[];
};

export type EplGabunganConfig = {
  readonly id: string;
  readonly bumperKicker: string;
  readonly bumperTitle: string;
  readonly bumperSubtitle: string;
  readonly accentColor: string;
  readonly bumperFrames: number;
  readonly totalFrames: number;
  readonly scenes: readonly EplGabunganScene[];
};

export const EPL_DESEMBER_GABUNGAN: EplGabunganConfig = {
  "id": "EplDesemberGabunganClay",
  "bumperKicker": "CLAY ANALISA • PEKAN KE-14",
  "bumperTitle": "KLASEMEN LIGA INGGRIS",
  "bumperSubtitle": "UPDATE 10 DESEMBER 2026",
  "accentColor": "#EF4444",
  "bumperFrames": 75,
  "totalFrames": 2709,
  "scenes": [
    {
      "id": "scene1",
      "sceneNumber": 1,
      "headerBadge": "SCENE 1 / 3 • ANALISA KLASEMEN",
      "headerSubLabel": "PEKAN KE-14 • 10 DES 2026",
      "headerTitle": "STRATEGI PAPAN ATAS EPL",
      "accentColor": "#EF4444",
      "gifFile": "Gemini_Generated_Gif_xobn8vxobn8vxobn.gif",
      "audioFile": "vo-epl-gabungan-s1.mp3",
      "audioDurationSec": 34.769,
      "durationFrames": 1058,
      "stickers": [
        {
          "id": "s1-arsenal",
          "emoji": "🏆",
          "title": "ARSENAL #1 • 31 POIN",
          "subtitle": "UNGGUL +4 CITY • +6 LIVERPOOL",
          "bg": "#EF4444",
          "textColor": "#FFFFFF",
          "startSec": 5.44,
          "endSec": 14.12,
          "position": "top-right",
          "rotateDeg": 3
        },
        {
          "id": "s1-rice",
          "emoji": "🛡️",
          "title": "11 KEBOBOLAN SAJA!",
          "subtitle": "MOTOR TENGAH: DECLAN RICE",
          "bg": "#1E293B",
          "textColor": "#FEF08A",
          "startSec": 14.46,
          "endSec": 20.3,
          "position": "left",
          "rotateDeg": -3
        },
        {
          "id": "s1-city",
          "emoji": "⚡",
          "title": "CITY: 27 GOL / 17 BOBOL",
          "subtitle": "RAWAN TRANSISI CEPAT!",
          "bg": "#38BDF8",
          "textColor": "#0A0E17",
          "startSec": 20.65,
          "endSec": 29.58,
          "position": "right",
          "rotateDeg": 3
        },
        {
          "id": "s1-kejutan",
          "emoji": "🔥",
          "title": "BRIGHTON #4 • LEEDS #5",
          "subtitle": "KANGKANGI CHELSEA & SPURS!",
          "bg": "#FACC15",
          "textColor": "#0A0E17",
          "startSec": 29.93,
          "endSec": 34.75,
          "position": "bottom-center",
          "rotateDeg": -2
        }
      ],
      "words": [
        {
          "text": "Pekan",
          "startSec": 0.133,
          "endSec": 0.399
        },
        {
          "text": "ke-14",
          "startSec": 0.399,
          "endSec": 1.038
        },
        {
          "text": "Liga",
          "startSec": 1.038,
          "endSec": 1.251
        },
        {
          "text": "Inggris",
          "startSec": 1.251,
          "endSec": 1.623
        },
        {
          "text": "sudah",
          "startSec": 1.623,
          "endSec": 1.889
        },
        {
          "text": "lewat,",
          "startSec": 1.889,
          "endSec": 2.293
        },
        {
          "text": "dan",
          "startSec": 2.293,
          "endSec": 2.453
        },
        {
          "text": "peta",
          "startSec": 2.453,
          "endSec": 2.666
        },
        {
          "text": "persaingannya",
          "startSec": 2.666,
          "endSec": 3.357
        },
        {
          "text": "makin",
          "startSec": 3.357,
          "endSec": 3.623
        },
        {
          "text": "panas!",
          "startSec": 3.623,
          "endSec": 4.006
        },
        {
          "text": "Arsenal",
          "startSec": 4.398,
          "endSec": 4.794,
          "isKeyword": true
        },
        {
          "text": "masih",
          "startSec": 4.794,
          "endSec": 5.076
        },
        {
          "text": "nyaman",
          "startSec": 5.076,
          "endSec": 5.415
        },
        {
          "text": "di",
          "startSec": 5.415,
          "endSec": 5.539
        },
        {
          "text": "puncak",
          "startSec": 5.539,
          "endSec": 5.877,
          "isKeyword": true
        },
        {
          "text": "dengan",
          "startSec": 5.877,
          "endSec": 6.216
        },
        {
          "text": "31",
          "startSec": 6.216,
          "endSec": 6.837,
          "isKeyword": true
        },
        {
          "text": "poin,",
          "startSec": 6.837,
          "endSec": 7.21
        },
        {
          "text": "unggul",
          "startSec": 7.21,
          "endSec": 7.549
        },
        {
          "text": "4",
          "startSec": 7.549,
          "endSec": 7.831
        },
        {
          "text": "angka",
          "startSec": 7.831,
          "endSec": 8.113
        },
        {
          "text": "dari",
          "startSec": 8.113,
          "endSec": 8.339
        },
        {
          "text": "Manchester",
          "startSec": 8.339,
          "endSec": 8.903
        },
        {
          "text": "City",
          "startSec": 8.903,
          "endSec": 9.129,
          "isKeyword": true
        },
        {
          "text": "di",
          "startSec": 9.129,
          "endSec": 9.253
        },
        {
          "text": "posisi",
          "startSec": 9.253,
          "endSec": 9.592
        },
        {
          "text": "dua",
          "startSec": 9.592,
          "endSec": 9.762
        },
        {
          "text": "dan",
          "startSec": 9.762,
          "endSec": 9.931
        },
        {
          "text": "6",
          "startSec": 9.931,
          "endSec": 10.213
        },
        {
          "text": "angka",
          "startSec": 10.213,
          "endSec": 10.495
        },
        {
          "text": "dari",
          "startSec": 10.495,
          "endSec": 10.721
        },
        {
          "text": "Liverpool",
          "startSec": 10.721,
          "endSec": 11.229,
          "isKeyword": true
        },
        {
          "text": "di",
          "startSec": 11.229,
          "endSec": 11.354
        },
        {
          "text": "posisi",
          "startSec": 11.354,
          "endSec": 11.692
        },
        {
          "text": "tiga.",
          "startSec": 11.692,
          "endSec": 12.042
        },
        {
          "text": "Secara",
          "startSec": 12.808,
          "endSec": 13.144
        },
        {
          "text": "strategi,",
          "startSec": 13.144,
          "endSec": 13.737
        },
        {
          "text": "Arsenal",
          "startSec": 13.737,
          "endSec": 14.129,
          "isKeyword": true
        },
        {
          "text": "tampil",
          "startSec": 14.129,
          "endSec": 14.465
        },
        {
          "text": "pragmatis",
          "startSec": 14.465,
          "endSec": 14.969
        },
        {
          "text": "dan",
          "startSec": 14.969,
          "endSec": 15.137
        },
        {
          "text": "solid,",
          "startSec": 15.137,
          "endSec": 15.562
        },
        {
          "text": "baru",
          "startSec": 15.562,
          "endSec": 15.786
        },
        {
          "text": "kebobolan",
          "startSec": 15.786,
          "endSec": 16.29
        },
        {
          "text": "11",
          "startSec": 16.29,
          "endSec": 16.794,
          "isKeyword": true
        },
        {
          "text": "gol",
          "startSec": 16.794,
          "endSec": 16.962
        },
        {
          "text": "dari",
          "startSec": 16.962,
          "endSec": 17.185
        },
        {
          "text": "14",
          "startSec": 17.185,
          "endSec": 17.689,
          "isKeyword": true
        },
        {
          "text": "laga",
          "startSec": 17.689,
          "endSec": 17.913
        },
        {
          "text": "berkat",
          "startSec": 17.913,
          "endSec": 18.249
        },
        {
          "text": "kontrol",
          "startSec": 18.249,
          "endSec": 18.641
        },
        {
          "text": "lini",
          "startSec": 18.641,
          "endSec": 18.865
        },
        {
          "text": "tengah",
          "startSec": 18.865,
          "endSec": 19.2
        },
        {
          "text": "Declan",
          "startSec": 19.2,
          "endSec": 19.536
        },
        {
          "text": "Rice.",
          "startSec": 19.536,
          "endSec": 19.883,
          "isKeyword": true
        },
        {
          "text": "Sebaliknya,",
          "startSec": 20.649,
          "endSec": 21.321
        },
        {
          "text": "City",
          "startSec": 21.321,
          "endSec": 21.534,
          "isKeyword": true
        },
        {
          "text": "subur",
          "startSec": 21.534,
          "endSec": 21.8
        },
        {
          "text": "bareng",
          "startSec": 21.8,
          "endSec": 22.12
        },
        {
          "text": "Chelsea",
          "startSec": 22.12,
          "endSec": 22.493,
          "isKeyword": true
        },
        {
          "text": "dengan",
          "startSec": 22.493,
          "endSec": 22.813
        },
        {
          "text": "27",
          "startSec": 22.813,
          "endSec": 23.399,
          "isKeyword": true
        },
        {
          "text": "gol,",
          "startSec": 23.399,
          "endSec": 23.697
        },
        {
          "text": "tapi",
          "startSec": 23.697,
          "endSec": 23.91
        },
        {
          "text": "sudah",
          "startSec": 23.91,
          "endSec": 24.177
        },
        {
          "text": "kebobolan",
          "startSec": 24.177,
          "endSec": 24.656
        },
        {
          "text": "17",
          "startSec": 24.656,
          "endSec": 25.136,
          "isKeyword": true
        },
        {
          "text": "gol",
          "startSec": 25.136,
          "endSec": 25.296
        },
        {
          "text": "karena",
          "startSec": 25.296,
          "endSec": 25.615
        },
        {
          "text": "garis",
          "startSec": 25.615,
          "endSec": 25.882
        },
        {
          "text": "pertahanan",
          "startSec": 25.882,
          "endSec": 26.415
        },
        {
          "text": "tinggi",
          "startSec": 26.415,
          "endSec": 26.734
        },
        {
          "text": "mereka",
          "startSec": 26.734,
          "endSec": 27.054
        },
        {
          "text": "kerap",
          "startSec": 27.054,
          "endSec": 27.321
        },
        {
          "text": "kecolongan",
          "startSec": 27.321,
          "endSec": 27.853
        },
        {
          "text": "transisi",
          "startSec": 27.853,
          "endSec": 28.28
        },
        {
          "text": "cepat.",
          "startSec": 28.28,
          "endSec": 28.663
        },
        {
          "text": "Sementara",
          "startSec": 29.481,
          "endSec": 29.926
        },
        {
          "text": "Brighton",
          "startSec": 29.926,
          "endSec": 30.322,
          "isKeyword": true
        },
        {
          "text": "di",
          "startSec": 30.322,
          "endSec": 30.431
        },
        {
          "text": "posisi",
          "startSec": 30.431,
          "endSec": 30.728
        },
        {
          "text": "empat",
          "startSec": 30.728,
          "endSec": 30.975
        },
        {
          "text": "dan",
          "startSec": 30.975,
          "endSec": 31.123
        },
        {
          "text": "Leeds",
          "startSec": 31.123,
          "endSec": 31.371,
          "isKeyword": true
        },
        {
          "text": "United",
          "startSec": 31.371,
          "endSec": 31.668
        },
        {
          "text": "di",
          "startSec": 31.668,
          "endSec": 31.776
        },
        {
          "text": "posisi",
          "startSec": 31.776,
          "endSec": 32.073
        },
        {
          "text": "lima",
          "startSec": 32.073,
          "endSec": 32.271
        },
        {
          "text": "jadi",
          "startSec": 32.271,
          "endSec": 32.469
        },
        {
          "text": "kejutan",
          "startSec": 32.469,
          "endSec": 32.815
        },
        {
          "text": "besar",
          "startSec": 32.815,
          "endSec": 33.062
        },
        {
          "text": "yang",
          "startSec": 33.062,
          "endSec": 33.26
        },
        {
          "text": "mengangkangi",
          "startSec": 33.26,
          "endSec": 33.854
        },
        {
          "text": "Chelsea",
          "startSec": 33.854,
          "endSec": 34.2,
          "isKeyword": true
        },
        {
          "text": "dan",
          "startSec": 34.2,
          "endSec": 34.348
        },
        {
          "text": "Tottenham.",
          "startSec": 34.348,
          "endSec": 34.902,
          "isKeyword": true
        }
      ]
    },
    {
      "id": "scene2",
      "sceneNumber": 2,
      "headerBadge": "SCENE 2 / 3 • BADAI CEDERA",
      "headerSubLabel": "PERIODE FESTIVE DESEMBER",
      "headerTitle": "CEDERA & PELUANG TIM",
      "accentColor": "#F59E0B",
      "gifFile": "Gemini_Generated_Gif_eswuweswuweswuwe.gif",
      "audioFile": "vo-epl-gabungan-s2.mp3",
      "audioDurationSec": 29.283,
      "durationFrames": 893,
      "stickers": [
        {
          "id": "s2-liv",
          "emoji": "🚑",
          "title": "LIVERPOOL PINCANG!",
          "subtitle": "GRAVENBERCH, GAKPO, VAN DIJK",
          "bg": "#DC2626",
          "textColor": "#FFFFFF",
          "startSec": 6.03,
          "endSec": 10.78,
          "position": "left",
          "rotateDeg": -3
        },
        {
          "id": "s2-skors",
          "emoji": "🟥",
          "title": "KENA SKORSING!",
          "subtitle": "MAC ALLISTER & BARCOLA",
          "bg": "#FACC15",
          "textColor": "#0A0E17",
          "startSec": 11.08,
          "endSec": 16.3,
          "position": "top-right",
          "rotateDeg": 3
        },
        {
          "id": "s2-madrid",
          "emoji": "🚨",
          "title": "KALAH 2-4 VS MADRID",
          "subtitle": "ARSENAL TANPA SALIBA!",
          "bg": "#1E293B",
          "textColor": "#F87171",
          "startSec": 16.65,
          "endSec": 24.85,
          "position": "right",
          "rotateDeg": -3
        },
        {
          "id": "s2-haaland",
          "emoji": "🤖",
          "title": "HAALAND 12 GOL • LEEDS 4W",
          "subtitle": "PELUANG BESAR MENYALIP!",
          "bg": "#38BDF8",
          "textColor": "#0A0E17",
          "startSec": 25.2,
          "endSec": 29.27,
          "position": "bottom-center",
          "rotateDeg": 2
        }
      ],
      "words": [
        {
          "text": "Masuk",
          "startSec": 0.133,
          "endSec": 0.398
        },
        {
          "text": "ke",
          "startSec": 0.398,
          "endSec": 0.514
        },
        {
          "text": "periode",
          "startSec": 0.514,
          "endSec": 0.885
        },
        {
          "text": "festive",
          "startSec": 0.885,
          "endSec": 1.255
        },
        {
          "text": "Desember,",
          "startSec": 1.255,
          "endSec": 1.817
        },
        {
          "text": "kedalaman",
          "startSec": 1.817,
          "endSec": 2.293
        },
        {
          "text": "skuad",
          "startSec": 2.293,
          "endSec": 2.558
        },
        {
          "text": "jadi",
          "startSec": 2.558,
          "endSec": 2.769
        },
        {
          "text": "kunci,",
          "startSec": 2.769,
          "endSec": 3.172
        },
        {
          "text": "dan",
          "startSec": 3.172,
          "endSec": 3.33
        },
        {
          "text": "badai",
          "startSec": 3.33,
          "endSec": 3.595
        },
        {
          "text": "cedera",
          "startSec": 3.595,
          "endSec": 3.913,
          "isKeyword": true
        },
        {
          "text": "mulai",
          "startSec": 3.913,
          "endSec": 4.177
        },
        {
          "text": "mengancam",
          "startSec": 4.177,
          "endSec": 4.654
        },
        {
          "text": "tim",
          "startSec": 4.654,
          "endSec": 4.812
        },
        {
          "text": "papan",
          "startSec": 4.812,
          "endSec": 5.077
        },
        {
          "text": "atas.",
          "startSec": 5.077,
          "endSec": 5.405
        },
        {
          "text": "Liverpool",
          "startSec": 6.028,
          "endSec": 6.518,
          "isKeyword": true
        },
        {
          "text": "paling",
          "startSec": 6.518,
          "endSec": 6.844
        },
        {
          "text": "pincang:",
          "startSec": 6.844,
          "endSec": 7.366
        },
        {
          "text": "Gravenberch",
          "startSec": 7.366,
          "endSec": 7.965
        },
        {
          "text": "dan",
          "startSec": 7.965,
          "endSec": 8.128
        },
        {
          "text": "Gakpo",
          "startSec": 8.128,
          "endSec": 8.4
        },
        {
          "text": "cedera,",
          "startSec": 8.4,
          "endSec": 8.868,
          "isKeyword": true
        },
        {
          "text": "Van",
          "startSec": 8.868,
          "endSec": 9.031
        },
        {
          "text": "Dijk",
          "startSec": 9.031,
          "endSec": 9.248
        },
        {
          "text": "diragukan",
          "startSec": 9.248,
          "endSec": 9.738
        },
        {
          "text": "karena",
          "startSec": 9.738,
          "endSec": 10.064
        },
        {
          "text": "lutut",
          "startSec": 10.064,
          "endSec": 10.336
        },
        {
          "text": "bengkak,",
          "startSec": 10.336,
          "endSec": 10.858
        },
        {
          "text": "plus",
          "startSec": 10.858,
          "endSec": 11.076
        },
        {
          "text": "Mac",
          "startSec": 11.076,
          "endSec": 11.239
        },
        {
          "text": "Allister",
          "startSec": 11.239,
          "endSec": 11.674
        },
        {
          "text": "dan",
          "startSec": 11.674,
          "endSec": 11.837
        },
        {
          "text": "Bradley",
          "startSec": 11.837,
          "endSec": 12.218
        },
        {
          "text": "Barcola",
          "startSec": 12.218,
          "endSec": 12.599
        },
        {
          "text": "kena",
          "startSec": 12.599,
          "endSec": 12.816
        },
        {
          "text": "skorsing",
          "startSec": 12.816,
          "endSec": 13.251,
          "isKeyword": true
        },
        {
          "text": "jelang",
          "startSec": 13.251,
          "endSec": 13.578
        },
        {
          "text": "lawan",
          "startSec": 13.578,
          "endSec": 13.85
        },
        {
          "text": "Leeds.",
          "startSec": 13.85,
          "endSec": 14.241,
          "isKeyword": true
        },
        {
          "text": "Arsenal",
          "startSec": 14.952,
          "endSec": 15.292,
          "isKeyword": true
        },
        {
          "text": "juga",
          "startSec": 15.292,
          "endSec": 15.486
        },
        {
          "text": "perlu",
          "startSec": 15.486,
          "endSec": 15.729
        },
        {
          "text": "waspada",
          "startSec": 15.729,
          "endSec": 16.069
        },
        {
          "text": "setelah",
          "startSec": 16.069,
          "endSec": 16.408
        },
        {
          "text": "kalah",
          "startSec": 16.408,
          "endSec": 16.651
        },
        {
          "text": "2-4",
          "startSec": 16.651,
          "endSec": 17.185,
          "isKeyword": true
        },
        {
          "text": "dari",
          "startSec": 17.185,
          "endSec": 17.379
        },
        {
          "text": "Real",
          "startSec": 17.379,
          "endSec": 17.573
        },
        {
          "text": "Madrid",
          "startSec": 17.573,
          "endSec": 17.864,
          "isKeyword": true
        },
        {
          "text": "di",
          "startSec": 17.864,
          "endSec": 17.971
        },
        {
          "text": "Liga",
          "startSec": 17.971,
          "endSec": 18.165
        },
        {
          "text": "Champions",
          "startSec": 18.165,
          "endSec": 18.602
        },
        {
          "text": "dini",
          "startSec": 18.602,
          "endSec": 18.796
        },
        {
          "text": "hari",
          "startSec": 18.796,
          "endSec": 18.99
        },
        {
          "text": "tadi",
          "startSec": 18.99,
          "endSec": 19.184
        },
        {
          "text": "tanpa",
          "startSec": 19.184,
          "endSec": 19.427
        },
        {
          "text": "Saliba,",
          "startSec": 19.427,
          "endSec": 19.844,
          "isKeyword": true
        },
        {
          "text": "sementara",
          "startSec": 19.844,
          "endSec": 20.281
        },
        {
          "text": "Brighton",
          "startSec": 20.281,
          "endSec": 20.669,
          "isKeyword": true
        },
        {
          "text": "kehilangan",
          "startSec": 20.669,
          "endSec": 21.155
        },
        {
          "text": "kapten",
          "startSec": 21.155,
          "endSec": 21.446
        },
        {
          "text": "Lewis",
          "startSec": 21.446,
          "endSec": 21.688
        },
        {
          "text": "Dunk.",
          "startSec": 21.688,
          "endSec": 21.989
        },
        {
          "text": "Kondisi",
          "startSec": 22.718,
          "endSec": 23.052
        },
        {
          "text": "ini",
          "startSec": 23.052,
          "endSec": 23.195
        },
        {
          "text": "justru",
          "startSec": 23.195,
          "endSec": 23.482
        },
        {
          "text": "membuka",
          "startSec": 23.482,
          "endSec": 23.816
        },
        {
          "text": "peluang",
          "startSec": 23.816,
          "endSec": 24.15
        },
        {
          "text": "besar",
          "startSec": 24.15,
          "endSec": 24.388
        },
        {
          "text": "buat",
          "startSec": 24.388,
          "endSec": 24.579
        },
        {
          "text": "Man",
          "startSec": 24.579,
          "endSec": 24.722
        },
        {
          "text": "City",
          "startSec": 24.722,
          "endSec": 24.913,
          "isKeyword": true
        },
        {
          "text": "dengan",
          "startSec": 24.913,
          "endSec": 25.199
        },
        {
          "text": "12",
          "startSec": 25.199,
          "endSec": 25.629,
          "isKeyword": true
        },
        {
          "text": "gol",
          "startSec": 25.629,
          "endSec": 25.772
        },
        {
          "text": "Erling",
          "startSec": 25.772,
          "endSec": 26.058
        },
        {
          "text": "Haaland",
          "startSec": 26.058,
          "endSec": 26.392,
          "isKeyword": true
        },
        {
          "text": "serta",
          "startSec": 26.392,
          "endSec": 26.63
        },
        {
          "text": "Leeds",
          "startSec": 26.63,
          "endSec": 26.869,
          "isKeyword": true
        },
        {
          "text": "yang",
          "startSec": 26.869,
          "endSec": 27.06
        },
        {
          "text": "sedang",
          "startSec": 27.06,
          "endSec": 27.346
        },
        {
          "text": "on",
          "startSec": 27.346,
          "endSec": 27.451
        },
        {
          "text": "fire",
          "startSec": 27.451,
          "endSec": 27.642
        },
        {
          "text": "menang",
          "startSec": 27.642,
          "endSec": 27.928
        },
        {
          "text": "empat",
          "startSec": 27.928,
          "endSec": 28.167
        },
        {
          "text": "kali",
          "startSec": 28.167,
          "endSec": 28.357
        },
        {
          "text": "dari",
          "startSec": 28.357,
          "endSec": 28.548
        },
        {
          "text": "lima",
          "startSec": 28.548,
          "endSec": 28.739
        },
        {
          "text": "laga",
          "startSec": 28.739,
          "endSec": 28.93
        },
        {
          "text": "terakhir.",
          "startSec": 28.93,
          "endSec": 29.417
        }
      ]
    },
    {
      "id": "scene3",
      "sceneNumber": 3,
      "headerBadge": "SCENE 3 / 3 • OPINI & PREDIKSI",
      "headerSubLabel": "ARAH KLASEMEN PARUH MUSIM",
      "headerTitle": "ARSENAL ATAU MAN CITY?",
      "accentColor": "#38BDF8",
      "gifFile": "Gemini_Generated_Gif_v65tixv65tixv65t.gif",
      "audioFile": "vo-epl-gabungan-s3.mp3",
      "audioDurationSec": 21.969,
      "durationFrames": 683,
      "stickers": [
        {
          "id": "s3-fav",
          "emoji": "👑",
          "title": "FAVORIT PARUH MUSIM",
          "subtitle": "ARSENAL JANGAN JEMAWA!",
          "bg": "#EF4444",
          "textColor": "#FFFFFF",
          "startSec": 2.87,
          "endSec": 6.14,
          "position": "top-right",
          "rotateDeg": 3
        },
        {
          "id": "s3-tipis",
          "emoji": "⚠️",
          "title": "4 POIN TIPIS BANGET!",
          "subtitle": "CITY SIAP TIKUNG KAPAN SAJA",
          "bg": "#FACC15",
          "textColor": "#0A0E17",
          "startSec": 6.49,
          "endSec": 0.25,
          "position": "left",
          "rotateDeg": -3
        },
        {
          "id": "s3-cta",
          "emoji": "💬",
          "title": "ARSENAL ATAU MAN CITY?",
          "subtitle": "TULIS PREDIKSI DI KOMENTAR!",
          "bg": "#22C55E",
          "textColor": "#052E16",
          "startSec": 0.38,
          "endSec": 21.95,
          "position": "bottom-center",
          "rotateDeg": -2
        }
      ],
      "words": [
        {
          "text": "Jujur",
          "startSec": 0.133,
          "endSec": 0.384
        },
        {
          "text": "menurut",
          "startSec": 0.384,
          "endSec": 0.735
        },
        {
          "text": "opini",
          "startSec": 0.735,
          "endSec": 0.986
        },
        {
          "text": "saya",
          "startSec": 0.986,
          "endSec": 1.187
        },
        {
          "text": "per",
          "startSec": 1.187,
          "endSec": 1.337
        },
        {
          "text": "10",
          "startSec": 1.337,
          "endSec": 1.588
        },
        {
          "text": "Desember",
          "startSec": 1.588,
          "endSec": 1.989
        },
        {
          "text": "ini,",
          "startSec": 1.989,
          "endSec": 2.27
        },
        {
          "text": "Arsenal",
          "startSec": 2.27,
          "endSec": 2.622,
          "isKeyword": true
        },
        {
          "text": "masih",
          "startSec": 2.622,
          "endSec": 2.872
        },
        {
          "text": "favorit",
          "startSec": 2.872,
          "endSec": 3.224,
          "isKeyword": true
        },
        {
          "text": "terkuat",
          "startSec": 3.224,
          "endSec": 3.575
        },
        {
          "text": "juara",
          "startSec": 3.575,
          "endSec": 3.826
        },
        {
          "text": "paruh",
          "startSec": 3.826,
          "endSec": 4.076
        },
        {
          "text": "musim,",
          "startSec": 4.076,
          "endSec": 4.458
        },
        {
          "text": "tapi",
          "startSec": 4.458,
          "endSec": 4.658
        },
        {
          "text": "mereka",
          "startSec": 4.658,
          "endSec": 4.959
        },
        {
          "text": "nggak",
          "startSec": 4.959,
          "endSec": 5.21
        },
        {
          "text": "boleh",
          "startSec": 5.21,
          "endSec": 5.461
        },
        {
          "text": "jemawa.",
          "startSec": 5.461,
          "endSec": 5.872
        },
        {
          "text": "Unggul",
          "startSec": 6.49,
          "endSec": 6.78
        },
        {
          "text": "4",
          "startSec": 6.78,
          "endSec": 7.022
        },
        {
          "text": "poin",
          "startSec": 7.022,
          "endSec": 7.215
        },
        {
          "text": "atas",
          "startSec": 7.215,
          "endSec": 7.408
        },
        {
          "text": "Man",
          "startSec": 7.408,
          "endSec": 7.553
        },
        {
          "text": "City",
          "startSec": 7.553,
          "endSec": 7.746,
          "isKeyword": true
        },
        {
          "text": "itu",
          "startSec": 7.746,
          "endSec": 7.891
        },
        {
          "text": "tipis",
          "startSec": 7.891,
          "endSec": 8.133
        },
        {
          "text": "banget,",
          "startSec": 8.133,
          "endSec": 8.548
        },
        {
          "text": "dan",
          "startSec": 8.548,
          "endSec": 8.693
        },
        {
          "text": "kalau",
          "startSec": 8.693,
          "endSec": 8.935
        },
        {
          "text": "Arteta",
          "startSec": 8.935,
          "endSec": 9.225,
          "isKeyword": true
        },
        {
          "text": "gagal",
          "startSec": 9.225,
          "endSec": 9.466
        },
        {
          "text": "jaga",
          "startSec": 9.466,
          "endSec": 9.66
        },
        {
          "text": "kebugaran",
          "startSec": 9.66,
          "endSec": 10.094
        },
        {
          "text": "pemain",
          "startSec": 10.094,
          "endSec": 10.384
        },
        {
          "text": "intinya,",
          "startSec": 10.384,
          "endSec": 10.848
        },
        {
          "text": "City",
          "startSec": 10.848,
          "endSec": 11.041,
          "isKeyword": true
        },
        {
          "text": "siap",
          "startSec": 11.041,
          "endSec": 11.234
        },
        {
          "text": "menyalip",
          "startSec": 11.234,
          "endSec": 11.621,
          "isKeyword": true
        },
        {
          "text": "kapan",
          "startSec": 11.621,
          "endSec": 11.862
        },
        {
          "text": "saja,",
          "startSec": 11.862,
          "endSec": 12.181
        },
        {
          "text": "sementara",
          "startSec": 12.181,
          "endSec": 12.616
        },
        {
          "text": "posisi",
          "startSec": 12.616,
          "endSec": 12.906
        },
        {
          "text": "tiga",
          "startSec": 12.906,
          "endSec": 13.099
        },
        {
          "text": "Liverpool",
          "startSec": 13.099,
          "endSec": 13.534,
          "isKeyword": true
        },
        {
          "text": "rawan",
          "startSec": 13.534,
          "endSec": 13.776
        },
        {
          "text": "disalip",
          "startSec": 13.776,
          "endSec": 14.114
        },
        {
          "text": "Brighton",
          "startSec": 14.114,
          "endSec": 14.5,
          "isKeyword": true
        },
        {
          "text": "atau",
          "startSec": 14.5,
          "endSec": 14.693
        },
        {
          "text": "Leeds.",
          "startSec": 14.693,
          "endSec": 15.041,
          "isKeyword": true
        },
        {
          "text": "Menurut",
          "startSec": 15.715,
          "endSec": 16.025
        },
        {
          "text": "kalian,",
          "startSec": 16.025,
          "endSec": 16.406
        },
        {
          "text": "apakah",
          "startSec": 16.406,
          "endSec": 16.671
        },
        {
          "text": "Arsenal",
          "startSec": 16.671,
          "endSec": 16.981,
          "isKeyword": true
        },
        {
          "text": "bakal",
          "startSec": 16.981,
          "endSec": 17.202
        },
        {
          "text": "tetap",
          "startSec": 17.202,
          "endSec": 17.424
        },
        {
          "text": "kokoh",
          "startSec": 17.424,
          "endSec": 17.645
        },
        {
          "text": "di",
          "startSec": 17.645,
          "endSec": 17.742
        },
        {
          "text": "puncak",
          "startSec": 17.742,
          "endSec": 18.008,
          "isKeyword": true
        },
        {
          "text": "sampai",
          "startSec": 18.008,
          "endSec": 18.273
        },
        {
          "text": "tahun",
          "startSec": 18.273,
          "endSec": 18.495
        },
        {
          "text": "baru,",
          "startSec": 18.495,
          "endSec": 18.787
        },
        {
          "text": "atau",
          "startSec": 18.787,
          "endSec": 18.964
        },
        {
          "text": "justru",
          "startSec": 18.964,
          "endSec": 19.229
        },
        {
          "text": "Man",
          "startSec": 19.229,
          "endSec": 19.362
        },
        {
          "text": "City",
          "startSec": 19.362,
          "endSec": 19.539,
          "isKeyword": true
        },
        {
          "text": "yang",
          "startSec": 19.539,
          "endSec": 19.716
        },
        {
          "text": "menikung?",
          "startSec": 19.716,
          "endSec": 20.167
        },
        {
          "text": "Tulis",
          "startSec": 20.536,
          "endSec": 20.751
        },
        {
          "text": "prediksi",
          "startSec": 20.751,
          "endSec": 21.096
        },
        {
          "text": "kalian",
          "startSec": 21.096,
          "endSec": 21.354
        },
        {
          "text": "di",
          "startSec": 21.354,
          "endSec": 21.448
        },
        {
          "text": "kolom",
          "startSec": 21.448,
          "endSec": 21.663
        },
        {
          "text": "komentar!",
          "startSec": 21.663,
          "endSec": 22.102,
          "isKeyword": true
        }
      ]
    }
  ]
} as const;
