export type DirectedComicWord = {
  readonly text: string;
  readonly startSec: number;
  readonly endSec: number;
};

export type ComicActionType =
  | "normal"
  | "punch_right"
  | "punch_left"
  | "smash_down"
  | "explosion"
  | "vortex"
  | "whip_up";

export type DirectedComicShot = {
  readonly image: string;
  readonly fromX: number;
  readonly fromY: number;
  readonly fromScale: number;
  readonly toX: number;
  readonly toY: number;
  readonly toScale: number;
  readonly from: number;
  readonly duration: number;
  readonly actionType?: ComicActionType;
};

export type DirectedComicPartConfig = {
  readonly id: string;
  readonly fps: number;
  readonly audioFile: string;
  readonly audioDurationSec: number;
  readonly totalFrames: number;
  readonly scenes: readonly DirectedComicShot[];
  readonly words: readonly DirectedComicWord[];
};

export const BP_NAMOR_DOOMED_PARTS: {
  readonly part1: DirectedComicPartConfig;
  readonly part2: DirectedComicPartConfig;
  readonly part3: DirectedComicPartConfig;
} = {
  "part1": {
    "id": "BlackPantherNamorDoomedPart1",
    "fps": 60,
    "audioFile": "vo-bp-namor-part1.mp3",
    "audioDurationSec": 68.911,
    "totalFrames": 4169,
    "scenes": [
      {
        "image": "bp-namor-doomed/01_cover.jpg",
        "fromX": 66,
        "fromY": 26,
        "fromScale": 1.85,
        "toX": 50,
        "toY": 50,
        "toScale": 1.04,
        "from": 0,
        "duration": 515
      },
      {
        "image": "bp-namor-doomed/02_jungle_intro.jpg",
        "fromX": 35,
        "fromY": 28,
        "fromScale": 1.85,
        "toX": 62,
        "toY": 72,
        "toScale": 1.65,
        "from": 515,
        "duration": 547
      },
      {
        "image": "bp-namor-doomed/03_vibranium_theft.jpg",
        "fromX": 28,
        "fromY": 32,
        "fromScale": 1.9,
        "toX": 72,
        "toY": 70,
        "toScale": 1.7,
        "from": 1062,
        "duration": 593
      },
      {
        "image": "bp-namor-doomed/04_darkness_ambush.jpg",
        "fromX": 50,
        "fromY": 24,
        "fromScale": 1.85,
        "toX": 50,
        "toY": 76,
        "toScale": 1.75,
        "from": 1655,
        "duration": 451
      },
      {
        "image": "bp-namor-doomed/05_bp_cape_splash.jpg",
        "fromX": 65,
        "fromY": 24,
        "fromScale": 2.05,
        "toX": 48,
        "toY": 50,
        "toScale": 1.04,
        "from": 2106,
        "duration": 486
      },
      {
        "image": "bp-namor-doomed/06_bp_blaster_shrug.jpg",
        "fromX": 32,
        "fromY": 30,
        "fromScale": 1.9,
        "toX": 68,
        "toY": 72,
        "toScale": 1.75,
        "from": 2592,
        "duration": 372
      },
      {
        "image": "bp-namor-doomed/07_dora_knockout.jpg",
        "fromX": 40,
        "fromY": 30,
        "fromScale": 1.85,
        "toX": 56,
        "toY": 72,
        "toScale": 1.65,
        "from": 2964,
        "duration": 261
      },
      {
        "image": "bp-namor-doomed/08_okoye_confront.jpg",
        "fromX": 34,
        "fromY": 32,
        "fromScale": 1.95,
        "toX": 66,
        "toY": 68,
        "toScale": 1.7,
        "from": 3225,
        "duration": 508
      },
      {
        "image": "bp-namor-doomed/09_blood_red_sky.jpg",
        "fromX": 50,
        "fromY": 25,
        "fromScale": 1.85,
        "toX": 50,
        "toY": 55,
        "toScale": 1.04,
        "from": 3733,
        "duration": 436
      }
    ],
    "words": [
      {
        "text": "Dua",
        "startSec": 0.067,
        "endSec": 0.275
      },
      {
        "text": "raja",
        "startSec": 0.275,
        "endSec": 0.552
      },
      {
        "text": "terkuat",
        "startSec": 0.552,
        "endSec": 1.037
      },
      {
        "text": "Marvel",
        "startSec": 1.037,
        "endSec": 1.563
      },
      {
        "text": "Black",
        "startSec": 1.563,
        "endSec": 1.91
      },
      {
        "text": "Panther",
        "startSec": 1.91,
        "endSec": 2.394
      },
      {
        "text": "dan",
        "startSec": 2.394,
        "endSec": 2.602
      },
      {
        "text": "Namor",
        "startSec": 2.602,
        "endSec": 3.059
      },
      {
        "text": "baru",
        "startSec": 3.059,
        "endSec": 3.336
      },
      {
        "text": "saja",
        "startSec": 3.336,
        "endSec": 3.614
      },
      {
        "text": "masuk",
        "startSec": 3.614,
        "endSec": 3.96
      },
      {
        "text": "ke",
        "startSec": 3.96,
        "endSec": 4.098
      },
      {
        "text": "mimpi",
        "startSec": 4.098,
        "endSec": 4.445
      },
      {
        "text": "buruk",
        "startSec": 4.445,
        "endSec": 4.791
      },
      {
        "text": "terbesar",
        "startSec": 4.791,
        "endSec": 5.345
      },
      {
        "text": "mereka",
        "startSec": 5.345,
        "endSec": 5.872
      },
      {
        "text": "dan",
        "startSec": 5.872,
        "endSec": 6.079
      },
      {
        "text": "dalangnya",
        "startSec": 6.079,
        "endSec": 6.703
      },
      {
        "text": "datang",
        "startSec": 6.703,
        "endSec": 7.119
      },
      {
        "text": "langsung",
        "startSec": 7.119,
        "endSec": 7.673
      },
      {
        "text": "dari",
        "startSec": 7.673,
        "endSec": 7.95
      },
      {
        "text": "neraka!",
        "startSec": 7.95,
        "endSec": 8.587
      },
      {
        "text": "Di",
        "startSec": 8.587,
        "endSec": 8.711
      },
      {
        "text": "Part",
        "startSec": 8.711,
        "endSec": 8.96
      },
      {
        "text": "1",
        "startSec": 8.96,
        "endSec": 9.085
      },
      {
        "text": "ini",
        "startSec": 9.085,
        "endSec": 9.371
      },
      {
        "text": "T'Challa",
        "startSec": 9.371,
        "endSec": 9.807
      },
      {
        "text": "baru",
        "startSec": 9.807,
        "endSec": 10.056
      },
      {
        "text": "saja",
        "startSec": 10.056,
        "endSec": 10.304
      },
      {
        "text": "merebut",
        "startSec": 10.304,
        "endSec": 10.74
      },
      {
        "text": "kembali",
        "startSec": 10.74,
        "endSec": 11.176
      },
      {
        "text": "takhta",
        "startSec": 11.176,
        "endSec": 11.549
      },
      {
        "text": "Wakanda",
        "startSec": 11.549,
        "endSec": 11.985
      },
      {
        "text": "setelah",
        "startSec": 11.985,
        "endSec": 12.42
      },
      {
        "text": "dulu",
        "startSec": 12.42,
        "endSec": 12.669
      },
      {
        "text": "sempat",
        "startSec": 12.669,
        "endSec": 13.042
      },
      {
        "text": "diasingkan",
        "startSec": 13.042,
        "endSec": 13.764
      },
      {
        "text": "tapi",
        "startSec": 13.764,
        "endSec": 14.013
      },
      {
        "text": "rakyatnya",
        "startSec": 14.013,
        "endSec": 14.573
      },
      {
        "text": "justru",
        "startSec": 14.573,
        "endSec": 14.947
      },
      {
        "text": "makin",
        "startSec": 14.947,
        "endSec": 15.258
      },
      {
        "text": "sinis",
        "startSec": 15.258,
        "endSec": 15.569
      },
      {
        "text": "dan",
        "startSec": 15.569,
        "endSec": 15.756
      },
      {
        "text": "nggak",
        "startSec": 15.756,
        "endSec": 16.067
      },
      {
        "text": "percaya",
        "startSec": 16.067,
        "endSec": 16.502
      },
      {
        "text": "lagi",
        "startSec": 16.502,
        "endSec": 16.751
      },
      {
        "text": "sama",
        "startSec": 16.751,
        "endSec": 17
      },
      {
        "text": "sang",
        "startSec": 17,
        "endSec": 17.249
      },
      {
        "text": "raja",
        "startSec": 17.249,
        "endSec": 17.697
      },
      {
        "text": "Jauh",
        "startSec": 17.697,
        "endSec": 17.94
      },
      {
        "text": "di",
        "startSec": 17.94,
        "endSec": 18.061
      },
      {
        "text": "dalam",
        "startSec": 18.061,
        "endSec": 18.365
      },
      {
        "text": "Techno-Jungle",
        "startSec": 18.365,
        "endSec": 19.094
      },
      {
        "text": "Wakanda",
        "startSec": 19.094,
        "endSec": 19.617
      },
      {
        "text": "sekelompok",
        "startSec": 19.617,
        "endSec": 20.224
      },
      {
        "text": "pemberontak",
        "startSec": 20.224,
        "endSec": 20.892
      },
      {
        "text": "dipimpin",
        "startSec": 20.892,
        "endSec": 21.378
      },
      {
        "text": "Liberator",
        "startSec": 21.378,
        "endSec": 21.925
      },
      {
        "text": "nekat",
        "startSec": 21.925,
        "endSec": 22.229
      },
      {
        "text": "mencuri",
        "startSec": 22.229,
        "endSec": 22.654
      },
      {
        "text": "vibranium",
        "startSec": 22.654,
        "endSec": 23.201
      },
      {
        "text": "mentah",
        "startSec": 23.201,
        "endSec": 23.565
      },
      {
        "text": "langsung",
        "startSec": 23.565,
        "endSec": 24.051
      },
      {
        "text": "dari",
        "startSec": 24.051,
        "endSec": 24.294
      },
      {
        "text": "pohon",
        "startSec": 24.294,
        "endSec": 24.598
      },
      {
        "text": "teknologi",
        "startSec": 24.598,
        "endSec": 25.145
      },
      {
        "text": "sambil",
        "startSec": 25.145,
        "endSec": 25.509
      },
      {
        "text": "menghina",
        "startSec": 25.509,
        "endSec": 25.995
      },
      {
        "text": "T'Challa",
        "startSec": 25.995,
        "endSec": 26.421
      },
      {
        "text": "sebagai",
        "startSec": 26.421,
        "endSec": 26.846
      },
      {
        "text": "raja",
        "startSec": 26.846,
        "endSec": 27.089
      },
      {
        "text": "tiran!",
        "startSec": 27.089,
        "endSec": 27.587
      },
      {
        "text": "Mendadak",
        "startSec": 27.587,
        "endSec": 28.051
      },
      {
        "text": "kegelapan",
        "startSec": 28.051,
        "endSec": 28.574
      },
      {
        "text": "pekat",
        "startSec": 28.574,
        "endSec": 28.864
      },
      {
        "text": "menelan",
        "startSec": 28.864,
        "endSec": 29.27
      },
      {
        "text": "seluruh",
        "startSec": 29.27,
        "endSec": 29.676
      },
      {
        "text": "hutan!",
        "startSec": 29.676,
        "endSec": 30.152
      },
      {
        "text": "Satu",
        "startSec": 30.152,
        "endSec": 30.384
      },
      {
        "text": "per",
        "startSec": 30.384,
        "endSec": 30.558
      },
      {
        "text": "satu",
        "startSec": 30.558,
        "endSec": 30.791
      },
      {
        "text": "tentara",
        "startSec": 30.791,
        "endSec": 31.197
      },
      {
        "text": "bayaran",
        "startSec": 31.197,
        "endSec": 31.603
      },
      {
        "text": "Liberator",
        "startSec": 31.603,
        "endSec": 32.126
      },
      {
        "text": "tumbang",
        "startSec": 32.126,
        "endSec": 32.532
      },
      {
        "text": "dalam",
        "startSec": 32.532,
        "endSec": 32.822
      },
      {
        "text": "gelap",
        "startSec": 32.822,
        "endSec": 33.112
      },
      {
        "text": "tanpa",
        "startSec": 33.112,
        "endSec": 33.402
      },
      {
        "text": "tahu",
        "startSec": 33.402,
        "endSec": 33.634
      },
      {
        "text": "apa",
        "startSec": 33.634,
        "endSec": 33.809
      },
      {
        "text": "yang",
        "startSec": 33.809,
        "endSec": 34.041
      },
      {
        "text": "menyerang",
        "startSec": 34.041,
        "endSec": 34.563
      },
      {
        "text": "mereka!",
        "startSec": 34.563,
        "endSec": 35.097
      },
      {
        "text": "Muncul",
        "startSec": 35.097,
        "endSec": 35.463
      },
      {
        "text": "Black",
        "startSec": 35.463,
        "endSec": 35.769
      },
      {
        "text": "Panther",
        "startSec": 35.769,
        "endSec": 36.196
      },
      {
        "text": "dengan",
        "startSec": 36.196,
        "endSec": 36.563
      },
      {
        "text": "jubah",
        "startSec": 36.563,
        "endSec": 36.868
      },
      {
        "text": "siluman",
        "startSec": 36.868,
        "endSec": 37.295
      },
      {
        "text": "baru",
        "startSec": 37.295,
        "endSec": 37.54
      },
      {
        "text": "bercahaya",
        "startSec": 37.54,
        "endSec": 38.089
      },
      {
        "text": "ungu",
        "startSec": 38.089,
        "endSec": 38.334
      },
      {
        "text": "yang",
        "startSec": 38.334,
        "endSec": 38.578
      },
      {
        "text": "menyerap",
        "startSec": 38.578,
        "endSec": 39.067
      },
      {
        "text": "seluruh",
        "startSec": 39.067,
        "endSec": 39.494
      },
      {
        "text": "cahaya",
        "startSec": 39.494,
        "endSec": 39.958
      },
      {
        "text": "menegaskan",
        "startSec": 39.958,
        "endSec": 40.569
      },
      {
        "text": "bahwa",
        "startSec": 40.569,
        "endSec": 40.874
      },
      {
        "text": "Wakanda",
        "startSec": 40.874,
        "endSec": 41.302
      },
      {
        "text": "selamanya",
        "startSec": 41.302,
        "endSec": 41.851
      },
      {
        "text": "tetap",
        "startSec": 41.851,
        "endSec": 42.157
      },
      {
        "text": "dijaga",
        "startSec": 42.157,
        "endSec": 42.523
      },
      {
        "text": "sang",
        "startSec": 42.523,
        "endSec": 42.767
      },
      {
        "text": "raja!",
        "startSec": 42.767,
        "endSec": 43.207
      },
      {
        "text": "T'Challa",
        "startSec": 43.207,
        "endSec": 43.638
      },
      {
        "text": "merebut",
        "startSec": 43.638,
        "endSec": 44.068
      },
      {
        "text": "teknologi",
        "startSec": 44.068,
        "endSec": 44.622
      },
      {
        "text": "curian",
        "startSec": 44.622,
        "endSec": 44.991
      },
      {
        "text": "buatan",
        "startSec": 44.991,
        "endSec": 45.361
      },
      {
        "text": "Shuri",
        "startSec": 45.361,
        "endSec": 45.668
      },
      {
        "text": "dan",
        "startSec": 45.668,
        "endSec": 45.853
      },
      {
        "text": "menangkis",
        "startSec": 45.853,
        "endSec": 46.407
      },
      {
        "text": "tembakan",
        "startSec": 46.407,
        "endSec": 46.899
      },
      {
        "text": "blaster",
        "startSec": 46.899,
        "endSec": 47.33
      },
      {
        "text": "jarak",
        "startSec": 47.33,
        "endSec": 47.637
      },
      {
        "text": "dekat",
        "startSec": 47.637,
        "endSec": 47.945
      },
      {
        "text": "tanpa",
        "startSec": 47.945,
        "endSec": 48.253
      },
      {
        "text": "goresan",
        "startSec": 48.253,
        "endSec": 48.683
      },
      {
        "text": "sedikit",
        "startSec": 48.683,
        "endSec": 49.114
      },
      {
        "text": "pun",
        "startSec": 49.114,
        "endSec": 49.397
      },
      {
        "text": "sebelum",
        "startSec": 49.397,
        "endSec": 49.826
      },
      {
        "text": "Liberator",
        "startSec": 49.826,
        "endSec": 50.377
      },
      {
        "text": "kabur",
        "startSec": 50.377,
        "endSec": 50.683
      },
      {
        "text": "panik",
        "startSec": 50.683,
        "endSec": 50.989
      },
      {
        "text": "dan",
        "startSec": 50.989,
        "endSec": 51.173
      },
      {
        "text": "langsung",
        "startSec": 51.173,
        "endSec": 51.663
      },
      {
        "text": "dihajar",
        "startSec": 51.663,
        "endSec": 52.091
      },
      {
        "text": "KO",
        "startSec": 52.091,
        "endSec": 52.214
      },
      {
        "text": "oleh",
        "startSec": 52.214,
        "endSec": 52.459
      },
      {
        "text": "prajurit",
        "startSec": 52.459,
        "endSec": 52.949
      },
      {
        "text": "Dora",
        "startSec": 52.949,
        "endSec": 53.194
      },
      {
        "text": "Milaje!",
        "startSec": 53.194,
        "endSec": 53.757
      },
      {
        "text": "Tapi",
        "startSec": 53.757,
        "endSec": 53.986
      },
      {
        "text": "bukannya",
        "startSec": 53.986,
        "endSec": 54.443
      },
      {
        "text": "dirayakan",
        "startSec": 54.443,
        "endSec": 55.049
      },
      {
        "text": "Okoye",
        "startSec": 55.049,
        "endSec": 55.335
      },
      {
        "text": "justru",
        "startSec": 55.335,
        "endSec": 55.678
      },
      {
        "text": "menampar",
        "startSec": 55.678,
        "endSec": 56.135
      },
      {
        "text": "T'Challa",
        "startSec": 56.135,
        "endSec": 56.535
      },
      {
        "text": "dengan",
        "startSec": 56.535,
        "endSec": 56.878
      },
      {
        "text": "fakta",
        "startSec": 56.878,
        "endSec": 57.164
      },
      {
        "text": "pahit",
        "startSec": 57.164,
        "endSec": 57.541
      },
      {
        "text": "Wakanda",
        "startSec": 57.541,
        "endSec": 57.941
      },
      {
        "text": "nggak",
        "startSec": 57.941,
        "endSec": 58.227
      },
      {
        "text": "pernah",
        "startSec": 58.227,
        "endSec": 58.57
      },
      {
        "text": "menyambutnya",
        "startSec": 58.57,
        "endSec": 59.256
      },
      {
        "text": "pulang",
        "startSec": 59.256,
        "endSec": 59.69
      },
      {
        "text": "dan",
        "startSec": 59.69,
        "endSec": 59.862
      },
      {
        "text": "mereka",
        "startSec": 59.862,
        "endSec": 60.205
      },
      {
        "text": "menutup",
        "startSec": 60.205,
        "endSec": 60.605
      },
      {
        "text": "pintu",
        "startSec": 60.605,
        "endSec": 60.891
      },
      {
        "text": "tepat",
        "startSec": 60.891,
        "endSec": 61.177
      },
      {
        "text": "di",
        "startSec": 61.177,
        "endSec": 61.291
      },
      {
        "text": "depan",
        "startSec": 61.291,
        "endSec": 61.577
      },
      {
        "text": "wajahnya",
        "startSec": 61.577,
        "endSec": 62.217
      },
      {
        "text": "Tepat",
        "startSec": 62.217,
        "endSec": 62.457
      },
      {
        "text": "saat",
        "startSec": 62.457,
        "endSec": 62.649
      },
      {
        "text": "itu",
        "startSec": 62.649,
        "endSec": 62.87
      },
      {
        "text": "langit",
        "startSec": 62.87,
        "endSec": 63.158
      },
      {
        "text": "Wakanda",
        "startSec": 63.158,
        "endSec": 63.493
      },
      {
        "text": "mendadak",
        "startSec": 63.493,
        "endSec": 63.877
      },
      {
        "text": "berubah",
        "startSec": 63.877,
        "endSec": 64.213
      },
      {
        "text": "hitam",
        "startSec": 64.213,
        "endSec": 64.453
      },
      {
        "text": "pekat",
        "startSec": 64.453,
        "endSec": 64.693
      },
      {
        "text": "dan",
        "startSec": 64.693,
        "endSec": 64.837
      },
      {
        "text": "merah",
        "startSec": 64.837,
        "endSec": 65.077
      },
      {
        "text": "darah!",
        "startSec": 65.077,
        "endSec": 65.47
      },
      {
        "text": "Apa",
        "startSec": 65.47,
        "endSec": 65.614
      },
      {
        "text": "yang",
        "startSec": 65.614,
        "endSec": 65.806
      },
      {
        "text": "terjadi",
        "startSec": 65.806,
        "endSec": 66.142
      },
      {
        "text": "di",
        "startSec": 66.142,
        "endSec": 66.238
      },
      {
        "text": "bawah",
        "startSec": 66.238,
        "endSec": 66.478
      },
      {
        "text": "laut",
        "startSec": 66.478,
        "endSec": 66.67
      },
      {
        "text": "Atlantis?",
        "startSec": 66.67,
        "endSec": 67.208
      },
      {
        "text": "Lanjut",
        "startSec": 67.208,
        "endSec": 67.496
      },
      {
        "text": "Part",
        "startSec": 67.496,
        "endSec": 67.687
      },
      {
        "text": "2!",
        "startSec": 67.687,
        "endSec": 67.937
      }
    ]
  },
  "part2": {
    "id": "BlackPantherNamorDoomedPart2",
    "fps": 60,
    "audioFile": "vo-bp-namor-part2.mp3",
    "audioDurationSec": 50.469,
    "totalFrames": 3063,
    "scenes": [
      {
        "image": "bp-namor-doomed/10_namor_wall_smash.jpg",
        "fromX": 48,
        "fromY": 26,
        "fromScale": 1.9,
        "toX": 52,
        "toY": 74,
        "toScale": 1.7,
        "from": 0,
        "duration": 516
      },
      {
        "image": "bp-namor-doomed/11_merely_namor_red_sea.jpg",
        "fromX": 36,
        "fromY": 28,
        "fromScale": 1.9,
        "toX": 64,
        "toY": 74,
        "toScale": 1.75,
        "from": 516,
        "duration": 449
      },
      {
        "image": "bp-namor-doomed/12_atlantis_explosion.jpg",
        "fromX": 50,
        "fromY": 26,
        "fromScale": 1.9,
        "toX": 50,
        "toY": 74,
        "toScale": 1.7,
        "from": 965,
        "duration": 387
      },
      {
        "image": "bp-namor-doomed/13_demons_invade.jpg",
        "fromX": 35,
        "fromY": 28,
        "fromScale": 1.9,
        "toX": 66,
        "toY": 72,
        "toScale": 1.75,
        "from": 1352,
        "duration": 429
      },
      {
        "image": "bp-namor-doomed/14_namor_punch.jpg",
        "fromX": 56,
        "fromY": 30,
        "fromScale": 1.95,
        "toX": 48,
        "toY": 66,
        "toScale": 1.75,
        "from": 1781,
        "duration": 402
      },
      {
        "image": "bp-namor-doomed/15_imperius_rex_horde.jpg",
        "fromX": 52,
        "fromY": 26,
        "fromScale": 1.9,
        "toX": 48,
        "toY": 72,
        "toScale": 1.7,
        "from": 2183,
        "duration": 381
      },
      {
        "image": "bp-namor-doomed/16_namor_defeat.jpg",
        "fromX": 46,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 50,
        "toY": 74,
        "toScale": 1.65,
        "from": 2564,
        "duration": 499
      }
    ],
    "words": [
      {
        "text": "Lanjut",
        "startSec": 0.067,
        "endSec": 0.389
      },
      {
        "text": "Part",
        "startSec": 0.389,
        "endSec": 0.604
      },
      {
        "text": "2!",
        "startSec": 0.604,
        "endSec": 0.883
      },
      {
        "text": "Jauh",
        "startSec": 0.883,
        "endSec": 1.098
      },
      {
        "text": "di",
        "startSec": 1.098,
        "endSec": 1.206
      },
      {
        "text": "dasar",
        "startSec": 1.206,
        "endSec": 1.474
      },
      {
        "text": "laut",
        "startSec": 1.474,
        "endSec": 1.689
      },
      {
        "text": "Atlantis",
        "startSec": 1.689,
        "endSec": 2.205
      },
      {
        "text": "Namor",
        "startSec": 2.205,
        "endSec": 2.473
      },
      {
        "text": "yang",
        "startSec": 2.473,
        "endSec": 2.688
      },
      {
        "text": "sudah",
        "startSec": 2.688,
        "endSec": 2.957
      },
      {
        "text": "melepas",
        "startSec": 2.957,
        "endSec": 3.333
      },
      {
        "text": "mahkotanya",
        "startSec": 3.333,
        "endSec": 3.87
      },
      {
        "text": "mendadak",
        "startSec": 3.87,
        "endSec": 4.299
      },
      {
        "text": "menjebol",
        "startSec": 4.299,
        "endSec": 4.729
      },
      {
        "text": "tembok",
        "startSec": 4.729,
        "endSec": 5.051
      },
      {
        "text": "rumah",
        "startSec": 5.051,
        "endSec": 5.32
      },
      {
        "text": "buat",
        "startSec": 5.32,
        "endSec": 5.535
      },
      {
        "text": "menghentikan",
        "startSec": 5.535,
        "endSec": 6.179
      },
      {
        "text": "seorang",
        "startSec": 6.179,
        "endSec": 6.555
      },
      {
        "text": "pria",
        "startSec": 6.555,
        "endSec": 6.77
      },
      {
        "text": "mabuk",
        "startSec": 6.77,
        "endSec": 7.039
      },
      {
        "text": "yang",
        "startSec": 7.039,
        "endSec": 7.253
      },
      {
        "text": "mau",
        "startSec": 7.253,
        "endSec": 7.415
      },
      {
        "text": "memukuli",
        "startSec": 7.415,
        "endSec": 7.844
      },
      {
        "text": "keluarganya!",
        "startSec": 7.844,
        "endSec": 8.607
      },
      {
        "text": "Setelah",
        "startSec": 8.607,
        "endSec": 8.972
      },
      {
        "text": "melumpuhkan",
        "startSec": 8.972,
        "endSec": 9.545
      },
      {
        "text": "pria",
        "startSec": 9.545,
        "endSec": 9.754
      },
      {
        "text": "itu",
        "startSec": 9.754,
        "endSec": 9.91
      },
      {
        "text": "dan",
        "startSec": 9.91,
        "endSec": 10.066
      },
      {
        "text": "menolak",
        "startSec": 10.066,
        "endSec": 10.431
      },
      {
        "text": "dipanggil",
        "startSec": 10.431,
        "endSec": 10.9
      },
      {
        "text": "raja",
        "startSec": 10.9,
        "endSec": 11.109
      },
      {
        "text": "lagi",
        "startSec": 11.109,
        "endSec": 11.4
      },
      {
        "text": "lautan",
        "startSec": 11.4,
        "endSec": 11.713
      },
      {
        "text": "mendadak",
        "startSec": 11.713,
        "endSec": 12.13
      },
      {
        "text": "berubah",
        "startSec": 12.13,
        "endSec": 12.495
      },
      {
        "text": "merah",
        "startSec": 12.495,
        "endSec": 12.756
      },
      {
        "text": "darah!",
        "startSec": 12.756,
        "endSec": 13.183
      },
      {
        "text": "Mengira",
        "startSec": 13.183,
        "endSec": 13.548
      },
      {
        "text": "manusia",
        "startSec": 13.548,
        "endSec": 13.913
      },
      {
        "text": "darat",
        "startSec": 13.913,
        "endSec": 14.173
      },
      {
        "text": "menyerang",
        "startSec": 14.173,
        "endSec": 14.726
      },
      {
        "text": "Namor",
        "startSec": 14.726,
        "endSec": 14.986
      },
      {
        "text": "melesat",
        "startSec": 14.986,
        "endSec": 15.351
      },
      {
        "text": "ke",
        "startSec": 15.351,
        "endSec": 15.455
      },
      {
        "text": "permukaan!",
        "startSec": 15.455,
        "endSec": 16.091
      },
      {
        "text": "Tapi",
        "startSec": 16.091,
        "endSec": 16.289
      },
      {
        "text": "nggak",
        "startSec": 16.289,
        "endSec": 16.536
      },
      {
        "text": "ada",
        "startSec": 16.536,
        "endSec": 16.685
      },
      {
        "text": "kapal",
        "startSec": 16.685,
        "endSec": 16.932
      },
      {
        "text": "perang",
        "startSec": 16.932,
        "endSec": 17.229
      },
      {
        "text": "di",
        "startSec": 17.229,
        "endSec": 17.328
      },
      {
        "text": "atas",
        "startSec": 17.328,
        "endSec": 17.525
      },
      {
        "text": "sana—malah",
        "startSec": 17.525,
        "endSec": 17.971
      },
      {
        "text": "ledakan",
        "startSec": 17.971,
        "endSec": 18.317
      },
      {
        "text": "raksasa",
        "startSec": 18.317,
        "endSec": 18.663
      },
      {
        "text": "meletus",
        "startSec": 18.663,
        "endSec": 19.009
      },
      {
        "text": "dari",
        "startSec": 19.009,
        "endSec": 19.207
      },
      {
        "text": "dasar",
        "startSec": 19.207,
        "endSec": 19.454
      },
      {
        "text": "laut!",
        "startSec": 19.454,
        "endSec": 19.811
      },
      {
        "text": "Namor",
        "startSec": 19.811,
        "endSec": 20.058
      },
      {
        "text": "langsung",
        "startSec": 20.058,
        "endSec": 20.454
      },
      {
        "text": "menukik",
        "startSec": 20.454,
        "endSec": 20.8
      },
      {
        "text": "balik",
        "startSec": 20.8,
        "endSec": 21.047
      },
      {
        "text": "ke",
        "startSec": 21.047,
        "endSec": 21.146
      },
      {
        "text": "bawah",
        "startSec": 21.146,
        "endSec": 21.393
      },
      {
        "text": "sambil",
        "startSec": 21.393,
        "endSec": 21.69
      },
      {
        "text": "berteriak",
        "startSec": 21.69,
        "endSec": 22.135
      },
      {
        "text": "panik!",
        "startSec": 22.135,
        "endSec": 22.541
      },
      {
        "text": "Pemandangan",
        "startSec": 22.541,
        "endSec": 23.069
      },
      {
        "text": "mengerikan",
        "startSec": 23.069,
        "endSec": 23.549
      },
      {
        "text": "menyambutnya",
        "startSec": 23.549,
        "endSec": 24.201
      },
      {
        "text": "celah",
        "startSec": 24.201,
        "endSec": 24.441
      },
      {
        "text": "api",
        "startSec": 24.441,
        "endSec": 24.585
      },
      {
        "text": "neraka",
        "startSec": 24.585,
        "endSec": 24.873
      },
      {
        "text": "terbelah",
        "startSec": 24.873,
        "endSec": 25.257
      },
      {
        "text": "di",
        "startSec": 25.257,
        "endSec": 25.353
      },
      {
        "text": "dasar",
        "startSec": 25.353,
        "endSec": 25.593
      },
      {
        "text": "samudra!",
        "startSec": 25.593,
        "endSec": 26.082
      },
      {
        "text": "Pasukan",
        "startSec": 26.082,
        "endSec": 26.418
      },
      {
        "text": "iblis",
        "startSec": 26.418,
        "endSec": 26.658
      },
      {
        "text": "merah",
        "startSec": 26.658,
        "endSec": 26.898
      },
      {
        "text": "membantai",
        "startSec": 26.898,
        "endSec": 27.33
      },
      {
        "text": "warga",
        "startSec": 27.33,
        "endSec": 27.57
      },
      {
        "text": "Atlantis",
        "startSec": 27.57,
        "endSec": 27.954
      },
      {
        "text": "sambil",
        "startSec": 27.954,
        "endSec": 28.242
      },
      {
        "text": "mengincar",
        "startSec": 28.242,
        "endSec": 28.674
      },
      {
        "text": "kepala",
        "startSec": 28.674,
        "endSec": 28.962
      },
      {
        "text": "sang",
        "startSec": 28.962,
        "endSec": 29.154
      },
      {
        "text": "raja",
        "startSec": 29.154,
        "endSec": 29.345
      },
      {
        "text": "laut!",
        "startSec": 29.345,
        "endSec": 29.691
      },
      {
        "text": "Namor",
        "startSec": 29.691,
        "endSec": 29.937
      },
      {
        "text": "langsung",
        "startSec": 29.937,
        "endSec": 30.33
      },
      {
        "text": "melesat",
        "startSec": 30.33,
        "endSec": 30.675
      },
      {
        "text": "menghantam",
        "startSec": 30.675,
        "endSec": 31.167
      },
      {
        "text": "komandan",
        "startSec": 31.167,
        "endSec": 31.56
      },
      {
        "text": "iblis",
        "startSec": 31.56,
        "endSec": 31.806
      },
      {
        "text": "itu",
        "startSec": 31.806,
        "endSec": 31.954
      },
      {
        "text": "dengan",
        "startSec": 31.954,
        "endSec": 32.249
      },
      {
        "text": "pukulan",
        "startSec": 32.249,
        "endSec": 32.593
      },
      {
        "text": "super",
        "startSec": 32.593,
        "endSec": 32.839
      },
      {
        "text": "dahsyat!",
        "startSec": 32.839,
        "endSec": 33.341
      },
      {
        "text": "Walau",
        "startSec": 33.341,
        "endSec": 33.587
      },
      {
        "text": "bukan",
        "startSec": 33.587,
        "endSec": 33.833
      },
      {
        "text": "raja",
        "startSec": 33.833,
        "endSec": 34.03
      },
      {
        "text": "lagi",
        "startSec": 34.03,
        "endSec": 34.305
      },
      {
        "text": "Namor",
        "startSec": 34.305,
        "endSec": 34.551
      },
      {
        "text": "bersumpah",
        "startSec": 34.551,
        "endSec": 34.994
      },
      {
        "text": "tetap",
        "startSec": 34.994,
        "endSec": 35.24
      },
      {
        "text": "berdiri",
        "startSec": 35.24,
        "endSec": 35.584
      },
      {
        "text": "demi",
        "startSec": 35.584,
        "endSec": 35.781
      },
      {
        "text": "rakyatnya!",
        "startSec": 35.781,
        "endSec": 36.381
      },
      {
        "text": "Dengan",
        "startSec": 36.381,
        "endSec": 36.677
      },
      {
        "text": "teriakan",
        "startSec": 36.677,
        "endSec": 37.071
      },
      {
        "text": "Imperius",
        "startSec": 37.071,
        "endSec": 37.466
      },
      {
        "text": "Rex",
        "startSec": 37.466,
        "endSec": 37.692
      },
      {
        "text": "Namor",
        "startSec": 37.692,
        "endSec": 37.939
      },
      {
        "text": "bertarung",
        "startSec": 37.939,
        "endSec": 38.383
      },
      {
        "text": "habis-habisan",
        "startSec": 38.383,
        "endSec": 38.974
      },
      {
        "text": "seorang",
        "startSec": 38.974,
        "endSec": 39.319
      },
      {
        "text": "diri",
        "startSec": 39.319,
        "endSec": 39.517
      },
      {
        "text": "menghadapi",
        "startSec": 39.517,
        "endSec": 40.01
      },
      {
        "text": "ratusan",
        "startSec": 40.01,
        "endSec": 40.355
      },
      {
        "text": "monster",
        "startSec": 40.355,
        "endSec": 40.7
      },
      {
        "text": "neraka",
        "startSec": 40.7,
        "endSec": 40.996
      },
      {
        "text": "di",
        "startSec": 40.996,
        "endSec": 41.094
      },
      {
        "text": "tengah",
        "startSec": 41.094,
        "endSec": 41.39
      },
      {
        "text": "kota",
        "startSec": 41.39,
        "endSec": 41.587
      },
      {
        "text": "Atlantis",
        "startSec": 41.587,
        "endSec": 41.982
      },
      {
        "text": "yang",
        "startSec": 41.982,
        "endSec": 42.179
      },
      {
        "text": "terbakar!",
        "startSec": 42.179,
        "endSec": 42.731
      },
      {
        "text": "Namun",
        "startSec": 42.731,
        "endSec": 42.954
      },
      {
        "text": "jumlah",
        "startSec": 42.954,
        "endSec": 43.221
      },
      {
        "text": "mereka",
        "startSec": 43.221,
        "endSec": 43.488
      },
      {
        "text": "terlalu",
        "startSec": 43.488,
        "endSec": 43.8
      },
      {
        "text": "gila!",
        "startSec": 43.8,
        "endSec": 44.12
      },
      {
        "text": "Namor",
        "startSec": 44.12,
        "endSec": 44.343
      },
      {
        "text": "dicekik",
        "startSec": 44.343,
        "endSec": 44.726
      },
      {
        "text": "dihajar",
        "startSec": 44.726,
        "endSec": 45.037
      },
      {
        "text": "menembus",
        "startSec": 45.037,
        "endSec": 45.394
      },
      {
        "text": "reruntuhan",
        "startSec": 45.394,
        "endSec": 45.839
      },
      {
        "text": "istana",
        "startSec": 45.839,
        "endSec": 46.177
      },
      {
        "text": "hingga",
        "startSec": 46.177,
        "endSec": 46.444
      },
      {
        "text": "tenggelam",
        "startSec": 46.444,
        "endSec": 46.845
      },
      {
        "text": "tak",
        "startSec": 46.845,
        "endSec": 46.979
      },
      {
        "text": "sadarkan",
        "startSec": 46.979,
        "endSec": 47.335
      },
      {
        "text": "diri",
        "startSec": 47.335,
        "endSec": 47.513
      },
      {
        "text": "ke",
        "startSec": 47.513,
        "endSec": 47.602
      },
      {
        "text": "dasar",
        "startSec": 47.602,
        "endSec": 47.825
      },
      {
        "text": "jurang",
        "startSec": 47.825,
        "endSec": 48.234
      },
      {
        "text": "Siapa",
        "startSec": 48.234,
        "endSec": 48.457
      },
      {
        "text": "dalang",
        "startSec": 48.457,
        "endSec": 48.724
      },
      {
        "text": "di",
        "startSec": 48.724,
        "endSec": 48.813
      },
      {
        "text": "balik",
        "startSec": 48.813,
        "endSec": 49.036
      },
      {
        "text": "semua",
        "startSec": 49.036,
        "endSec": 49.258
      },
      {
        "text": "ini?",
        "startSec": 49.258,
        "endSec": 49.534
      },
      {
        "text": "Lanjut",
        "startSec": 49.534,
        "endSec": 49.801
      },
      {
        "text": "Part",
        "startSec": 49.801,
        "endSec": 49.979
      },
      {
        "text": "3!",
        "startSec": 49.979,
        "endSec": 50.211
      }
    ]
  },
  "part3": {
    "id": "BlackPantherNamorDoomedPart3",
    "fps": 60,
    "audioFile": "vo-bp-namor-part3.mp3",
    "audioDurationSec": 53.002,
    "totalFrames": 3215,
    "scenes": [
      {
        "image": "bp-namor-doomed/09_blood_red_sky.jpg",
        "fromX": 50,
        "fromY": 32,
        "fromScale": 1.7,
        "toX": 50,
        "toY": 50,
        "toScale": 1.05,
        "from": 0,
        "duration": 629
      },
      {
        "image": "bp-namor-doomed/17_namor_citadel_crash.jpg",
        "fromX": 45,
        "fromY": 26,
        "fromScale": 1.95,
        "toX": 56,
        "toY": 72,
        "toScale": 1.75,
        "from": 629,
        "duration": 564
      },
      {
        "image": "bp-namor-doomed/18_namor_asks_help.jpg",
        "fromX": 35,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 64,
        "toY": 74,
        "toScale": 1.75,
        "from": 1193,
        "duration": 618
      },
      {
        "image": "bp-namor-doomed/01_cover.jpg",
        "fromX": 36,
        "fromY": 52,
        "fromScale": 1.85,
        "toX": 68,
        "toY": 26,
        "toScale": 1.9,
        "from": 1811,
        "duration": 534
      },
      {
        "image": "bp-namor-doomed/19_doom_hell_splash.jpg",
        "fromX": 42,
        "fromY": 28,
        "fromScale": 2.15,
        "toX": 50,
        "toY": 54,
        "toScale": 1.03,
        "from": 2345,
        "duration": 870
      }
    ],
    "words": [
      {
        "text": "Part",
        "startSec": 0.067,
        "endSec": 0.335
      },
      {
        "text": "3",
        "startSec": 0.335,
        "endSec": 0.576
      },
      {
        "text": "klimaksnya!",
        "startSec": 0.576,
        "endSec": 1.46
      },
      {
        "text": "Di",
        "startSec": 1.46,
        "endSec": 1.594
      },
      {
        "text": "bawah",
        "startSec": 1.594,
        "endSec": 1.929
      },
      {
        "text": "langit",
        "startSec": 1.929,
        "endSec": 2.33
      },
      {
        "text": "merah",
        "startSec": 2.33,
        "endSec": 2.665
      },
      {
        "text": "darah",
        "startSec": 2.665,
        "endSec": 3
      },
      {
        "text": "yang",
        "startSec": 3,
        "endSec": 3.268
      },
      {
        "text": "menyelimuti",
        "startSec": 3.268,
        "endSec": 4.005
      },
      {
        "text": "Wakanda",
        "startSec": 4.005,
        "endSec": 4.581
      },
      {
        "text": "T'Challa",
        "startSec": 4.581,
        "endSec": 5.049
      },
      {
        "text": "yang",
        "startSec": 5.049,
        "endSec": 5.317
      },
      {
        "text": "sedang",
        "startSec": 5.317,
        "endSec": 5.719
      },
      {
        "text": "ragu",
        "startSec": 5.719,
        "endSec": 5.987
      },
      {
        "text": "sama",
        "startSec": 5.987,
        "endSec": 6.255
      },
      {
        "text": "kepemimpinannya",
        "startSec": 6.255,
        "endSec": 7.259
      },
      {
        "text": "mendadak",
        "startSec": 7.259,
        "endSec": 7.795
      },
      {
        "text": "dikejutkan",
        "startSec": 7.795,
        "endSec": 8.465
      },
      {
        "text": "keributan",
        "startSec": 8.465,
        "endSec": 9.067
      },
      {
        "text": "besar",
        "startSec": 9.067,
        "endSec": 9.402
      },
      {
        "text": "di",
        "startSec": 9.402,
        "endSec": 9.536
      },
      {
        "text": "pintu",
        "startSec": 9.536,
        "endSec": 9.871
      },
      {
        "text": "istana!",
        "startSec": 9.871,
        "endSec": 10.487
      },
      {
        "text": "Namor",
        "startSec": 10.487,
        "endSec": 10.823
      },
      {
        "text": "menerobos",
        "startSec": 10.823,
        "endSec": 11.427
      },
      {
        "text": "masuk",
        "startSec": 11.427,
        "endSec": 11.763
      },
      {
        "text": "dalam",
        "startSec": 11.763,
        "endSec": 12.098
      },
      {
        "text": "kondisi",
        "startSec": 12.098,
        "endSec": 12.568
      },
      {
        "text": "babak",
        "startSec": 12.568,
        "endSec": 12.904
      },
      {
        "text": "belur",
        "startSec": 12.904,
        "endSec": 13.24
      },
      {
        "text": "penuh",
        "startSec": 13.24,
        "endSec": 13.576
      },
      {
        "text": "darah!",
        "startSec": 13.576,
        "endSec": 14.126
      },
      {
        "text": "Begitu",
        "startSec": 14.126,
        "endSec": 14.529
      },
      {
        "text": "melihat",
        "startSec": 14.529,
        "endSec": 14.999
      },
      {
        "text": "T'Challa",
        "startSec": 14.999,
        "endSec": 15.469
      },
      {
        "text": "duduk",
        "startSec": 15.469,
        "endSec": 15.805
      },
      {
        "text": "kembali",
        "startSec": 15.805,
        "endSec": 16.275
      },
      {
        "text": "di",
        "startSec": 16.275,
        "endSec": 16.409
      },
      {
        "text": "takhta",
        "startSec": 16.409,
        "endSec": 16.919
      },
      {
        "text": "amarah",
        "startSec": 16.919,
        "endSec": 17.322
      },
      {
        "text": "Namor",
        "startSec": 17.322,
        "endSec": 17.658
      },
      {
        "text": "langsung",
        "startSec": 17.658,
        "endSec": 18.195
      },
      {
        "text": "meledak",
        "startSec": 18.195,
        "endSec": 18.665
      },
      {
        "text": "menghina",
        "startSec": 18.665,
        "endSec": 19.202
      },
      {
        "text": "Wakanda!",
        "startSec": 19.202,
        "endSec": 19.887
      },
      {
        "text": "Usai",
        "startSec": 19.887,
        "endSec": 20.13
      },
      {
        "text": "dilumpuhkan",
        "startSec": 20.13,
        "endSec": 20.799
      },
      {
        "text": "pengawal",
        "startSec": 20.799,
        "endSec": 21.285
      },
      {
        "text": "istana",
        "startSec": 21.285,
        "endSec": 21.748
      },
      {
        "text": "Namor",
        "startSec": 21.748,
        "endSec": 22.052
      },
      {
        "text": "akhirnya",
        "startSec": 22.052,
        "endSec": 22.538
      },
      {
        "text": "menelan",
        "startSec": 22.538,
        "endSec": 22.964
      },
      {
        "text": "egonya",
        "startSec": 22.964,
        "endSec": 23.328
      },
      {
        "text": "di",
        "startSec": 23.328,
        "endSec": 23.45
      },
      {
        "text": "depan",
        "startSec": 23.45,
        "endSec": 23.754
      },
      {
        "text": "musuh",
        "startSec": 23.754,
        "endSec": 24.058
      },
      {
        "text": "bebuyutannya",
        "startSec": 24.058,
        "endSec": 24.788
      },
      {
        "text": "sendiri",
        "startSec": 24.788,
        "endSec": 25.311
      },
      {
        "text": "ia",
        "startSec": 25.311,
        "endSec": 25.432
      },
      {
        "text": "datang",
        "startSec": 25.432,
        "endSec": 25.797
      },
      {
        "text": "ke",
        "startSec": 25.797,
        "endSec": 25.919
      },
      {
        "text": "Wakanda",
        "startSec": 25.919,
        "endSec": 26.344
      },
      {
        "text": "untuk",
        "startSec": 26.344,
        "endSec": 26.648
      },
      {
        "text": "minta",
        "startSec": 26.648,
        "endSec": 26.952
      },
      {
        "text": "bantuan",
        "startSec": 26.952,
        "endSec": 27.378
      },
      {
        "text": "karena",
        "startSec": 27.378,
        "endSec": 27.743
      },
      {
        "text": "Atlantis",
        "startSec": 27.743,
        "endSec": 28.229
      },
      {
        "text": "sudah",
        "startSec": 28.229,
        "endSec": 28.533
      },
      {
        "text": "dihancurkan",
        "startSec": 28.533,
        "endSec": 29.202
      },
      {
        "text": "pasukan",
        "startSec": 29.202,
        "endSec": 29.628
      },
      {
        "text": "neraka!",
        "startSec": 29.628,
        "endSec": 30.187
      },
      {
        "text": "Saat",
        "startSec": 30.187,
        "endSec": 30.443
      },
      {
        "text": "menyadari",
        "startSec": 30.443,
        "endSec": 31.021
      },
      {
        "text": "langit",
        "startSec": 31.021,
        "endSec": 31.405
      },
      {
        "text": "merah",
        "startSec": 31.405,
        "endSec": 31.726
      },
      {
        "text": "dan",
        "startSec": 31.726,
        "endSec": 31.918
      },
      {
        "text": "invasi",
        "startSec": 31.918,
        "endSec": 32.303
      },
      {
        "text": "iblis",
        "startSec": 32.303,
        "endSec": 32.624
      },
      {
        "text": "terjadi",
        "startSec": 32.624,
        "endSec": 33.072
      },
      {
        "text": "bersamaan",
        "startSec": 33.072,
        "endSec": 33.752
      },
      {
        "text": "kedua",
        "startSec": 33.752,
        "endSec": 34.073
      },
      {
        "text": "raja",
        "startSec": 34.073,
        "endSec": 34.329
      },
      {
        "text": "rival",
        "startSec": 34.329,
        "endSec": 34.65
      },
      {
        "text": "itu",
        "startSec": 34.65,
        "endSec": 34.842
      },
      {
        "text": "saling",
        "startSec": 34.842,
        "endSec": 35.227
      },
      {
        "text": "bertatapan",
        "startSec": 35.227,
        "endSec": 35.868
      },
      {
        "text": "dengan",
        "startSec": 35.868,
        "endSec": 36.253
      },
      {
        "text": "ngeri—mereka",
        "startSec": 36.253,
        "endSec": 36.958
      },
      {
        "text": "berdua",
        "startSec": 36.958,
        "endSec": 37.343
      },
      {
        "text": "tahu",
        "startSec": 37.343,
        "endSec": 37.599
      },
      {
        "text": "persis",
        "startSec": 37.599,
        "endSec": 37.984
      },
      {
        "text": "siapa",
        "startSec": 37.984,
        "endSec": 38.305
      },
      {
        "text": "dalangnya!",
        "startSec": 38.305,
        "endSec": 39.087
      },
      {
        "text": "Di",
        "startSec": 39.087,
        "endSec": 39.209
      },
      {
        "text": "tengah",
        "startSec": 39.209,
        "endSec": 39.575
      },
      {
        "text": "kobaran",
        "startSec": 39.575,
        "endSec": 40.003
      },
      {
        "text": "api",
        "startSec": 40.003,
        "endSec": 40.186
      },
      {
        "text": "neraka",
        "startSec": 40.186,
        "endSec": 40.65
      },
      {
        "text": "berdiri",
        "startSec": 40.65,
        "endSec": 41.078
      },
      {
        "text": "Doctor",
        "startSec": 41.078,
        "endSec": 41.444
      },
      {
        "text": "Doom",
        "startSec": 41.444,
        "endSec": 41.688
      },
      {
        "text": "dengan",
        "startSec": 41.688,
        "endSec": 42.055
      },
      {
        "text": "topeng",
        "startSec": 42.055,
        "endSec": 42.421
      },
      {
        "text": "retak",
        "startSec": 42.421,
        "endSec": 42.726
      },
      {
        "text": "menyala",
        "startSec": 42.726,
        "endSec": 43.154
      },
      {
        "text": "api",
        "startSec": 43.154,
        "endSec": 43.337
      },
      {
        "text": "ungu",
        "startSec": 43.337,
        "endSec": 43.581
      },
      {
        "text": "di",
        "startSec": 43.581,
        "endSec": 43.703
      },
      {
        "text": "atas",
        "startSec": 43.703,
        "endSec": 43.948
      },
      {
        "text": "gunung",
        "startSec": 43.948,
        "endSec": 44.314
      },
      {
        "text": "tengkorak!",
        "startSec": 44.314,
        "endSec": 45.059
      },
      {
        "text": "Doctor",
        "startSec": 45.059,
        "endSec": 45.425
      },
      {
        "text": "Doom",
        "startSec": 45.425,
        "endSec": 45.669
      },
      {
        "text": "resmi",
        "startSec": 45.669,
        "endSec": 45.975
      },
      {
        "text": "menyatakan",
        "startSec": 45.975,
        "endSec": 46.585
      },
      {
        "text": "perang",
        "startSec": 46.585,
        "endSec": 46.952
      },
      {
        "text": "pada",
        "startSec": 46.952,
        "endSec": 47.196
      },
      {
        "text": "dunia!",
        "startSec": 47.196,
        "endSec": 47.697
      },
      {
        "text": "Menurut",
        "startSec": 47.697,
        "endSec": 48.124
      },
      {
        "text": "lo",
        "startSec": 48.124,
        "endSec": 48.344
      },
      {
        "text": "Wakanda",
        "startSec": 48.344,
        "endSec": 48.771
      },
      {
        "text": "dan",
        "startSec": 48.771,
        "endSec": 48.955
      },
      {
        "text": "Atlantis",
        "startSec": 48.955,
        "endSec": 49.443
      },
      {
        "text": "bakal",
        "startSec": 49.443,
        "endSec": 49.748
      },
      {
        "text": "sanggup",
        "startSec": 49.748,
        "endSec": 50.176
      },
      {
        "text": "ngalahin",
        "startSec": 50.176,
        "endSec": 50.664
      },
      {
        "text": "Doom",
        "startSec": 50.664,
        "endSec": 50.909
      },
      {
        "text": "versi",
        "startSec": 50.909,
        "endSec": 51.214
      },
      {
        "text": "neraka",
        "startSec": 51.214,
        "endSec": 51.58
      },
      {
        "text": "ini?",
        "startSec": 51.58,
        "endSec": 51.959
      },
      {
        "text": "Komen",
        "startSec": 51.959,
        "endSec": 52.264
      },
      {
        "text": "di",
        "startSec": 52.264,
        "endSec": 52.386
      },
      {
        "text": "bawah!",
        "startSec": 52.386,
        "endSec": 52.887
      }
    ]
  }
} as const;
