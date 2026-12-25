import type { EduWordTiming } from "../components/EduClayScene";

export type MilesPart3Config = {
  readonly id: string;
  readonly audioFile: string;
  readonly popSfxFile: string;
  readonly audioDurationSec: number;
  readonly totalFrames: number;
  readonly sceneFrames: {
    readonly scene1: { readonly from: number; readonly duration: number };
    readonly scene2: { readonly from: number; readonly duration: number };
    readonly scene3: { readonly from: number; readonly duration: number };
    readonly scene4: { readonly from: number; readonly duration: number };
  };
  readonly gifs: {
    readonly scene1: string;
    readonly scene2: string;
    readonly scene3: string;
    readonly scene4: string;
  };
  readonly words: readonly EduWordTiming[];
};

export const MILES_MORALES_PART3_DATA: MilesPart3Config = {
  "id": "MilesMoralesPart3",
  "audioFile": "vo-miles-part3-master.mp3",
  "popSfxFile": "pop.mp3",
  "audioDurationSec": 79.125,
  "totalFrames": 2404,
  "sceneFrames": {
    "scene1": {
      "from": 0,
      "duration": 735
    },
    "scene2": {
      "from": 735,
      "duration": 551
    },
    "scene3": {
      "from": 1286,
      "duration": 525
    },
    "scene4": {
      "from": 1811,
      "duration": 593
    }
  },
  "gifs": {
    "scene1": "Gemini_Generated_Gif_88rnda88rnda88rn.gif",
    "scene2": "Gemini_Generated_Gif_bibjwrbibjwrbibj.gif",
    "scene3": "Gemini_Generated_Gif_79p3b679p3b679p3.gif",
    "scene4": "Gemini_Generated_Gif_rnrhsurnrhsurnrh.gif"
  },
  "words": [
    {
      "text": "Melanjutkan",
      "startSec": 0.133,
      "endSec": 0.832
    },
    {
      "text": "Part",
      "startSec": 0.832,
      "endSec": 1.087,
      "isKeyword": true
    },
    {
      "text": "2,",
      "startSec": 1.087,
      "endSec": 1.328
    },
    {
      "text": "ayah",
      "startSec": 1.328,
      "endSec": 1.583
    },
    {
      "text": "Miles,",
      "startSec": 1.583,
      "endSec": 2.015,
      "isKeyword": true
    },
    {
      "text": "Jefferson,",
      "startSec": 2.015,
      "endSec": 2.702,
      "isKeyword": true
    },
    {
      "text": "mengajaknya",
      "startSec": 2.702,
      "endSec": 3.401
    },
    {
      "text": "duduk",
      "startSec": 3.401,
      "endSec": 3.719
    },
    {
      "text": "di",
      "startSec": 3.719,
      "endSec": 3.846
    },
    {
      "text": "bangku",
      "startSec": 3.846,
      "endSec": 4.228
    },
    {
      "text": "taman",
      "startSec": 4.228,
      "endSec": 4.546
    },
    {
      "text": "Brooklyn",
      "startSec": 4.546,
      "endSec": 5.055,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 5.055,
      "endSec": 5.245
    },
    {
      "text": "akhirnya",
      "startSec": 5.245,
      "endSec": 5.754
    },
    {
      "text": "jujur",
      "startSec": 5.754,
      "endSec": 6.072
    },
    {
      "text": "bahwa",
      "startSec": 6.072,
      "endSec": 6.39
    },
    {
      "text": "Paman",
      "startSec": 6.39,
      "endSec": 6.708
    },
    {
      "text": "Aaron",
      "startSec": 6.708,
      "endSec": 7.026,
      "isKeyword": true
    },
    {
      "text": "adalah",
      "startSec": 7.026,
      "endSec": 7.407
    },
    {
      "text": "seorang",
      "startSec": 7.407,
      "endSec": 7.852
    },
    {
      "text": "pencuri.",
      "startSec": 7.852,
      "endSec": 8.52,
      "isKeyword": true
    },
    {
      "text": "Jefferson",
      "startSec": 8.52,
      "endSec": 9.128,
      "isKeyword": true
    },
    {
      "text": "bahkan",
      "startSec": 9.128,
      "endSec": 9.533
    },
    {
      "text": "mengungkap",
      "startSec": 9.533,
      "endSec": 10.209
    },
    {
      "text": "masa",
      "startSec": 10.209,
      "endSec": 10.479
    },
    {
      "text": "lalu",
      "startSec": 10.479,
      "endSec": 10.749
    },
    {
      "text": "kelamnya",
      "startSec": 10.749,
      "endSec": 11.29
    },
    {
      "text": "sendiri:",
      "startSec": 11.29,
      "endSec": 11.884
    },
    {
      "text": "sebelum",
      "startSec": 11.884,
      "endSec": 12.357
    },
    {
      "text": "Miles",
      "startSec": 12.357,
      "endSec": 12.695,
      "isKeyword": true
    },
    {
      "text": "lahir,",
      "startSec": 12.695,
      "endSec": 13.154
    },
    {
      "text": "ia",
      "startSec": 13.154,
      "endSec": 13.289
    },
    {
      "text": "dan",
      "startSec": 13.289,
      "endSec": 13.492
    },
    {
      "text": "Aaron",
      "startSec": 13.492,
      "endSec": 13.829,
      "isKeyword": true
    },
    {
      "text": "pernah",
      "startSec": 13.829,
      "endSec": 14.235
    },
    {
      "text": "masuk",
      "startSec": 14.235,
      "endSec": 14.573
    },
    {
      "text": "penjara",
      "startSec": 14.573,
      "endSec": 15.045,
      "isKeyword": true
    },
    {
      "text": "karena",
      "startSec": 15.045,
      "endSec": 15.451
    },
    {
      "text": "mencuri.",
      "startSec": 15.451,
      "endSec": 16.16
    },
    {
      "text": "Niat",
      "startSec": 16.16,
      "endSec": 16.418
    },
    {
      "text": "Miles",
      "startSec": 16.418,
      "endSec": 16.74,
      "isKeyword": true
    },
    {
      "text": "untuk",
      "startSec": 16.74,
      "endSec": 17.062
    },
    {
      "text": "mengaku",
      "startSec": 17.062,
      "endSec": 17.512
    },
    {
      "text": "punya",
      "startSec": 17.512,
      "endSec": 17.834
    },
    {
      "text": "kekuatan",
      "startSec": 17.834,
      "endSec": 18.35
    },
    {
      "text": "langsung",
      "startSec": 18.35,
      "endSec": 18.865
    },
    {
      "text": "batal",
      "startSec": 18.865,
      "endSec": 19.187
    },
    {
      "text": "begitu",
      "startSec": 19.187,
      "endSec": 19.573
    },
    {
      "text": "dua",
      "startSec": 19.573,
      "endSec": 19.766
    },
    {
      "text": "manusia",
      "startSec": 19.766,
      "endSec": 20.217
    },
    {
      "text": "super",
      "startSec": 20.217,
      "endSec": 20.539
    },
    {
      "text": "melintas",
      "startSec": 20.539,
      "endSec": 21.055
    },
    {
      "text": "di",
      "startSec": 21.055,
      "endSec": 21.183
    },
    {
      "text": "langit",
      "startSec": 21.183,
      "endSec": 21.57
    },
    {
      "text": "dan",
      "startSec": 21.57,
      "endSec": 21.763
    },
    {
      "text": "Jefferson",
      "startSec": 21.763,
      "endSec": 22.343,
      "isKeyword": true
    },
    {
      "text": "meluapkan",
      "startSec": 22.343,
      "endSec": 22.922
    },
    {
      "text": "kebenciannya",
      "startSec": 22.922,
      "endSec": 23.695
    },
    {
      "text": "pada",
      "startSec": 23.695,
      "endSec": 23.953
    },
    {
      "text": "mutan.",
      "startSec": 23.953,
      "endSec": 24.5,
      "isKeyword": true
    },
    {
      "text": "Pukul",
      "startSec": 24.5,
      "endSec": 24.825
    },
    {
      "text": "satu",
      "startSec": 24.825,
      "endSec": 25.084
    },
    {
      "text": "dini",
      "startSec": 25.084,
      "endSec": 25.344
    },
    {
      "text": "hari,",
      "startSec": 25.344,
      "endSec": 25.72
    },
    {
      "text": "Ganke",
      "startSec": 25.72,
      "endSec": 26.045,
      "isKeyword": true
    },
    {
      "text": "mengirim",
      "startSec": 26.045,
      "endSec": 26.564
    },
    {
      "text": "pesan",
      "startSec": 26.564,
      "endSec": 26.889
    },
    {
      "text": "teks",
      "startSec": 26.889,
      "endSec": 27.149
    },
    {
      "text": "berisi",
      "startSec": 27.149,
      "endSec": 27.538
    },
    {
      "text": "tautan",
      "startSec": 27.538,
      "endSec": 27.928
    },
    {
      "text": "artikel",
      "startSec": 27.928,
      "endSec": 28.382
    },
    {
      "text": "bahwa",
      "startSec": 28.382,
      "endSec": 28.707
    },
    {
      "text": "Miles",
      "startSec": 28.707,
      "endSec": 29.031,
      "isKeyword": true
    },
    {
      "text": "bukan",
      "startSec": 29.031,
      "endSec": 29.356
    },
    {
      "text": "mutan,",
      "startSec": 29.356,
      "endSec": 29.797,
      "isKeyword": true
    },
    {
      "text": "melainkan",
      "startSec": 29.797,
      "endSec": 30.381
    },
    {
      "text": "punya",
      "startSec": 30.381,
      "endSec": 30.706
    },
    {
      "text": "kekuatan",
      "startSec": 30.706,
      "endSec": 31.225
    },
    {
      "text": "laba-laba",
      "startSec": 31.225,
      "endSec": 31.745,
      "isKeyword": true
    },
    {
      "text": "persis",
      "startSec": 31.745,
      "endSec": 32.134
    },
    {
      "text": "seperti",
      "startSec": 32.134,
      "endSec": 32.589
    },
    {
      "text": "Spider-Man.",
      "startSec": 32.589,
      "endSec": 33.4,
      "isKeyword": true
    },
    {
      "text": "Penasaran",
      "startSec": 33.4,
      "endSec": 33.917
    },
    {
      "text": "dengan",
      "startSec": 33.917,
      "endSec": 34.261
    },
    {
      "text": "teori",
      "startSec": 34.261,
      "endSec": 34.548
    },
    {
      "text": "sahabatnya,",
      "startSec": 34.548,
      "endSec": 35.226
    },
    {
      "text": "Miles",
      "startSec": 35.226,
      "endSec": 35.513,
      "isKeyword": true
    },
    {
      "text": "mencoba",
      "startSec": 35.513,
      "endSec": 35.915
    },
    {
      "text": "menempelkan",
      "startSec": 35.915,
      "endSec": 36.547
    },
    {
      "text": "telapak",
      "startSec": 36.547,
      "endSec": 36.949
    },
    {
      "text": "tangannya",
      "startSec": 36.949,
      "endSec": 37.465
    },
    {
      "text": "ke",
      "startSec": 37.465,
      "endSec": 37.58
    },
    {
      "text": "dinding",
      "startSec": 37.58,
      "endSec": 37.982
    },
    {
      "text": "kamar,",
      "startSec": 37.982,
      "endSec": 38.373
    },
    {
      "text": "sampai",
      "startSec": 38.373,
      "endSec": 38.717
    },
    {
      "text": "akhirnya",
      "startSec": 38.717,
      "endSec": 39.176
    },
    {
      "text": "ia",
      "startSec": 39.176,
      "endSec": 39.291
    },
    {
      "text": "panik",
      "startSec": 39.291,
      "endSec": 39.578
    },
    {
      "text": "karena",
      "startSec": 39.578,
      "endSec": 39.923
    },
    {
      "text": "tubuhnya",
      "startSec": 39.923,
      "endSec": 40.382
    },
    {
      "text": "menempel",
      "startSec": 40.382,
      "endSec": 40.842
    },
    {
      "text": "terbalik",
      "startSec": 40.842,
      "endSec": 41.301,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 41.301,
      "endSec": 41.416
    },
    {
      "text": "langit-langit",
      "startSec": 41.416,
      "endSec": 42.105,
      "isKeyword": true
    },
    {
      "text": "kamar",
      "startSec": 42.105,
      "endSec": 42.392
    },
    {
      "text": "tidur.",
      "startSec": 42.392,
      "endSec": 42.88
    },
    {
      "text": "Keesokan",
      "startSec": 42.88,
      "endSec": 43.392
    },
    {
      "text": "harinya,",
      "startSec": 43.392,
      "endSec": 43.955
    },
    {
      "text": "Ganke",
      "startSec": 43.955,
      "endSec": 44.275,
      "isKeyword": true
    },
    {
      "text": "meyakinkan",
      "startSec": 44.275,
      "endSec": 44.915
    },
    {
      "text": "Miles",
      "startSec": 44.915,
      "endSec": 45.235,
      "isKeyword": true
    },
    {
      "text": "bahwa",
      "startSec": 45.235,
      "endSec": 45.555
    },
    {
      "text": "laba-laba",
      "startSec": 45.555,
      "endSec": 46.068,
      "isKeyword": true
    },
    {
      "text": "bernomor",
      "startSec": 46.068,
      "endSec": 46.58
    },
    {
      "text": "itu",
      "startSec": 46.58,
      "endSec": 46.772
    },
    {
      "text": "jelas",
      "startSec": 46.772,
      "endSec": 47.092
    },
    {
      "text": "hasil",
      "startSec": 47.092,
      "endSec": 47.412
    },
    {
      "text": "eksperimen",
      "startSec": 47.412,
      "endSec": 48.052,
      "isKeyword": true
    },
    {
      "text": "sains",
      "startSec": 48.052,
      "endSec": 48.372
    },
    {
      "text": "dan",
      "startSec": 48.372,
      "endSec": 48.564
    },
    {
      "text": "mengajaknya",
      "startSec": 48.564,
      "endSec": 49.268
    },
    {
      "text": "menemui",
      "startSec": 49.268,
      "endSec": 49.716
    },
    {
      "text": "Paman",
      "startSec": 49.716,
      "endSec": 50.036
    },
    {
      "text": "Aaron.",
      "startSec": 50.036,
      "endSec": 50.58,
      "isKeyword": true
    },
    {
      "text": "Namun",
      "startSec": 50.58,
      "endSec": 50.884
    },
    {
      "text": "setibanya",
      "startSec": 50.884,
      "endSec": 51.432
    },
    {
      "text": "di",
      "startSec": 51.432,
      "endSec": 51.554
    },
    {
      "text": "apartemen",
      "startSec": 51.554,
      "endSec": 52.102
    },
    {
      "text": "sang",
      "startSec": 52.102,
      "endSec": 52.345
    },
    {
      "text": "paman,",
      "startSec": 52.345,
      "endSec": 52.759
    },
    {
      "text": "pintu",
      "startSec": 52.759,
      "endSec": 53.063
    },
    {
      "text": "sudah",
      "startSec": 53.063,
      "endSec": 53.368
    },
    {
      "text": "tidak",
      "startSec": 53.368,
      "endSec": 53.672
    },
    {
      "text": "terkunci",
      "startSec": 53.672,
      "endSec": 54.159
    },
    {
      "text": "dan",
      "startSec": 54.159,
      "endSec": 54.342
    },
    {
      "text": "seluruh",
      "startSec": 54.342,
      "endSec": 54.768
    },
    {
      "text": "ruangan",
      "startSec": 54.768,
      "endSec": 55.194
    },
    {
      "text": "kosong",
      "startSec": 55.194,
      "endSec": 55.559,
      "isKeyword": true
    },
    {
      "text": "melompong.",
      "startSec": 55.559,
      "endSec": 56.32
    },
    {
      "text": "Paman",
      "startSec": 56.32,
      "endSec": 56.604
    },
    {
      "text": "Aaron",
      "startSec": 56.604,
      "endSec": 56.889,
      "isKeyword": true
    },
    {
      "text": "menghilang",
      "startSec": 56.889,
      "endSec": 57.458,
      "isKeyword": true
    },
    {
      "text": "begitu",
      "startSec": 57.458,
      "endSec": 57.799
    },
    {
      "text": "saja",
      "startSec": 57.799,
      "endSec": 58.027
    },
    {
      "text": "dalam",
      "startSec": 58.027,
      "endSec": 58.311
    },
    {
      "text": "semalam",
      "startSec": 58.311,
      "endSec": 58.709
    },
    {
      "text": "tanpa",
      "startSec": 58.709,
      "endSec": 58.994
    },
    {
      "text": "meninggalkan",
      "startSec": 58.994,
      "endSec": 59.676
    },
    {
      "text": "jejak.",
      "startSec": 59.676,
      "endSec": 60.16
    },
    {
      "text": "Dalam",
      "startSec": 60.353,
      "endSec": 60.617
    },
    {
      "text": "perjalanan",
      "startSec": 60.617,
      "endSec": 61.145
    },
    {
      "text": "pulang,",
      "startSec": 61.145,
      "endSec": 61.557
    },
    {
      "text": "mobil",
      "startSec": 61.557,
      "endSec": 61.821
    },
    {
      "text": "pemadam",
      "startSec": 61.821,
      "endSec": 62.191
    },
    {
      "text": "melintas",
      "startSec": 62.191,
      "endSec": 62.613
    },
    {
      "text": "menuju",
      "startSec": 62.613,
      "endSec": 62.93
    },
    {
      "text": "gedung",
      "startSec": 62.93,
      "endSec": 63.247
    },
    {
      "text": "apartemen",
      "startSec": 63.247,
      "endSec": 63.722
    },
    {
      "text": "yang",
      "startSec": 63.722,
      "endSec": 63.933
    },
    {
      "text": "terbakar",
      "startSec": 63.933,
      "endSec": 64.356,
      "isKeyword": true
    },
    {
      "text": "hebat",
      "startSec": 64.356,
      "endSec": 64.62
    },
    {
      "text": "dengan",
      "startSec": 64.62,
      "endSec": 64.936
    },
    {
      "text": "seorang",
      "startSec": 64.936,
      "endSec": 65.306
    },
    {
      "text": "wanita",
      "startSec": 65.306,
      "endSec": 65.623
    },
    {
      "text": "berteriak",
      "startSec": 65.623,
      "endSec": 66.098
    },
    {
      "text": "minta",
      "startSec": 66.098,
      "endSec": 66.362
    },
    {
      "text": "tolong",
      "startSec": 66.362,
      "endSec": 66.679
    },
    {
      "text": "dari",
      "startSec": 66.679,
      "endSec": 66.89
    },
    {
      "text": "lantai",
      "startSec": 66.89,
      "endSec": 67.207
    },
    {
      "text": "atas.",
      "startSec": 67.207,
      "endSec": 67.603
    },
    {
      "text": "Setelah",
      "startSec": 67.603,
      "endSec": 68.018
    },
    {
      "text": "sempat",
      "startSec": 68.018,
      "endSec": 68.373
    },
    {
      "text": "ragu",
      "startSec": 68.373,
      "endSec": 68.61
    },
    {
      "text": "karena",
      "startSec": 68.61,
      "endSec": 68.965
    },
    {
      "text": "takut",
      "startSec": 68.965,
      "endSec": 69.261
    },
    {
      "text": "ketahuan,",
      "startSec": 69.261,
      "endSec": 69.841
    },
    {
      "text": "Miles",
      "startSec": 69.841,
      "endSec": 70.137,
      "isKeyword": true
    },
    {
      "text": "menerobos",
      "startSec": 70.137,
      "endSec": 70.67
    },
    {
      "text": "garis",
      "startSec": 70.67,
      "endSec": 70.966
    },
    {
      "text": "polisi,",
      "startSec": 70.966,
      "endSec": 71.428
    },
    {
      "text": "menendang",
      "startSec": 71.428,
      "endSec": 71.961
    },
    {
      "text": "lepas",
      "startSec": 71.961,
      "endSec": 72.257
    },
    {
      "text": "sepatunya",
      "startSec": 72.257,
      "endSec": 72.79
    },
    {
      "text": "saat",
      "startSec": 72.79,
      "endSec": 73.027
    },
    {
      "text": "ditahan",
      "startSec": 73.027,
      "endSec": 73.442
    },
    {
      "text": "petugas,",
      "startSec": 73.442,
      "endSec": 73.963
    },
    {
      "text": "lalu",
      "startSec": 73.963,
      "endSec": 74.2
    },
    {
      "text": "melompat",
      "startSec": 74.2,
      "endSec": 74.673,
      "isKeyword": true
    },
    {
      "text": "super",
      "startSec": 74.673,
      "endSec": 74.969
    },
    {
      "text": "tinggi",
      "startSec": 74.969,
      "endSec": 75.325
    },
    {
      "text": "melampaui",
      "startSec": 75.325,
      "endSec": 75.858
    },
    {
      "text": "kepala",
      "startSec": 75.858,
      "endSec": 76.213
    },
    {
      "text": "mereka",
      "startSec": 76.213,
      "endSec": 76.568
    },
    {
      "text": "menuju",
      "startSec": 76.568,
      "endSec": 76.924
    },
    {
      "text": "gedung",
      "startSec": 76.924,
      "endSec": 77.279
    },
    {
      "text": "yang",
      "startSec": 77.279,
      "endSec": 77.516
    },
    {
      "text": "terbakar.",
      "startSec": 77.516,
      "endSec": 78.197,
      "isKeyword": true
    },
    {
      "text": "Lanjut",
      "startSec": 78.197,
      "endSec": 78.552
    },
    {
      "text": "Part",
      "startSec": 78.552,
      "endSec": 78.789,
      "isKeyword": true
    },
    {
      "text": "4",
      "startSec": 78.789,
      "endSec": 78.907,
      "isKeyword": true
    },
    {
      "text": "ya.",
      "startSec": 78.907,
      "endSec": 79.233
    }
  ]
} as const;
