import type { EduWordTiming } from "../components/EduClayScene";

export type ManCityChelseaConfig = {
  readonly id: string;
  readonly audioFile: string;
  readonly popSfxFile: string;
  readonly audioDurationSec: number;
  readonly totalFrames: number;
  readonly sceneFrames: {
    readonly scene1: { readonly from: number; readonly duration: number };
    readonly scene2: { readonly from: number; readonly duration: number; readonly citySwitchFrame: number };
    readonly scene3: {
      readonly from: number;
      readonly duration: number;
      readonly pillFrames: { readonly taktik: number; readonly keberanian: number; readonly mentalitas: number };
    };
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

export const MANCITY_VS_CHELSEA_DATA: ManCityChelseaConfig = {
  "id": "ManCityVsChelseaPreview",
  "audioFile": "vo-mancity-chelsea-master.mp3",
  "popSfxFile": "pop.mp3",
  "audioDurationSec": 59.559,
  "totalFrames": 1821,
  "sceneFrames": {
    "scene1": {
      "from": 0,
      "duration": 277
    },
    "scene2": {
      "from": 277,
      "duration": 585,
      "citySwitchFrame": 418
    },
    "scene3": {
      "from": 862,
      "duration": 447,
      "pillFrames": {
        "taktik": 294,
        "keberanian": 346,
        "mentalitas": 403
      }
    },
    "scene4": {
      "from": 1309,
      "duration": 512
    }
  },
  "gifs": {
    "scene1": "Gemini_Generated_Gif_gth3otgth3otgth3.gif",
    "scene2": "Gemini_Generated_Gif_n21e21n21e21n21e.gif",
    "scene3": "Gemini_Generated_Gif_5ngp955ngp955ngp.gif",
    "scene4": "Gemini_Generated_Gif_jcgtnkjcgtnkjcgt.gif"
  },
  "words": [
    {
      "text": "Dini",
      "startSec": 0.133,
      "endSec": 0.371
    },
    {
      "text": "hari",
      "startSec": 0.371,
      "endSec": 0.609
    },
    {
      "text": "nanti",
      "startSec": 0.609,
      "endSec": 0.906
    },
    {
      "text": "pukul",
      "startSec": 0.906,
      "endSec": 1.203
    },
    {
      "text": "setengah",
      "startSec": 1.203,
      "endSec": 1.678
    },
    {
      "text": "satu",
      "startSec": 1.678,
      "endSec": 1.915
    },
    {
      "text": "WIB,",
      "startSec": 1.915,
      "endSec": 2.23,
      "isKeyword": true
    },
    {
      "text": "Chelsea",
      "startSec": 2.23,
      "endSec": 2.646,
      "isKeyword": true
    },
    {
      "text": "asuhan",
      "startSec": 2.646,
      "endSec": 3.003
    },
    {
      "text": "Xabi",
      "startSec": 3.003,
      "endSec": 3.24,
      "isKeyword": true
    },
    {
      "text": "Alonso",
      "startSec": 3.24,
      "endSec": 3.597,
      "isKeyword": true
    },
    {
      "text": "bakal",
      "startSec": 3.597,
      "endSec": 3.894
    },
    {
      "text": "menjalani",
      "startSec": 3.894,
      "endSec": 4.428
    },
    {
      "text": "ujian",
      "startSec": 4.428,
      "endSec": 4.725
    },
    {
      "text": "paling",
      "startSec": 4.725,
      "endSec": 5.082
    },
    {
      "text": "berat",
      "startSec": 5.082,
      "endSec": 5.379
    },
    {
      "text": "musim",
      "startSec": 5.379,
      "endSec": 5.676
    },
    {
      "text": "ini,",
      "startSec": 5.676,
      "endSec": 5.991
    },
    {
      "text": "tantang",
      "startSec": 5.991,
      "endSec": 6.407
    },
    {
      "text": "Manchester",
      "startSec": 6.407,
      "endSec": 7.001,
      "isKeyword": true
    },
    {
      "text": "City",
      "startSec": 7.001,
      "endSec": 7.238,
      "isKeyword": true
    },
    {
      "text": "langsung",
      "startSec": 7.238,
      "endSec": 7.713
    },
    {
      "text": "di",
      "startSec": 7.713,
      "endSec": 7.844
    },
    {
      "text": "Stadion",
      "startSec": 7.844,
      "endSec": 8.26
    },
    {
      "text": "Etihad!",
      "startSec": 8.26,
      "endSec": 8.723
    },
    {
      "text": "Secara",
      "startSec": 9.234,
      "endSec": 9.544
    },
    {
      "text": "rekor",
      "startSec": 9.544,
      "endSec": 9.801
    },
    {
      "text": "pertemuan,",
      "startSec": 9.801,
      "endSec": 10.384
    },
    {
      "text": "Chelsea",
      "startSec": 10.384,
      "endSec": 10.744,
      "isKeyword": true
    },
    {
      "text": "memang",
      "startSec": 10.744,
      "endSec": 11.054
    },
    {
      "text": "kalah",
      "startSec": 11.054,
      "endSec": 11.311
    },
    {
      "text": "telak",
      "startSec": 11.311,
      "endSec": 11.569
    },
    {
      "text": "karena",
      "startSec": 11.569,
      "endSec": 11.878
    },
    {
      "text": "nggak",
      "startSec": 11.878,
      "endSec": 12.136
    },
    {
      "text": "pernah",
      "startSec": 12.136,
      "endSec": 12.445
    },
    {
      "text": "menang",
      "startSec": 12.445,
      "endSec": 12.754
    },
    {
      "text": "dalam",
      "startSec": 12.754,
      "endSec": 13.012
    },
    {
      "text": "lima",
      "startSec": 13.012,
      "endSec": 13.218
    },
    {
      "text": "duel",
      "startSec": 13.218,
      "endSec": 13.424
    },
    {
      "text": "terakhir",
      "startSec": 13.424,
      "endSec": 13.837
    },
    {
      "text": "lawan",
      "startSec": 13.837,
      "endSec": 14.094
    },
    {
      "text": "City.",
      "startSec": 14.094,
      "endSec": 14.393,
      "isKeyword": true
    },
    {
      "text": "Tapi",
      "startSec": 14.863,
      "endSec": 15.073
    },
    {
      "text": "kalau",
      "startSec": 15.073,
      "endSec": 15.335
    },
    {
      "text": "lihat",
      "startSec": 15.335,
      "endSec": 15.596
    },
    {
      "text": "tren",
      "startSec": 15.596,
      "endSec": 15.806
    },
    {
      "text": "terbaru,",
      "startSec": 15.806,
      "endSec": 16.293
    },
    {
      "text": "The",
      "startSec": 16.293,
      "endSec": 16.45
    },
    {
      "text": "Blues",
      "startSec": 16.45,
      "endSec": 16.711,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 16.711,
      "endSec": 16.921
    },
    {
      "text": "sekarang",
      "startSec": 16.921,
      "endSec": 17.34
    },
    {
      "text": "ada",
      "startSec": 17.34,
      "endSec": 17.497
    },
    {
      "text": "di",
      "startSec": 17.497,
      "endSec": 17.612
    },
    {
      "text": "posisi",
      "startSec": 17.612,
      "endSec": 17.926
    },
    {
      "text": "tujuh",
      "startSec": 17.926,
      "endSec": 18.188
    },
    {
      "text": "klasemen",
      "startSec": 18.188,
      "endSec": 18.607
    },
    {
      "text": "lagi",
      "startSec": 18.607,
      "endSec": 18.816
    },
    {
      "text": "panas-panasnya",
      "startSec": 18.816,
      "endSec": 19.497
    },
    {
      "text": "habis",
      "startSec": 19.497,
      "endSec": 19.758
    },
    {
      "text": "sikat",
      "startSec": 19.758,
      "endSec": 20.02
    },
    {
      "text": "Crystal",
      "startSec": 20.02,
      "endSec": 20.387
    },
    {
      "text": "Palace",
      "startSec": 20.387,
      "endSec": 20.701,
      "isKeyword": true
    },
    {
      "text": "2-1",
      "startSec": 20.701,
      "endSec": 21.146,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 21.146,
      "endSec": 21.303
    },
    {
      "text": "bantai",
      "startSec": 21.303,
      "endSec": 21.617
    },
    {
      "text": "Liverpool",
      "startSec": 21.617,
      "endSec": 22.088,
      "isKeyword": true
    },
    {
      "text": "3-0!",
      "startSec": 22.088,
      "endSec": 22.627
    },
    {
      "text": "Sebaliknya,",
      "startSec": 23.167,
      "endSec": 23.823
    },
    {
      "text": "Man",
      "startSec": 23.823,
      "endSec": 23.982
    },
    {
      "text": "City",
      "startSec": 23.982,
      "endSec": 24.195,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 24.195,
      "endSec": 24.313
    },
    {
      "text": "peringkat",
      "startSec": 24.313,
      "endSec": 24.792
    },
    {
      "text": "dua",
      "startSec": 24.792,
      "endSec": 24.952
    },
    {
      "text": "justru",
      "startSec": 24.952,
      "endSec": 25.271
    },
    {
      "text": "lagi",
      "startSec": 25.271,
      "endSec": 25.484
    },
    {
      "text": "goyah",
      "startSec": 25.484,
      "endSec": 25.751
    },
    {
      "text": "setelah",
      "startSec": 25.751,
      "endSec": 26.124
    },
    {
      "text": "ditahan",
      "startSec": 26.124,
      "endSec": 26.496
    },
    {
      "text": "Brentford",
      "startSec": 26.496,
      "endSec": 26.976,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 26.976,
      "endSec": 27.136
    },
    {
      "text": "kalah",
      "startSec": 27.136,
      "endSec": 27.402
    },
    {
      "text": "dari",
      "startSec": 27.402,
      "endSec": 27.615
    },
    {
      "text": "Barcelona.",
      "startSec": 27.615,
      "endSec": 28.19,
      "isKeyword": true
    },
    {
      "text": "Jelang",
      "startSec": 28.737,
      "endSec": 29.041
    },
    {
      "text": "laga",
      "startSec": 29.041,
      "endSec": 29.243
    },
    {
      "text": "krusial",
      "startSec": 29.243,
      "endSec": 29.597
    },
    {
      "text": "ini,",
      "startSec": 29.597,
      "endSec": 29.864
    },
    {
      "text": "Xabi",
      "startSec": 29.864,
      "endSec": 30.067,
      "isKeyword": true
    },
    {
      "text": "Alonso",
      "startSec": 30.067,
      "endSec": 30.37,
      "isKeyword": true
    },
    {
      "text": "negesin",
      "startSec": 30.37,
      "endSec": 30.724
    },
    {
      "text": "kalau",
      "startSec": 30.724,
      "endSec": 30.976
    },
    {
      "text": "kemenangan",
      "startSec": 30.976,
      "endSec": 31.482
    },
    {
      "text": "atas",
      "startSec": 31.482,
      "endSec": 31.684
    },
    {
      "text": "Liverpool",
      "startSec": 31.684,
      "endSec": 32.139,
      "isKeyword": true
    },
    {
      "text": "kemarin",
      "startSec": 32.139,
      "endSec": 32.493
    },
    {
      "text": "udah",
      "startSec": 32.493,
      "endSec": 32.695
    },
    {
      "text": "jadi",
      "startSec": 32.695,
      "endSec": 32.897
    },
    {
      "text": "masa",
      "startSec": 32.897,
      "endSec": 33.099
    },
    {
      "text": "lalu.",
      "startSec": 33.099,
      "endSec": 33.392
    },
    {
      "text": "Buat",
      "startSec": 34.043,
      "endSec": 34.252
    },
    {
      "text": "curi",
      "startSec": 34.252,
      "endSec": 34.461
    },
    {
      "text": "poin",
      "startSec": 34.461,
      "endSec": 34.669
    },
    {
      "text": "di",
      "startSec": 34.669,
      "endSec": 34.784
    },
    {
      "text": "Etihad,",
      "startSec": 34.784,
      "endSec": 35.217,
      "isKeyword": true
    },
    {
      "text": "Alonso",
      "startSec": 35.217,
      "endSec": 35.53,
      "isKeyword": true
    },
    {
      "text": "nuntut",
      "startSec": 35.53,
      "endSec": 35.843
    },
    {
      "text": "Cole",
      "startSec": 35.843,
      "endSec": 36.052,
      "isKeyword": true
    },
    {
      "text": "Palmer",
      "startSec": 36.052,
      "endSec": 36.365,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 36.365,
      "endSec": 36.521
    },
    {
      "text": "kawan-kawan",
      "startSec": 36.521,
      "endSec": 37.043
    },
    {
      "text": "tampil",
      "startSec": 37.043,
      "endSec": 37.356
    },
    {
      "text": "lengkap,",
      "startSec": 37.356,
      "endSec": 37.841
    },
    {
      "text": "bukan",
      "startSec": 37.841,
      "endSec": 38.102
    },
    {
      "text": "cuma",
      "startSec": 38.102,
      "endSec": 38.31
    },
    {
      "text": "soal",
      "startSec": 38.31,
      "endSec": 38.519
    },
    {
      "text": "taktik",
      "startSec": 38.519,
      "endSec": 38.832,
      "isKeyword": true
    },
    {
      "text": "pas",
      "startSec": 38.832,
      "endSec": 38.988
    },
    {
      "text": "pegang",
      "startSec": 38.988,
      "endSec": 39.301
    },
    {
      "text": "bola,",
      "startSec": 39.301,
      "endSec": 39.63
    },
    {
      "text": "tapi",
      "startSec": 39.63,
      "endSec": 39.839
    },
    {
      "text": "juga",
      "startSec": 39.839,
      "endSec": 40.047
    },
    {
      "text": "soal",
      "startSec": 40.047,
      "endSec": 40.256
    },
    {
      "text": "keberanian,",
      "startSec": 40.256,
      "endSec": 40.898,
      "isKeyword": true
    },
    {
      "text": "kedewasaan,",
      "startSec": 40.898,
      "endSec": 41.539,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 41.539,
      "endSec": 41.696
    },
    {
      "text": "ketahanan",
      "startSec": 41.696,
      "endSec": 42.165
    },
    {
      "text": "mental",
      "startSec": 42.165,
      "endSec": 42.478,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 42.478,
      "endSec": 42.593
    },
    {
      "text": "laga",
      "startSec": 42.593,
      "endSec": 42.802
    },
    {
      "text": "besar.",
      "startSec": 42.802,
      "endSec": 43.156
    },
    {
      "text": "Jujur",
      "startSec": 43.625,
      "endSec": 43.804
    },
    {
      "text": "menurut",
      "startSec": 43.804,
      "endSec": 44.054
    },
    {
      "text": "gue,",
      "startSec": 44.054,
      "endSec": 44.244
    },
    {
      "text": "laga",
      "startSec": 44.244,
      "endSec": 44.387
    },
    {
      "text": "ini",
      "startSec": 44.387,
      "endSec": 44.494
    },
    {
      "text": "bakal",
      "startSec": 44.494,
      "endSec": 44.673
    },
    {
      "text": "jadi",
      "startSec": 44.673,
      "endSec": 44.816
    },
    {
      "text": "pembuktian",
      "startSec": 44.816,
      "endSec": 45.173
    },
    {
      "text": "nyata",
      "startSec": 45.173,
      "endSec": 45.352
    },
    {
      "text": "apakah",
      "startSec": 45.352,
      "endSec": 45.566
    },
    {
      "text": "kebangkitan",
      "startSec": 45.566,
      "endSec": 45.959
    },
    {
      "text": "Chelsea",
      "startSec": 45.959,
      "endSec": 46.21,
      "isKeyword": true
    },
    {
      "text": "bareng",
      "startSec": 46.21,
      "endSec": 46.424
    },
    {
      "text": "Xabi",
      "startSec": 46.424,
      "endSec": 46.567,
      "isKeyword": true
    },
    {
      "text": "Alonso",
      "startSec": 46.567,
      "endSec": 46.781,
      "isKeyword": true
    },
    {
      "text": "udah",
      "startSec": 46.781,
      "endSec": 46.924
    },
    {
      "text": "siap",
      "startSec": 46.924,
      "endSec": 47.067
    },
    {
      "text": "bersaing",
      "startSec": 47.067,
      "endSec": 47.353
    },
    {
      "text": "di",
      "startSec": 47.353,
      "endSec": 47.432
    },
    {
      "text": "papan",
      "startSec": 47.432,
      "endSec": 47.611
    },
    {
      "text": "atas",
      "startSec": 47.611,
      "endSec": 47.754
    },
    {
      "text": "atau",
      "startSec": 47.754,
      "endSec": 47.897
    },
    {
      "text": "belum,",
      "startSec": 47.897,
      "endSec": 48.157
    },
    {
      "text": "apalagi",
      "startSec": 48.157,
      "endSec": 48.408
    },
    {
      "text": "City",
      "startSec": 48.408,
      "endSec": 48.551,
      "isKeyword": true
    },
    {
      "text": "pasti",
      "startSec": 48.551,
      "endSec": 48.729
    },
    {
      "text": "ngamuk",
      "startSec": 48.729,
      "endSec": 48.944,
      "isKeyword": true
    },
    {
      "text": "cari",
      "startSec": 48.944,
      "endSec": 49.087
    },
    {
      "text": "pelampiasan",
      "startSec": 49.087,
      "endSec": 49.48
    },
    {
      "text": "di",
      "startSec": 49.48,
      "endSec": 49.559
    },
    {
      "text": "kandang",
      "startSec": 49.559,
      "endSec": 49.809
    },
    {
      "text": "sendiri.",
      "startSec": 49.809,
      "endSec": 50.123
    },
    {
      "text": "Kalau",
      "startSec": 50.313,
      "endSec": 50.665
    },
    {
      "text": "prediksi",
      "startSec": 50.665,
      "endSec": 51.227,
      "isKeyword": true
    },
    {
      "text": "kalian",
      "startSec": 51.227,
      "endSec": 51.648
    },
    {
      "text": "gimana",
      "startSec": 51.648,
      "endSec": 52.07
    },
    {
      "text": "nih,",
      "startSec": 52.07,
      "endSec": 52.442
    },
    {
      "text": "Chelsea",
      "startSec": 52.442,
      "endSec": 52.934,
      "isKeyword": true
    },
    {
      "text": "bakal",
      "startSec": 52.934,
      "endSec": 53.285
    },
    {
      "text": "bawa",
      "startSec": 53.285,
      "endSec": 53.566
    },
    {
      "text": "pulang",
      "startSec": 53.566,
      "endSec": 53.988
    },
    {
      "text": "tiga",
      "startSec": 53.988,
      "endSec": 54.269
    },
    {
      "text": "poin",
      "startSec": 54.269,
      "endSec": 54.55
    },
    {
      "text": "atau",
      "startSec": 54.55,
      "endSec": 54.831
    },
    {
      "text": "Man",
      "startSec": 54.831,
      "endSec": 55.042
    },
    {
      "text": "City",
      "startSec": 55.042,
      "endSec": 55.323,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 55.323,
      "endSec": 55.604
    },
    {
      "text": "menang",
      "startSec": 55.604,
      "endSec": 56.025
    },
    {
      "text": "di",
      "startSec": 56.025,
      "endSec": 56.18
    },
    {
      "text": "Etihad?",
      "startSec": 56.18,
      "endSec": 56.728
    },
    {
      "text": "Tulis",
      "startSec": 56.728,
      "endSec": 57.079
    },
    {
      "text": "prediksi",
      "startSec": 57.079,
      "endSec": 57.641,
      "isKeyword": true
    },
    {
      "text": "skor",
      "startSec": 57.641,
      "endSec": 57.922
    },
    {
      "text": "kalian",
      "startSec": 57.922,
      "endSec": 58.344
    },
    {
      "text": "di",
      "startSec": 58.344,
      "endSec": 58.498
    },
    {
      "text": "kolom",
      "startSec": 58.498,
      "endSec": 58.849
    },
    {
      "text": "komentar",
      "startSec": 58.849,
      "endSec": 59.411,
      "isKeyword": true
    },
    {
      "text": "ya!",
      "startSec": 59.411,
      "endSec": 59.693
    }
  ]
} as const;
