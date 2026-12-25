import type { EduWordTiming } from "../components/EduClayScene";

export type MilesPart2Config = {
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

export const MILES_MORALES_PART2_DATA: MilesPart2Config = {
  "id": "MilesMoralesPart2",
  "audioFile": "vo-miles-part2-master.mp3",
  "popSfxFile": "pop.mp3",
  "audioDurationSec": 83.174,
  "totalFrames": 2525,
  "sceneFrames": {
    "scene1": {
      "from": 0,
      "duration": 700
    },
    "scene2": {
      "from": 700,
      "duration": 584
    },
    "scene3": {
      "from": 1284,
      "duration": 600
    },
    "scene4": {
      "from": 1884,
      "duration": 641
    }
  },
  "gifs": {
    "scene1": "Gemini_Generated_Gif_v2v09dv2v09dv2v0.gif",
    "scene2": "Gemini_Generated_Gif_m7c31cm7c31cm7c3.gif",
    "scene3": "Gemini_Generated_Gif_wy210mwy210mwy21.gif",
    "scene4": "Gemini_Generated_Gif_hs3v02hs3v02hs3v.gif"
  },
  "words": [
    {
      "text": "Melanjutkan",
      "startSec": 0.133,
      "endSec": 0.956
    },
    {
      "text": "Part",
      "startSec": 0.956,
      "endSec": 1.256,
      "isKeyword": true
    },
    {
      "text": "1,",
      "startSec": 1.256,
      "endSec": 1.54
    },
    {
      "text": "nasib",
      "startSec": 1.54,
      "endSec": 1.914
    },
    {
      "text": "Miles",
      "startSec": 1.914,
      "endSec": 2.288,
      "isKeyword": true
    },
    {
      "text": "Morales",
      "startSec": 2.288,
      "endSec": 2.812,
      "isKeyword": true
    },
    {
      "text": "berubah",
      "startSec": 2.812,
      "endSec": 3.336
    },
    {
      "text": "total",
      "startSec": 3.336,
      "endSec": 3.71
    },
    {
      "text": "dimulai",
      "startSec": 3.71,
      "endSec": 4.234
    },
    {
      "text": "dari",
      "startSec": 4.234,
      "endSec": 4.534
    },
    {
      "text": "angka",
      "startSec": 4.534,
      "endSec": 4.908
    },
    {
      "text": "yang",
      "startSec": 4.908,
      "endSec": 5.207
    },
    {
      "text": "sama:",
      "startSec": 5.207,
      "endSec": 5.641
    },
    {
      "text": "42!",
      "startSec": 5.641,
      "endSec": 6.053,
      "isKeyword": true
    },
    {
      "text": "Di",
      "startSec": 6.493,
      "endSec": 6.614
    },
    {
      "text": "auditorium",
      "startSec": 6.614,
      "endSec": 7.22
    },
    {
      "text": "undian",
      "startSec": 7.22,
      "endSec": 7.584
    },
    {
      "text": "masuk",
      "startSec": 7.584,
      "endSec": 7.887
    },
    {
      "text": "sekolah",
      "startSec": 7.887,
      "endSec": 8.312
    },
    {
      "text": "unggulan",
      "startSec": 8.312,
      "endSec": 8.797
    },
    {
      "text": "Brooklyn",
      "startSec": 8.797,
      "endSec": 9.282,
      "isKeyword": true
    },
    {
      "text": "Visions",
      "startSec": 9.282,
      "endSec": 9.706
    },
    {
      "text": "Academy,",
      "startSec": 9.706,
      "endSec": 10.24
    },
    {
      "text": "bola",
      "startSec": 10.24,
      "endSec": 10.482
    },
    {
      "text": "nomor",
      "startSec": 10.482,
      "endSec": 10.785
    },
    {
      "text": "42",
      "startSec": 10.785,
      "endSec": 10.906,
      "isKeyword": true
    },
    {
      "text": "terpilih",
      "startSec": 10.906,
      "endSec": 11.391
    },
    {
      "text": "dengan",
      "startSec": 11.391,
      "endSec": 11.755
    },
    {
      "text": "nama",
      "startSec": 11.755,
      "endSec": 11.998
    },
    {
      "text": "Miles.",
      "startSec": 11.998,
      "endSec": 12.513,
      "isKeyword": true
    },
    {
      "text": "Saking",
      "startSec": 12.733,
      "endSec": 13.106
    },
    {
      "text": "senangnya,",
      "startSec": 13.106,
      "endSec": 13.778
    },
    {
      "text": "Miles",
      "startSec": 13.778,
      "endSec": 14.088,
      "isKeyword": true
    },
    {
      "text": "mampir",
      "startSec": 14.088,
      "endSec": 14.461
    },
    {
      "text": "ke",
      "startSec": 14.461,
      "endSec": 14.586
    },
    {
      "text": "apartemen",
      "startSec": 14.586,
      "endSec": 15.145
    },
    {
      "text": "Paman",
      "startSec": 15.145,
      "endSec": 15.456
    },
    {
      "text": "Aaron,",
      "startSec": 15.456,
      "endSec": 15.879,
      "isKeyword": true
    },
    {
      "text": "tanpa",
      "startSec": 15.879,
      "endSec": 16.19
    },
    {
      "text": "tahu",
      "startSec": 16.19,
      "endSec": 16.439
    },
    {
      "text": "Laba-Laba",
      "startSec": 16.439,
      "endSec": 16.936,
      "isKeyword": true
    },
    {
      "text": "42",
      "startSec": 16.936,
      "endSec": 17.06,
      "isKeyword": true
    },
    {
      "text": "bersembunyi",
      "startSec": 17.06,
      "endSec": 17.744
    },
    {
      "text": "di",
      "startSec": 17.744,
      "endSec": 17.869
    },
    {
      "text": "tas",
      "startSec": 17.869,
      "endSec": 18.055
    },
    {
      "text": "pamannya,",
      "startSec": 18.055,
      "endSec": 18.664
    },
    {
      "text": "merayap",
      "startSec": 18.664,
      "endSec": 19.1
    },
    {
      "text": "keluar,",
      "startSec": 19.1,
      "endSec": 19.585
    },
    {
      "text": "dan",
      "startSec": 19.585,
      "endSec": 19.771
    },
    {
      "text": "langsung",
      "startSec": 19.771,
      "endSec": 20.268
    },
    {
      "text": "menggigit",
      "startSec": 20.268,
      "endSec": 20.828,
      "isKeyword": true
    },
    {
      "text": "tangan",
      "startSec": 20.828,
      "endSec": 21.201
    },
    {
      "text": "Miles",
      "startSec": 21.201,
      "endSec": 21.512,
      "isKeyword": true
    },
    {
      "text": "sampai",
      "startSec": 21.512,
      "endSec": 21.885
    },
    {
      "text": "ia",
      "startSec": 21.885,
      "endSec": 22.009
    },
    {
      "text": "jatuh",
      "startSec": 22.009,
      "endSec": 22.32
    },
    {
      "text": "pingsan!",
      "startSec": 22.32,
      "endSec": 22.973,
      "isKeyword": true
    },
    {
      "text": "Begitu",
      "startSec": 23.333,
      "endSec": 23.683
    },
    {
      "text": "Miles",
      "startSec": 23.683,
      "endSec": 23.974,
      "isKeyword": true
    },
    {
      "text": "sadar,",
      "startSec": 23.974,
      "endSec": 24.371
    },
    {
      "text": "ayahnya,",
      "startSec": 24.371,
      "endSec": 24.884
    },
    {
      "text": "Jefferson,",
      "startSec": 24.884,
      "endSec": 25.513,
      "isKeyword": true
    },
    {
      "text": "mendobrak",
      "startSec": 25.513,
      "endSec": 26.038
    },
    {
      "text": "masuk",
      "startSec": 26.038,
      "endSec": 26.329
    },
    {
      "text": "dengan",
      "startSec": 26.329,
      "endSec": 26.679
    },
    {
      "text": "murka",
      "startSec": 26.679,
      "endSec": 26.971
    },
    {
      "text": "dan",
      "startSec": 26.971,
      "endSec": 27.146
    },
    {
      "text": "mengusir",
      "startSec": 27.146,
      "endSec": 27.612
    },
    {
      "text": "Paman",
      "startSec": 27.612,
      "endSec": 27.903
    },
    {
      "text": "Aaron",
      "startSec": 27.903,
      "endSec": 28.195,
      "isKeyword": true
    },
    {
      "text": "dari",
      "startSec": 28.195,
      "endSec": 28.428
    },
    {
      "text": "kehidupan",
      "startSec": 28.428,
      "endSec": 28.953
    },
    {
      "text": "keluarga",
      "startSec": 28.953,
      "endSec": 29.419
    },
    {
      "text": "mereka.",
      "startSec": 29.419,
      "endSec": 29.973
    },
    {
      "text": "Di",
      "startSec": 30.253,
      "endSec": 30.357
    },
    {
      "text": "tengah",
      "startSec": 30.357,
      "endSec": 30.67
    },
    {
      "text": "keributan",
      "startSec": 30.67,
      "endSec": 31.139
    },
    {
      "text": "itu,",
      "startSec": 31.139,
      "endSec": 31.389
    },
    {
      "text": "Miles",
      "startSec": 31.389,
      "endSec": 31.65,
      "isKeyword": true
    },
    {
      "text": "menyelinap",
      "startSec": 31.65,
      "endSec": 32.171
    },
    {
      "text": "keluar",
      "startSec": 32.171,
      "endSec": 32.484
    },
    {
      "text": "ke",
      "startSec": 32.484,
      "endSec": 32.589
    },
    {
      "text": "jalanan",
      "startSec": 32.589,
      "endSec": 32.953
    },
    {
      "text": "Brooklyn.",
      "startSec": 32.953,
      "endSec": 33.553,
      "isKeyword": true
    },
    {
      "text": "Saat",
      "startSec": 33.933,
      "endSec": 34.16
    },
    {
      "text": "Jefferson",
      "startSec": 34.16,
      "endSec": 34.671,
      "isKeyword": true
    },
    {
      "text": "berlari",
      "startSec": 34.671,
      "endSec": 35.069
    },
    {
      "text": "mengejar",
      "startSec": 35.069,
      "endSec": 35.524
    },
    {
      "text": "dan",
      "startSec": 35.524,
      "endSec": 35.694
    },
    {
      "text": "memanggil",
      "startSec": 35.694,
      "endSec": 36.205
    },
    {
      "text": "namanya,",
      "startSec": 36.205,
      "endSec": 36.705
    },
    {
      "text": "sang",
      "startSec": 36.705,
      "endSec": 36.932
    },
    {
      "text": "ayah",
      "startSec": 36.932,
      "endSec": 37.16
    },
    {
      "text": "justru",
      "startSec": 37.16,
      "endSec": 37.5
    },
    {
      "text": "berjalan",
      "startSec": 37.5,
      "endSec": 37.955
    },
    {
      "text": "tepat",
      "startSec": 37.955,
      "endSec": 38.239
    },
    {
      "text": "melewati",
      "startSec": 38.239,
      "endSec": 38.693
    },
    {
      "text": "Miles",
      "startSec": 38.693,
      "endSec": 38.977,
      "isKeyword": true
    },
    {
      "text": "tanpa",
      "startSec": 38.977,
      "endSec": 39.261
    },
    {
      "text": "melihat",
      "startSec": 39.261,
      "endSec": 39.659
    },
    {
      "text": "apa-apa,",
      "startSec": 39.659,
      "endSec": 40.102
    },
    {
      "text": "tubuh",
      "startSec": 40.102,
      "endSec": 40.386
    },
    {
      "text": "Miles",
      "startSec": 40.386,
      "endSec": 40.67,
      "isKeyword": true
    },
    {
      "text": "mendadak",
      "startSec": 40.67,
      "endSec": 41.124
    },
    {
      "text": "menghilang",
      "startSec": 41.124,
      "endSec": 41.693,
      "isKeyword": true
    },
    {
      "text": "tak",
      "startSec": 41.693,
      "endSec": 41.863
    },
    {
      "text": "kasatmata!",
      "startSec": 41.863,
      "endSec": 42.573,
      "isKeyword": true
    },
    {
      "text": "Panik",
      "startSec": 42.793,
      "endSec": 43.068
    },
    {
      "text": "karena",
      "startSec": 43.068,
      "endSec": 43.398
    },
    {
      "text": "dikira",
      "startSec": 43.398,
      "endSec": 43.728
    },
    {
      "text": "mutan",
      "startSec": 43.728,
      "endSec": 44.003,
      "isKeyword": true
    },
    {
      "text": "oleh",
      "startSec": 44.003,
      "endSec": 44.223
    },
    {
      "text": "warga",
      "startSec": 44.223,
      "endSec": 44.498
    },
    {
      "text": "sekitar,",
      "startSec": 44.498,
      "endSec": 44.982
    },
    {
      "text": "Miles",
      "startSec": 44.982,
      "endSec": 45.257,
      "isKeyword": true
    },
    {
      "text": "melompat",
      "startSec": 45.257,
      "endSec": 45.697
    },
    {
      "text": "super",
      "startSec": 45.697,
      "endSec": 45.971
    },
    {
      "text": "tinggi",
      "startSec": 45.971,
      "endSec": 46.301
    },
    {
      "text": "dan",
      "startSec": 46.301,
      "endSec": 46.466
    },
    {
      "text": "secara",
      "startSec": 46.466,
      "endSec": 46.796
    },
    {
      "text": "naluriah",
      "startSec": 46.796,
      "endSec": 47.236
    },
    {
      "text": "melepaskan",
      "startSec": 47.236,
      "endSec": 47.786
    },
    {
      "text": "sengatan",
      "startSec": 47.786,
      "endSec": 48.226
    },
    {
      "text": "bio-elektrik",
      "startSec": 48.226,
      "endSec": 48.831
    },
    {
      "text": "Venom",
      "startSec": 48.831,
      "endSec": 49.106,
      "isKeyword": true
    },
    {
      "text": "Blast",
      "startSec": 49.106,
      "endSec": 49.381,
      "isKeyword": true
    },
    {
      "text": "saat",
      "startSec": 49.381,
      "endSec": 49.601
    },
    {
      "text": "dicegat",
      "startSec": 49.601,
      "endSec": 49.986
    },
    {
      "text": "perampok",
      "startSec": 49.986,
      "endSec": 50.426
    },
    {
      "text": "di",
      "startSec": 50.426,
      "endSec": 50.536
    },
    {
      "text": "dekat",
      "startSec": 50.536,
      "endSec": 50.811
    },
    {
      "text": "lapangan",
      "startSec": 50.811,
      "endSec": 51.251
    },
    {
      "text": "basket!",
      "startSec": 51.251,
      "endSec": 51.773
    },
    {
      "text": "Miles",
      "startSec": 51.993,
      "endSec": 52.26,
      "isKeyword": true
    },
    {
      "text": "langsung",
      "startSec": 52.26,
      "endSec": 52.688
    },
    {
      "text": "kabur",
      "startSec": 52.688,
      "endSec": 52.955
    },
    {
      "text": "ke",
      "startSec": 52.955,
      "endSec": 53.062
    },
    {
      "text": "kamar",
      "startSec": 53.062,
      "endSec": 53.329
    },
    {
      "text": "sahabatnya,",
      "startSec": 53.329,
      "endSec": 53.96
    },
    {
      "text": "Ganke",
      "startSec": 53.96,
      "endSec": 54.227,
      "isKeyword": true
    },
    {
      "text": "Lee,",
      "startSec": 54.227,
      "endSec": 54.484
    },
    {
      "text": "untuk",
      "startSec": 54.484,
      "endSec": 54.751
    },
    {
      "text": "minta",
      "startSec": 54.751,
      "endSec": 55.018
    },
    {
      "text": "dirahasiakan,",
      "startSec": 55.018,
      "endSec": 55.756
    },
    {
      "text": "tapi",
      "startSec": 55.756,
      "endSec": 55.969
    },
    {
      "text": "saking",
      "startSec": 55.969,
      "endSec": 56.29
    },
    {
      "text": "gugupnya,",
      "startSec": 56.29,
      "endSec": 56.814
    },
    {
      "text": "sengatan",
      "startSec": 56.814,
      "endSec": 57.242
    },
    {
      "text": "listrik",
      "startSec": 57.242,
      "endSec": 57.616
    },
    {
      "text": "dari",
      "startSec": 57.616,
      "endSec": 57.829
    },
    {
      "text": "tangan",
      "startSec": 57.829,
      "endSec": 58.15
    },
    {
      "text": "Miles",
      "startSec": 58.15,
      "endSec": 58.417,
      "isKeyword": true
    },
    {
      "text": "malah",
      "startSec": 58.417,
      "endSec": 58.685
    },
    {
      "text": "meledakkan",
      "startSec": 58.685,
      "endSec": 59.219,
      "isKeyword": true
    },
    {
      "text": "kapal",
      "startSec": 59.219,
      "endSec": 59.486
    },
    {
      "text": "bajak",
      "startSec": 59.486,
      "endSec": 59.754
    },
    {
      "text": "laut",
      "startSec": 59.754,
      "endSec": 59.967
    },
    {
      "text": "LEGO",
      "startSec": 59.967,
      "endSec": 60.181,
      "isKeyword": true
    },
    {
      "text": "kesayangan",
      "startSec": 60.181,
      "endSec": 60.716
    },
    {
      "text": "Ganke",
      "startSec": 60.716,
      "endSec": 60.983,
      "isKeyword": true
    },
    {
      "text": "sampai",
      "startSec": 60.983,
      "endSec": 61.304
    },
    {
      "text": "hancur",
      "startSec": 61.304,
      "endSec": 61.624
    },
    {
      "text": "berkeping-keping!",
      "startSec": 61.624,
      "endSec": 62.613
    },
    {
      "text": "Miles",
      "startSec": 62.793,
      "endSec": 63.071,
      "isKeyword": true
    },
    {
      "text": "ketakutan",
      "startSec": 63.071,
      "endSec": 63.57
    },
    {
      "text": "mengira",
      "startSec": 63.57,
      "endSec": 63.959
    },
    {
      "text": "dirinya",
      "startSec": 63.959,
      "endSec": 64.347
    },
    {
      "text": "mutan",
      "startSec": 64.347,
      "endSec": 64.625,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 64.625,
      "endSec": 64.791
    },
    {
      "text": "menolak",
      "startSec": 64.791,
      "endSec": 65.18
    },
    {
      "text": "dibawa",
      "startSec": 65.18,
      "endSec": 65.513
    },
    {
      "text": "ke",
      "startSec": 65.513,
      "endSec": 65.624
    },
    {
      "text": "rumah",
      "startSec": 65.624,
      "endSec": 65.901
    },
    {
      "text": "sakit.",
      "startSec": 65.901,
      "endSec": 66.373
    },
    {
      "text": "Namun",
      "startSec": 66.813,
      "endSec": 67.094
    },
    {
      "text": "setelah",
      "startSec": 67.094,
      "endSec": 67.487
    },
    {
      "text": "melihat",
      "startSec": 67.487,
      "endSec": 67.88
    },
    {
      "text": "Miles",
      "startSec": 67.88,
      "endSec": 68.161,
      "isKeyword": true
    },
    {
      "text": "menghilang",
      "startSec": 68.161,
      "endSec": 68.723,
      "isKeyword": true
    },
    {
      "text": "lagi",
      "startSec": 68.723,
      "endSec": 68.947
    },
    {
      "text": "di",
      "startSec": 68.947,
      "endSec": 69.06
    },
    {
      "text": "depan",
      "startSec": 69.06,
      "endSec": 69.341
    },
    {
      "text": "matanya,",
      "startSec": 69.341,
      "endSec": 69.835
    },
    {
      "text": "Ganke",
      "startSec": 69.835,
      "endSec": 70.116,
      "isKeyword": true
    },
    {
      "text": "justru",
      "startSec": 70.116,
      "endSec": 70.453
    },
    {
      "text": "sadar",
      "startSec": 70.453,
      "endSec": 70.734
    },
    {
      "text": "satu",
      "startSec": 70.734,
      "endSec": 70.958
    },
    {
      "text": "detail",
      "startSec": 70.958,
      "endSec": 71.295
    },
    {
      "text": "penting:",
      "startSec": 71.295,
      "endSec": 71.79
    },
    {
      "text": "laba-laba",
      "startSec": 71.79,
      "endSec": 72.239,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 72.239,
      "endSec": 72.464
    },
    {
      "text": "menggigit",
      "startSec": 72.464,
      "endSec": 72.969,
      "isKeyword": true
    },
    {
      "text": "Miles",
      "startSec": 72.969,
      "endSec": 73.25,
      "isKeyword": true
    },
    {
      "text": "memiliki",
      "startSec": 73.25,
      "endSec": 73.699
    },
    {
      "text": "nomor",
      "startSec": 73.699,
      "endSec": 73.98
    },
    {
      "text": "di",
      "startSec": 73.98,
      "endSec": 74.092
    },
    {
      "text": "punggungnya,",
      "startSec": 74.092,
      "endSec": 74.811
    },
    {
      "text": "artinya",
      "startSec": 74.811,
      "endSec": 75.205
    },
    {
      "text": "itu",
      "startSec": 75.205,
      "endSec": 75.373
    },
    {
      "text": "hasil",
      "startSec": 75.373,
      "endSec": 75.654
    },
    {
      "text": "eksperimen",
      "startSec": 75.654,
      "endSec": 76.216,
      "isKeyword": true
    },
    {
      "text": "sains!",
      "startSec": 76.216,
      "endSec": 76.693,
      "isKeyword": true
    },
    {
      "text": "Tepat",
      "startSec": 77.013,
      "endSec": 77.251
    },
    {
      "text": "saat",
      "startSec": 77.251,
      "endSec": 77.441
    },
    {
      "text": "itu,",
      "startSec": 77.441,
      "endSec": 77.67
    },
    {
      "text": "suara",
      "startSec": 77.67,
      "endSec": 77.907
    },
    {
      "text": "ketukan",
      "startSec": 77.907,
      "endSec": 78.241
    },
    {
      "text": "keras",
      "startSec": 78.241,
      "endSec": 78.478
    },
    {
      "text": "terdengar",
      "startSec": 78.478,
      "endSec": 78.907
    },
    {
      "text": "di",
      "startSec": 78.907,
      "endSec": 79.002
    },
    {
      "text": "pintu:",
      "startSec": 79.002,
      "endSec": 79.325
    },
    {
      "text": "ayah",
      "startSec": 79.325,
      "endSec": 79.516
    },
    {
      "text": "Miles",
      "startSec": 79.516,
      "endSec": 79.753,
      "isKeyword": true
    },
    {
      "text": "datang",
      "startSec": 79.753,
      "endSec": 80.039
    },
    {
      "text": "menjemput",
      "startSec": 80.039,
      "endSec": 80.467
    },
    {
      "text": "dengan",
      "startSec": 80.467,
      "endSec": 80.753
    },
    {
      "text": "wajah",
      "startSec": 80.753,
      "endSec": 80.991
    },
    {
      "text": "penuh",
      "startSec": 80.991,
      "endSec": 81.228
    },
    {
      "text": "amarah.",
      "startSec": 81.228,
      "endSec": 81.68,
      "isKeyword": true
    },
    {
      "text": "Lanjut",
      "startSec": 81.68,
      "endSec": 81.966
    },
    {
      "text": "Part",
      "startSec": 81.966,
      "endSec": 82.156,
      "isKeyword": true
    },
    {
      "text": "3",
      "startSec": 82.156,
      "endSec": 82.251,
      "isKeyword": true
    },
    {
      "text": "ya!",
      "startSec": 82.251,
      "endSec": 82.513
    }
  ]
} as const;
