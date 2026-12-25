import type { EduWordTiming } from "../components/EduClayScene";

export type AvengersDoomsdayClipConfig = {
  readonly id: string;
  readonly audioFile: string;
  readonly popSfxFile: string;
  readonly audioDurationSec: number;
  readonly totalFrames: number;
  readonly sceneFrames: {
    readonly scene1: { readonly from: number; readonly duration: number };
    readonly scene2: { readonly from: number; readonly duration: number; readonly worthyFrame: number };
    readonly scene3: { readonly from: number; readonly duration: number; readonly switchFrame: number };
    readonly scene4: { readonly from: number; readonly duration: number };
  };
  readonly images: {
    readonly scene1: string;
    readonly scene2: string;
    readonly scene3: string;
    readonly scene4: string;
  };
  readonly words: readonly EduWordTiming[];
};

export const AVENGERS_DOOMSDAY_CLIP_DATA: AvengersDoomsdayClipConfig = {
  "id": "AvengersDoomsdayClipPreview",
  "audioFile": "vo-avengers-doomsday-clip.mp3",
  "popSfxFile": "pop.mp3",
  "audioDurationSec": 66.142,
  "totalFrames": 2018,
  "sceneFrames": {
    "scene1": {
      "from": 0,
      "duration": 354
    },
    "scene2": {
      "from": 354,
      "duration": 594,
      "worthyFrame": 328
    },
    "scene3": {
      "from": 948,
      "duration": 537,
      "switchFrame": 346
    },
    "scene4": {
      "from": 1485,
      "duration": 533
    }
  },
  "images": {
    "scene1": "avengers-doomsday-clip/scene01.jpg",
    "scene2": "avengers-doomsday-clip/scene02.jpg",
    "scene3": "avengers-doomsday-clip/scene03.jpg",
    "scene4": "avengers-doomsday-clip/scene04.jpg"
  },
  "words": [
    {
      "text": "Klip",
      "startSec": 0.133,
      "endSec": 0.36
    },
    {
      "text": "resmi",
      "startSec": 0.36,
      "endSec": 0.644
    },
    {
      "text": "terbaru",
      "startSec": 0.644,
      "endSec": 1.041
    },
    {
      "text": "Avengers:",
      "startSec": 1.041,
      "endSec": 1.625,
      "isKeyword": true
    },
    {
      "text": "Doomsday",
      "startSec": 1.625,
      "endSec": 2.079,
      "isKeyword": true
    },
    {
      "text": "baru",
      "startSec": 2.079,
      "endSec": 2.306
    },
    {
      "text": "saja",
      "startSec": 2.306,
      "endSec": 2.533
    },
    {
      "text": "dirilis",
      "startSec": 2.533,
      "endSec": 2.93
    },
    {
      "text": "Marvel,",
      "startSec": 2.93,
      "endSec": 3.401,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 3.401,
      "endSec": 3.571
    },
    {
      "text": "dalam",
      "startSec": 3.571,
      "endSec": 3.855
    },
    {
      "text": "empat",
      "startSec": 3.855,
      "endSec": 4.139
    },
    {
      "text": "puluh",
      "startSec": 4.139,
      "endSec": 4.422
    },
    {
      "text": "delapan",
      "startSec": 4.422,
      "endSec": 4.819
    },
    {
      "text": "detik",
      "startSec": 4.819,
      "endSec": 5.103
    },
    {
      "text": "saja,",
      "startSec": 5.103,
      "endSec": 5.46
    },
    {
      "text": "reuni",
      "startSec": 5.46,
      "endSec": 5.744
    },
    {
      "text": "Thor",
      "startSec": 5.744,
      "endSec": 5.971,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 5.971,
      "endSec": 6.141
    },
    {
      "text": "Steve",
      "startSec": 6.141,
      "endSec": 6.425,
      "isKeyword": true
    },
    {
      "text": "Rogers",
      "startSec": 6.425,
      "endSec": 6.765,
      "isKeyword": true
    },
    {
      "text": "ini",
      "startSec": 6.765,
      "endSec": 6.935
    },
    {
      "text": "langsung",
      "startSec": 6.935,
      "endSec": 7.389
    },
    {
      "text": "ngebongkar",
      "startSec": 7.389,
      "endSec": 7.957
    },
    {
      "text": "tiga",
      "startSec": 7.957,
      "endSec": 8.184
    },
    {
      "text": "petunjuk",
      "startSec": 8.184,
      "endSec": 8.637
    },
    {
      "text": "gila",
      "startSec": 8.637,
      "endSec": 8.864
    },
    {
      "text": "jelang",
      "startSec": 8.864,
      "endSec": 9.205
    },
    {
      "text": "tayang",
      "startSec": 9.205,
      "endSec": 9.545
    },
    {
      "text": "18",
      "startSec": 9.545,
      "endSec": 10.056,
      "isKeyword": true
    },
    {
      "text": "Desember",
      "startSec": 10.056,
      "endSec": 10.51,
      "isKeyword": true
    },
    {
      "text": "nanti!",
      "startSec": 10.51,
      "endSec": 10.895
    },
    {
      "text": "Pertama,",
      "startSec": 11.797,
      "endSec": 12.356
    },
    {
      "text": "lihat",
      "startSec": 12.356,
      "endSec": 12.656
    },
    {
      "text": "ekspresi",
      "startSec": 12.656,
      "endSec": 13.136
    },
    {
      "text": "syok",
      "startSec": 13.136,
      "endSec": 13.376
    },
    {
      "text": "Thor",
      "startSec": 13.376,
      "endSec": 13.616,
      "isKeyword": true
    },
    {
      "text": "saat",
      "startSec": 13.616,
      "endSec": 13.857
    },
    {
      "text": "pertama",
      "startSec": 13.857,
      "endSec": 14.277
    },
    {
      "text": "kali",
      "startSec": 14.277,
      "endSec": 14.517
    },
    {
      "text": "melihat",
      "startSec": 14.517,
      "endSec": 14.937
    },
    {
      "text": "Steve",
      "startSec": 14.937,
      "endSec": 15.237,
      "isKeyword": true
    },
    {
      "text": "muncul,",
      "startSec": 15.237,
      "endSec": 15.736
    },
    {
      "text": "dia",
      "startSec": 15.736,
      "endSec": 15.916
    },
    {
      "text": "sampai",
      "startSec": 15.916,
      "endSec": 16.276
    },
    {
      "text": "bilang",
      "startSec": 16.276,
      "endSec": 16.636
    },
    {
      "text": "mustahil",
      "startSec": 16.636,
      "endSec": 17.117
    },
    {
      "text": "dan",
      "startSec": 17.117,
      "endSec": 17.297
    },
    {
      "text": "hampir",
      "startSec": 17.297,
      "endSec": 17.657
    },
    {
      "text": "menebas",
      "startSec": 17.657,
      "endSec": 18.077
    },
    {
      "text": "kepalanya",
      "startSec": 18.077,
      "endSec": 18.617
    },
    {
      "text": "karena",
      "startSec": 18.617,
      "endSec": 18.978
    },
    {
      "text": "mengira",
      "startSec": 18.978,
      "endSec": 19.398
    },
    {
      "text": "itu",
      "startSec": 19.398,
      "endSec": 19.578
    },
    {
      "text": "tipuan!",
      "startSec": 19.578,
      "endSec": 20.046
    },
    {
      "text": "Tapi",
      "startSec": 20.716,
      "endSec": 20.948
    },
    {
      "text": "begitu",
      "startSec": 20.948,
      "endSec": 21.296
    },
    {
      "text": "Steve",
      "startSec": 21.296,
      "endSec": 21.586,
      "isKeyword": true
    },
    {
      "text": "mengulurkan",
      "startSec": 21.586,
      "endSec": 22.224
    },
    {
      "text": "tangan",
      "startSec": 22.224,
      "endSec": 22.572
    },
    {
      "text": "dan",
      "startSec": 22.572,
      "endSec": 22.746
    },
    {
      "text": "Mjolnir",
      "startSec": 22.746,
      "endSec": 23.152,
      "isKeyword": true
    },
    {
      "text": "langsung",
      "startSec": 23.152,
      "endSec": 23.616
    },
    {
      "text": "terbang",
      "startSec": 23.616,
      "endSec": 24.022
    },
    {
      "text": "mulus",
      "startSec": 24.022,
      "endSec": 24.312
    },
    {
      "text": "ke",
      "startSec": 24.312,
      "endSec": 24.44
    },
    {
      "text": "genggamannya,",
      "startSec": 24.44,
      "endSec": 25.269
    },
    {
      "text": "semuanya",
      "startSec": 25.269,
      "endSec": 25.733
    },
    {
      "text": "terjawab:",
      "startSec": 25.733,
      "endSec": 26.331
    },
    {
      "text": "dia",
      "startSec": 26.331,
      "endSec": 26.505
    },
    {
      "text": "bukan",
      "startSec": 26.505,
      "endSec": 26.795
    },
    {
      "text": "ilusi",
      "startSec": 26.795,
      "endSec": 27.085
    },
    {
      "text": "dan",
      "startSec": 27.085,
      "endSec": 27.259
    },
    {
      "text": "bukan",
      "startSec": 27.259,
      "endSec": 27.549
    },
    {
      "text": "varian",
      "startSec": 27.549,
      "endSec": 27.897,
      "isKeyword": true
    },
    {
      "text": "jahat,",
      "startSec": 27.897,
      "endSec": 28.32
    },
    {
      "text": "tapi",
      "startSec": 28.32,
      "endSec": 28.552
    },
    {
      "text": "benar-benar",
      "startSec": 28.552,
      "endSec": 29.132
    },
    {
      "text": "Steve",
      "startSec": 29.132,
      "endSec": 29.422,
      "isKeyword": true
    },
    {
      "text": "Rogers",
      "startSec": 29.422,
      "endSec": 29.77,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 29.77,
      "endSec": 30.002
    },
    {
      "text": "masih",
      "startSec": 30.002,
      "endSec": 30.292
    },
    {
      "text": "worthy!",
      "startSec": 30.292,
      "endSec": 30.744
    },
    {
      "text": "Kedua,",
      "startSec": 31.595,
      "endSec": 32.024
    },
    {
      "text": "perhatikan",
      "startSec": 32.024,
      "endSec": 32.611
    },
    {
      "text": "ruangan",
      "startSec": 32.611,
      "endSec": 33.022
    },
    {
      "text": "pesawat",
      "startSec": 33.022,
      "endSec": 33.433
    },
    {
      "text": "dan",
      "startSec": 33.433,
      "endSec": 33.609
    },
    {
      "text": "sosok",
      "startSec": 33.609,
      "endSec": 33.903
    },
    {
      "text": "batu",
      "startSec": 33.903,
      "endSec": 34.138
    },
    {
      "text": "di",
      "startSec": 34.138,
      "endSec": 34.267
    },
    {
      "text": "awal",
      "startSec": 34.267,
      "endSec": 34.502
    },
    {
      "text": "klip,",
      "startSec": 34.502,
      "endSec": 34.872
    },
    {
      "text": "itu",
      "startSec": 34.872,
      "endSec": 35.048
    },
    {
      "text": "adalah",
      "startSec": 35.048,
      "endSec": 35.4
    },
    {
      "text": "The",
      "startSec": 35.4,
      "endSec": 35.576
    },
    {
      "text": "Thing",
      "startSec": 35.576,
      "endSec": 35.87,
      "isKeyword": true
    },
    {
      "text": "bersama",
      "startSec": 35.87,
      "endSec": 36.281
    },
    {
      "text": "kru",
      "startSec": 36.281,
      "endSec": 36.457
    },
    {
      "text": "Fantastic",
      "startSec": 36.457,
      "endSec": 36.986,
      "isKeyword": true
    },
    {
      "text": "Four!",
      "startSec": 36.986,
      "endSec": 37.326
    },
    {
      "text": "Artinya,",
      "startSec": 37.913,
      "endSec": 38.432
    },
    {
      "text": "reuni",
      "startSec": 38.432,
      "endSec": 38.711
    },
    {
      "text": "ikonik",
      "startSec": 38.711,
      "endSec": 39.046
    },
    {
      "text": "ini",
      "startSec": 39.046,
      "endSec": 39.214
    },
    {
      "text": "terjadi",
      "startSec": 39.214,
      "endSec": 39.604
    },
    {
      "text": "di",
      "startSec": 39.604,
      "endSec": 39.727
    },
    {
      "text": "pesawat",
      "startSec": 39.727,
      "endSec": 40.118
    },
    {
      "text": "lintas",
      "startSec": 40.118,
      "endSec": 40.453
    },
    {
      "text": "semesta",
      "startSec": 40.453,
      "endSec": 40.843
    },
    {
      "text": "milik",
      "startSec": 40.843,
      "endSec": 41.123
    },
    {
      "text": "Fantastic",
      "startSec": 41.123,
      "endSec": 41.625,
      "isKeyword": true
    },
    {
      "text": "Four,",
      "startSec": 41.625,
      "endSec": 41.976,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 41.976,
      "endSec": 42.144
    },
    {
      "text": "Thor",
      "startSec": 42.144,
      "endSec": 42.367,
      "isKeyword": true
    },
    {
      "text": "sudah",
      "startSec": 42.367,
      "endSec": 42.646
    },
    {
      "text": "dalam",
      "startSec": 42.646,
      "endSec": 42.925
    },
    {
      "text": "mode",
      "startSec": 42.925,
      "endSec": 43.148
    },
    {
      "text": "siaga",
      "startSec": 43.148,
      "endSec": 43.428
    },
    {
      "text": "penuh",
      "startSec": 43.428,
      "endSec": 43.707
    },
    {
      "text": "membawa",
      "startSec": 43.707,
      "endSec": 44.097
    },
    {
      "text": "Stormbreaker",
      "startSec": 44.097,
      "endSec": 44.767,
      "isKeyword": true
    },
    {
      "text": "sekaligus",
      "startSec": 44.767,
      "endSec": 45.269
    },
    {
      "text": "Mjolnir",
      "startSec": 45.269,
      "endSec": 45.66,
      "isKeyword": true
    },
    {
      "text": "karena",
      "startSec": 45.66,
      "endSec": 45.995
    },
    {
      "text": "ancaman",
      "startSec": 45.995,
      "endSec": 46.386
    },
    {
      "text": "Doctor",
      "startSec": 46.386,
      "endSec": 46.72,
      "isKeyword": true
    },
    {
      "text": "Doom",
      "startSec": 46.72,
      "endSec": 46.944,
      "isKeyword": true
    },
    {
      "text": "sudah",
      "startSec": 46.944,
      "endSec": 47.223
    },
    {
      "text": "menyatukan",
      "startSec": 47.223,
      "endSec": 47.781
    },
    {
      "text": "berbagai",
      "startSec": 47.781,
      "endSec": 48.227
    },
    {
      "text": "realitas!",
      "startSec": 48.227,
      "endSec": 48.774
    },
    {
      "text": "Jujur",
      "startSec": 49.504,
      "endSec": 49.772
    },
    {
      "text": "menurut",
      "startSec": 49.772,
      "endSec": 50.147
    },
    {
      "text": "gue,",
      "startSec": 50.147,
      "endSec": 50.431
    },
    {
      "text": "adegan",
      "startSec": 50.431,
      "endSec": 50.752
    },
    {
      "text": "Mjolnir",
      "startSec": 50.752,
      "endSec": 51.127,
      "isKeyword": true
    },
    {
      "text": "terbang",
      "startSec": 51.127,
      "endSec": 51.502
    },
    {
      "text": "ke",
      "startSec": 51.502,
      "endSec": 51.62
    },
    {
      "text": "tangan",
      "startSec": 51.62,
      "endSec": 51.941
    },
    {
      "text": "Steve",
      "startSec": 51.941,
      "endSec": 52.209,
      "isKeyword": true
    },
    {
      "text": "ini",
      "startSec": 52.209,
      "endSec": 52.37
    },
    {
      "text": "cara",
      "startSec": 52.37,
      "endSec": 52.584
    },
    {
      "text": "paling",
      "startSec": 52.584,
      "endSec": 52.905
    },
    {
      "text": "jenius",
      "startSec": 52.905,
      "endSec": 53.227
    },
    {
      "text": "dari",
      "startSec": 53.227,
      "endSec": 53.441
    },
    {
      "text": "Marvel",
      "startSec": 53.441,
      "endSec": 53.762,
      "isKeyword": true
    },
    {
      "text": "buat",
      "startSec": 53.762,
      "endSec": 53.977
    },
    {
      "text": "nyentuh",
      "startSec": 53.977,
      "endSec": 54.351
    },
    {
      "text": "nostalgia",
      "startSec": 54.351,
      "endSec": 54.833
    },
    {
      "text": "fans",
      "startSec": 54.833,
      "endSec": 55.048
    },
    {
      "text": "sekaligus",
      "startSec": 55.048,
      "endSec": 55.53
    },
    {
      "text": "ngebuktiin",
      "startSec": 55.53,
      "endSec": 56.065
    },
    {
      "text": "kalau",
      "startSec": 56.065,
      "endSec": 56.333
    },
    {
      "text": "ancaman",
      "startSec": 56.333,
      "endSec": 56.708
    },
    {
      "text": "Doomsday",
      "startSec": 56.708,
      "endSec": 57.136,
      "isKeyword": true
    },
    {
      "text": "memang",
      "startSec": 57.136,
      "endSec": 57.458
    },
    {
      "text": "butuh",
      "startSec": 57.458,
      "endSec": 57.726
    },
    {
      "text": "pemimpin",
      "startSec": 57.726,
      "endSec": 58.154
    },
    {
      "text": "sejati",
      "startSec": 58.154,
      "endSec": 58.475
    },
    {
      "text": "Avengers.",
      "startSec": 58.475,
      "endSec": 59,
      "isKeyword": true
    },
    {
      "text": "Kalau",
      "startSec": 59.757,
      "endSec": 60.023
    },
    {
      "text": "menurut",
      "startSec": 60.023,
      "endSec": 60.396
    },
    {
      "text": "kalian,",
      "startSec": 60.396,
      "endSec": 60.837
    },
    {
      "text": "Steve",
      "startSec": 60.837,
      "endSec": 61.104,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 61.104,
      "endSec": 61.221
    },
    {
      "text": "klip",
      "startSec": 61.221,
      "endSec": 61.433
    },
    {
      "text": "ini",
      "startSec": 61.433,
      "endSec": 61.593
    },
    {
      "text": "datang",
      "startSec": 61.593,
      "endSec": 61.912
    },
    {
      "text": "dari",
      "startSec": 61.912,
      "endSec": 62.125
    },
    {
      "text": "timeline",
      "startSec": 62.125,
      "endSec": 62.551,
      "isKeyword": true
    },
    {
      "text": "lama",
      "startSec": 62.551,
      "endSec": 62.764
    },
    {
      "text": "pas",
      "startSec": 62.764,
      "endSec": 62.923
    },
    {
      "text": "balikin",
      "startSec": 62.923,
      "endSec": 63.296
    },
    {
      "text": "Infinity",
      "startSec": 63.296,
      "endSec": 63.721,
      "isKeyword": true
    },
    {
      "text": "Stones",
      "startSec": 63.721,
      "endSec": 64.041,
      "isKeyword": true
    },
    {
      "text": "atau",
      "startSec": 64.041,
      "endSec": 64.253
    },
    {
      "text": "varian",
      "startSec": 64.253,
      "endSec": 64.573,
      "isKeyword": true
    },
    {
      "text": "semesta",
      "startSec": 64.573,
      "endSec": 64.945
    },
    {
      "text": "lain",
      "startSec": 64.945,
      "endSec": 65.158
    },
    {
      "text": "nih?",
      "startSec": 65.158,
      "endSec": 65.413
    },
    {
      "text": "Komen",
      "startSec": 65.413,
      "endSec": 65.679,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 65.679,
      "endSec": 65.796
    },
    {
      "text": "bawah",
      "startSec": 65.796,
      "endSec": 66.063,
      "isKeyword": true
    },
    {
      "text": "ya!",
      "startSec": 66.063,
      "endSec": 66.275
    }
  ]
} as const;
