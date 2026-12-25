import type { EduWordTiming } from "../components/EduClayScene";

export type MilesPart1Config = {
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

export const MILES_MORALES_PART1_DATA: MilesPart1Config = {
  "id": "MilesMoralesPart1",
  "audioFile": "vo-miles-part1-master.mp3",
  "popSfxFile": "pop.mp3",
  "audioDurationSec": 116.193,
  "totalFrames": 3520,
  "sceneFrames": {
    "scene1": {
      "from": 0,
      "duration": 898
    },
    "scene2": {
      "from": 898,
      "duration": 907
    },
    "scene3": {
      "from": 1805,
      "duration": 856
    },
    "scene4": {
      "from": 2661,
      "duration": 859
    }
  },
  "gifs": {
    "scene1": "Gemini_Generated_Gif_yqp7syqp7syqp7sy.gif",
    "scene2": "Gemini_Generated_Gif_ch7duuch7duuch7d.gif",
    "scene3": "Gemini_Generated_Gif_lwpgnwlwpgnwlwpg.gif",
    "scene4": "Gemini_Generated_Gif_yw0lwuyw0lwuyw0l.gif"
  },
  "words": [
    {
      "text": "Ini",
      "startSec": 0.133,
      "endSec": 0.399
    },
    {
      "text": "adalah",
      "startSec": 0.399,
      "endSec": 0.931
    },
    {
      "text": "awal",
      "startSec": 0.931,
      "endSec": 1.285
    },
    {
      "text": "kisah",
      "startSec": 1.285,
      "endSec": 1.728
    },
    {
      "text": "Miles",
      "startSec": 1.728,
      "endSec": 2.171,
      "isKeyword": true
    },
    {
      "text": "Morales,",
      "startSec": 2.171,
      "endSec": 2.995,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 2.995,
      "endSec": 3.261
    },
    {
      "text": "semuanya",
      "startSec": 3.261,
      "endSec": 3.97
    },
    {
      "text": "dimulai",
      "startSec": 3.97,
      "endSec": 4.59
    },
    {
      "text": "dari",
      "startSec": 4.59,
      "endSec": 4.944
    },
    {
      "text": "malam",
      "startSec": 4.944,
      "endSec": 5.387
    },
    {
      "text": "gugurnya",
      "startSec": 5.387,
      "endSec": 6.096
    },
    {
      "text": "sang",
      "startSec": 6.096,
      "endSec": 6.451
    },
    {
      "text": "pahlawan",
      "startSec": 6.451,
      "endSec": 7.159
    },
    {
      "text": "legendaris,",
      "startSec": 7.159,
      "endSec": 8.249
    },
    {
      "text": "Peter",
      "startSec": 8.249,
      "endSec": 8.692,
      "isKeyword": true
    },
    {
      "text": "Parker!",
      "startSec": 8.692,
      "endSec": 9.383
    },
    {
      "text": "Dalam",
      "startSec": 10.373,
      "endSec": 10.765
    },
    {
      "text": "kondisi",
      "startSec": 10.765,
      "endSec": 11.314
    },
    {
      "text": "terluka",
      "startSec": 11.314,
      "endSec": 11.863
    },
    {
      "text": "parah",
      "startSec": 11.863,
      "endSec": 12.255
    },
    {
      "text": "di",
      "startSec": 12.255,
      "endSec": 12.427
    },
    {
      "text": "Forest",
      "startSec": 12.427,
      "endSec": 12.897
    },
    {
      "text": "Hills,",
      "startSec": 12.897,
      "endSec": 13.47
    },
    {
      "text": "Queens,",
      "startSec": 13.47,
      "endSec": 14.12,
      "isKeyword": true
    },
    {
      "text": "Peter",
      "startSec": 14.12,
      "endSec": 14.512,
      "isKeyword": true
    },
    {
      "text": "bertarung",
      "startSec": 14.512,
      "endSec": 15.218
    },
    {
      "text": "mati-matian",
      "startSec": 15.218,
      "endSec": 16.001
    },
    {
      "text": "melindungi",
      "startSec": 16.001,
      "endSec": 16.785
    },
    {
      "text": "Bibi",
      "startSec": 16.785,
      "endSec": 17.099
    },
    {
      "text": "May",
      "startSec": 17.099,
      "endSec": 17.334
    },
    {
      "text": "dan",
      "startSec": 17.334,
      "endSec": 17.569
    },
    {
      "text": "Mary",
      "startSec": 17.569,
      "endSec": 17.883
    },
    {
      "text": "Jane",
      "startSec": 17.883,
      "endSec": 18.196
    },
    {
      "text": "dari",
      "startSec": 18.196,
      "endSec": 18.51
    },
    {
      "text": "amukan",
      "startSec": 18.51,
      "endSec": 18.98
    },
    {
      "text": "Green",
      "startSec": 18.98,
      "endSec": 19.372
    },
    {
      "text": "Goblin.",
      "startSec": 19.372,
      "endSec": 19.983,
      "isKeyword": true
    },
    {
      "text": "Semburan",
      "startSec": 20.883,
      "endSec": 21.496
    },
    {
      "text": "api",
      "startSec": 21.496,
      "endSec": 21.726
    },
    {
      "text": "Human",
      "startSec": 21.726,
      "endSec": 22.108
    },
    {
      "text": "Torch",
      "startSec": 22.108,
      "endSec": 22.491,
      "isKeyword": true
    },
    {
      "text": "pun",
      "startSec": 22.491,
      "endSec": 22.721
    },
    {
      "text": "gagal",
      "startSec": 22.721,
      "endSec": 23.104
    },
    {
      "text": "menghentikannya",
      "startSec": 23.104,
      "endSec": 24.252
    },
    {
      "text": "karena",
      "startSec": 24.252,
      "endSec": 24.711
    },
    {
      "text": "Goblin",
      "startSec": 24.711,
      "endSec": 25.171,
      "isKeyword": true
    },
    {
      "text": "justru",
      "startSec": 25.171,
      "endSec": 25.63
    },
    {
      "text": "menyerap",
      "startSec": 25.63,
      "endSec": 26.243
    },
    {
      "text": "energi",
      "startSec": 26.243,
      "endSec": 26.702
    },
    {
      "text": "api",
      "startSec": 26.702,
      "endSec": 26.932
    },
    {
      "text": "itu",
      "startSec": 26.932,
      "endSec": 27.161
    },
    {
      "text": "sampai",
      "startSec": 27.161,
      "endSec": 27.621
    },
    {
      "text": "kekuatannya",
      "startSec": 27.621,
      "endSec": 28.463
    },
    {
      "text": "menggila!",
      "startSec": 28.463,
      "endSec": 29.213
    },
    {
      "text": "Tepat",
      "startSec": 29.933,
      "endSec": 30.293
    },
    {
      "text": "saat",
      "startSec": 30.293,
      "endSec": 30.581
    },
    {
      "text": "Goblin",
      "startSec": 30.581,
      "endSec": 31.013,
      "isKeyword": true
    },
    {
      "text": "hendak",
      "startSec": 31.013,
      "endSec": 31.445
    },
    {
      "text": "menghabisi",
      "startSec": 31.445,
      "endSec": 32.165
    },
    {
      "text": "Peter,",
      "startSec": 32.165,
      "endSec": 32.691,
      "isKeyword": true
    },
    {
      "text": "Mary",
      "startSec": 32.691,
      "endSec": 32.979
    },
    {
      "text": "Jane",
      "startSec": 32.979,
      "endSec": 33.267
    },
    {
      "text": "nekat",
      "startSec": 33.267,
      "endSec": 33.627
    },
    {
      "text": "menabrakkan",
      "startSec": 33.627,
      "endSec": 34.419
    },
    {
      "text": "truk",
      "startSec": 34.419,
      "endSec": 34.707
    },
    {
      "text": "boks",
      "startSec": 34.707,
      "endSec": 34.995
    },
    {
      "text": "ke",
      "startSec": 34.995,
      "endSec": 35.154
    },
    {
      "text": "tubuh",
      "startSec": 35.154,
      "endSec": 35.514
    },
    {
      "text": "monster",
      "startSec": 35.514,
      "endSec": 36.018
    },
    {
      "text": "itu!",
      "startSec": 36.018,
      "endSec": 36.363
    },
    {
      "text": "Dengan",
      "startSec": 36.783,
      "endSec": 37.233
    },
    {
      "text": "sisa",
      "startSec": 37.233,
      "endSec": 37.532
    },
    {
      "text": "tenaga",
      "startSec": 37.532,
      "endSec": 37.982
    },
    {
      "text": "terakhirnya,",
      "startSec": 37.982,
      "endSec": 38.978
    },
    {
      "text": "Peter",
      "startSec": 38.978,
      "endSec": 39.352,
      "isKeyword": true
    },
    {
      "text": "mengangkat",
      "startSec": 39.352,
      "endSec": 40.101
    },
    {
      "text": "bangkai",
      "startSec": 40.101,
      "endSec": 40.625
    },
    {
      "text": "truk",
      "startSec": 40.625,
      "endSec": 40.925
    },
    {
      "text": "tersebut",
      "startSec": 40.925,
      "endSec": 41.524
    },
    {
      "text": "dan",
      "startSec": 41.524,
      "endSec": 41.749
    },
    {
      "text": "menghantamkannya",
      "startSec": 41.749,
      "endSec": 42.947
    },
    {
      "text": "ke",
      "startSec": 42.947,
      "endSec": 43.112
    },
    {
      "text": "arah",
      "startSec": 43.112,
      "endSec": 43.411
    },
    {
      "text": "Goblin",
      "startSec": 43.411,
      "endSec": 43.86,
      "isKeyword": true
    },
    {
      "text": "hingga",
      "startSec": 43.86,
      "endSec": 44.31
    },
    {
      "text": "meledak",
      "startSec": 44.31,
      "endSec": 44.834,
      "isKeyword": true
    },
    {
      "text": "hebat.",
      "startSec": 44.834,
      "endSec": 45.343
    },
    {
      "text": "Dalam",
      "startSec": 45.963,
      "endSec": 46.385
    },
    {
      "text": "pelukan",
      "startSec": 46.385,
      "endSec": 46.975
    },
    {
      "text": "Bibi",
      "startSec": 46.975,
      "endSec": 47.313
    },
    {
      "text": "May,",
      "startSec": 47.313,
      "endSec": 47.76
    },
    {
      "text": "Peter",
      "startSec": 47.76,
      "endSec": 48.181,
      "isKeyword": true
    },
    {
      "text": "mengembuskan",
      "startSec": 48.181,
      "endSec": 49.193
    },
    {
      "text": "napas",
      "startSec": 49.193,
      "endSec": 49.615
    },
    {
      "text": "terakhir",
      "startSec": 49.615,
      "endSec": 50.29
    },
    {
      "text": "dengan",
      "startSec": 50.29,
      "endSec": 50.796
    },
    {
      "text": "senyum",
      "startSec": 50.796,
      "endSec": 51.302
    },
    {
      "text": "lega,",
      "startSec": 51.302,
      "endSec": 51.833
    },
    {
      "text": "namun",
      "startSec": 51.833,
      "endSec": 52.255
    },
    {
      "text": "di",
      "startSec": 52.255,
      "endSec": 52.44
    },
    {
      "text": "tengah",
      "startSec": 52.44,
      "endSec": 52.947
    },
    {
      "text": "kobaran",
      "startSec": 52.947,
      "endSec": 53.537
    },
    {
      "text": "api,",
      "startSec": 53.537,
      "endSec": 53.984
    },
    {
      "text": "Norman",
      "startSec": 53.984,
      "endSec": 54.49,
      "isKeyword": true
    },
    {
      "text": "Osborn",
      "startSec": 54.49,
      "endSec": 54.996,
      "isKeyword": true
    },
    {
      "text": "justru",
      "startSec": 54.996,
      "endSec": 55.502
    },
    {
      "text": "bangkit",
      "startSec": 55.502,
      "endSec": 56.092
    },
    {
      "text": "kembali",
      "startSec": 56.092,
      "endSec": 56.683
    },
    {
      "text": "dengan",
      "startSec": 56.683,
      "endSec": 57.189
    },
    {
      "text": "senyum",
      "startSec": 57.189,
      "endSec": 57.695
    },
    {
      "text": "dingin",
      "startSec": 57.695,
      "endSec": 58.201
    },
    {
      "text": "yang",
      "startSec": 58.201,
      "endSec": 58.538
    },
    {
      "text": "mengerikan.",
      "startSec": 58.538,
      "endSec": 59.533
    },
    {
      "text": "Mundur",
      "startSec": 60.173,
      "endSec": 60.666
    },
    {
      "text": "sebelas",
      "startSec": 60.666,
      "endSec": 61.24
    },
    {
      "text": "bulan",
      "startSec": 61.24,
      "endSec": 61.65
    },
    {
      "text": "sebelum",
      "startSec": 61.65,
      "endSec": 62.225
    },
    {
      "text": "tragedi",
      "startSec": 62.225,
      "endSec": 62.799
    },
    {
      "text": "itu,",
      "startSec": 62.799,
      "endSec": 63.234
    },
    {
      "text": "di",
      "startSec": 63.234,
      "endSec": 63.414
    },
    {
      "text": "laboratorium",
      "startSec": 63.414,
      "endSec": 64.399
    },
    {
      "text": "rahasia",
      "startSec": 64.399,
      "endSec": 64.973
    },
    {
      "text": "Osborn",
      "startSec": 64.973,
      "endSec": 65.466,
      "isKeyword": true
    },
    {
      "text": "Industries,",
      "startSec": 65.466,
      "endSec": 66.475
    },
    {
      "text": "Norman",
      "startSec": 66.475,
      "endSec": 66.967,
      "isKeyword": true
    },
    {
      "text": "memaksa",
      "startSec": 66.967,
      "endSec": 67.542
    },
    {
      "text": "ilmuwan",
      "startSec": 67.542,
      "endSec": 68.116
    },
    {
      "text": "Dr.",
      "startSec": 68.116,
      "endSec": 68.444
    },
    {
      "text": "Conrad",
      "startSec": 68.444,
      "endSec": 68.937
    },
    {
      "text": "Markus",
      "startSec": 68.937,
      "endSec": 69.429
    },
    {
      "text": "merekayasa",
      "startSec": 69.429,
      "endSec": 70.249
    },
    {
      "text": "ulang",
      "startSec": 70.249,
      "endSec": 70.66
    },
    {
      "text": "formula",
      "startSec": 70.66,
      "endSec": 71.234
    },
    {
      "text": "yang",
      "startSec": 71.234,
      "endSec": 71.562
    },
    {
      "text": "dulu",
      "startSec": 71.562,
      "endSec": 71.891
    },
    {
      "text": "menciptakan",
      "startSec": 71.891,
      "endSec": 72.793
    },
    {
      "text": "Spider-Man.",
      "startSec": 72.793,
      "endSec": 73.679,
      "isKeyword": true
    },
    {
      "text": "Dari",
      "startSec": 74.122,
      "endSec": 74.451
    },
    {
      "text": "eksperimen",
      "startSec": 74.451,
      "endSec": 75.272
    },
    {
      "text": "terlarang",
      "startSec": 75.272,
      "endSec": 76.012
    },
    {
      "text": "itu,",
      "startSec": 76.012,
      "endSec": 76.447
    },
    {
      "text": "lahirlah",
      "startSec": 76.447,
      "endSec": 77.104
    },
    {
      "text": "Laba-Laba",
      "startSec": 77.104,
      "endSec": 77.762,
      "isKeyword": true
    },
    {
      "text": "bernomor",
      "startSec": 77.762,
      "endSec": 78.419
    },
    {
      "text": "42,",
      "startSec": 78.419,
      "endSec": 79.429,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 79.429,
      "endSec": 79.676
    },
    {
      "text": "saat",
      "startSec": 79.676,
      "endSec": 80.004
    },
    {
      "text": "sang",
      "startSec": 80.004,
      "endSec": 80.333
    },
    {
      "text": "ilmuwan",
      "startSec": 80.333,
      "endSec": 80.908
    },
    {
      "text": "lengah",
      "startSec": 80.908,
      "endSec": 81.401
    },
    {
      "text": "kelelahan,",
      "startSec": 81.401,
      "endSec": 82.329
    },
    {
      "text": "laba-laba",
      "startSec": 82.329,
      "endSec": 82.986,
      "isKeyword": true
    },
    {
      "text": "hasil",
      "startSec": 82.986,
      "endSec": 83.397
    },
    {
      "text": "rekayasa",
      "startSec": 83.397,
      "endSec": 84.054
    },
    {
      "text": "genetika",
      "startSec": 84.054,
      "endSec": 84.711
    },
    {
      "text": "itu",
      "startSec": 84.711,
      "endSec": 84.958
    },
    {
      "text": "diam-diam",
      "startSec": 84.958,
      "endSec": 85.615
    },
    {
      "text": "menyelinap",
      "startSec": 85.615,
      "endSec": 86.437
    },
    {
      "text": "kabur",
      "startSec": 86.437,
      "endSec": 86.847,
      "isKeyword": true
    },
    {
      "text": "dari",
      "startSec": 86.847,
      "endSec": 87.176
    },
    {
      "text": "tabung",
      "startSec": 87.176,
      "endSec": 87.669
    },
    {
      "text": "kaca!",
      "startSec": 87.669,
      "endSec": 88.145
    },
    {
      "text": "Setelah",
      "startSec": 88.7,
      "endSec": 89.23
    },
    {
      "text": "identitas",
      "startSec": 89.23,
      "endSec": 89.91
    },
    {
      "text": "jahat",
      "startSec": 89.91,
      "endSec": 90.288
    },
    {
      "text": "Norman",
      "startSec": 90.288,
      "endSec": 90.742,
      "isKeyword": true
    },
    {
      "text": "terbongkar",
      "startSec": 90.742,
      "endSec": 91.498
    },
    {
      "text": "dan",
      "startSec": 91.498,
      "endSec": 91.725
    },
    {
      "text": "lab",
      "startSec": 91.725,
      "endSec": 91.952
    },
    {
      "text": "itu",
      "startSec": 91.952,
      "endSec": 92.178
    },
    {
      "text": "terbengkalai,",
      "startSec": 92.178,
      "endSec": 93.26
    },
    {
      "text": "seorang",
      "startSec": 93.26,
      "endSec": 93.789
    },
    {
      "text": "pencuri",
      "startSec": 93.789,
      "endSec": 94.318
    },
    {
      "text": "berteknologi",
      "startSec": 94.318,
      "endSec": 95.225
    },
    {
      "text": "tinggi",
      "startSec": 95.225,
      "endSec": 95.679
    },
    {
      "text": "berjuluk",
      "startSec": 95.679,
      "endSec": 96.284
    },
    {
      "text": "The",
      "startSec": 96.284,
      "endSec": 96.511
    },
    {
      "text": "Prowler",
      "startSec": 96.511,
      "endSec": 97.04,
      "isKeyword": true
    },
    {
      "text": "menyusup",
      "startSec": 97.04,
      "endSec": 97.645
    },
    {
      "text": "di",
      "startSec": 97.645,
      "endSec": 97.811
    },
    {
      "text": "tengah",
      "startSec": 97.811,
      "endSec": 98.265
    },
    {
      "text": "malam",
      "startSec": 98.265,
      "endSec": 98.643
    },
    {
      "text": "dan",
      "startSec": 98.643,
      "endSec": 98.87
    },
    {
      "text": "membobol",
      "startSec": 98.87,
      "endSec": 99.475
    },
    {
      "text": "brankas",
      "startSec": 99.475,
      "endSec": 100.004
    },
    {
      "text": "rahasia.",
      "startSec": 100.004,
      "endSec": 100.669
    },
    {
      "text": "Tanpa",
      "startSec": 101.031,
      "endSec": 101.461
    },
    {
      "text": "ia",
      "startSec": 101.461,
      "endSec": 101.65
    },
    {
      "text": "sadari,",
      "startSec": 101.65,
      "endSec": 102.363
    },
    {
      "text": "Laba-Laba",
      "startSec": 102.363,
      "endSec": 103.051,
      "isKeyword": true
    },
    {
      "text": "42",
      "startSec": 103.051,
      "endSec": 103.91,
      "isKeyword": true
    },
    {
      "text": "merayap",
      "startSec": 103.91,
      "endSec": 104.511
    },
    {
      "text": "masuk",
      "startSec": 104.511,
      "endSec": 104.941
    },
    {
      "text": "ke",
      "startSec": 104.941,
      "endSec": 105.13
    },
    {
      "text": "dalam",
      "startSec": 105.13,
      "endSec": 105.56
    },
    {
      "text": "tas",
      "startSec": 105.56,
      "endSec": 105.817
    },
    {
      "text": "ranselnya",
      "startSec": 105.817,
      "endSec": 106.591,
      "isKeyword": true
    },
    {
      "text": "sebelum",
      "startSec": 106.591,
      "endSec": 107.192
    },
    {
      "text": "ia",
      "startSec": 107.192,
      "endSec": 107.381
    },
    {
      "text": "kabur",
      "startSec": 107.381,
      "endSec": 107.811,
      "isKeyword": true
    },
    {
      "text": "ke",
      "startSec": 107.811,
      "endSec": 108
    },
    {
      "text": "kegelapan!",
      "startSec": 108,
      "endSec": 108.928
    },
    {
      "text": "Dan",
      "startSec": 108.928,
      "endSec": 109.186
    },
    {
      "text": "pencuri",
      "startSec": 109.186,
      "endSec": 109.787
    },
    {
      "text": "itu",
      "startSec": 109.787,
      "endSec": 110.045
    },
    {
      "text": "ternyata",
      "startSec": 110.045,
      "endSec": 110.732
    },
    {
      "text": "adalah",
      "startSec": 110.732,
      "endSec": 111.248
    },
    {
      "text": "Paman",
      "startSec": 111.248,
      "endSec": 111.678,
      "isKeyword": true
    },
    {
      "text": "Aaron,",
      "startSec": 111.678,
      "endSec": 112.305,
      "isKeyword": true
    },
    {
      "text": "paman",
      "startSec": 112.305,
      "endSec": 112.735,
      "isKeyword": true
    },
    {
      "text": "dari",
      "startSec": 112.735,
      "endSec": 113.078
    },
    {
      "text": "Miles",
      "startSec": 113.078,
      "endSec": 113.508,
      "isKeyword": true
    },
    {
      "text": "Morales.",
      "startSec": 113.508,
      "endSec": 114.264,
      "isKeyword": true
    },
    {
      "text": "Lanjut",
      "startSec": 114.264,
      "endSec": 114.78
    },
    {
      "text": "Part",
      "startSec": 114.78,
      "endSec": 115.123,
      "isKeyword": true
    },
    {
      "text": "2",
      "startSec": 115.123,
      "endSec": 115.983,
      "isKeyword": true
    },
    {
      "text": "ya!",
      "startSec": 115.983,
      "endSec": 116.326
    }
  ]
} as const;
