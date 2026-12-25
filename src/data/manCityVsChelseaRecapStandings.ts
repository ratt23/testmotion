import type { EduWordTiming } from "../components/EduClayScene";

export type ManCityChelseaRecapConfig = {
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

export const MAN_CITY_CHELSEA_RECAP_DATA: ManCityChelseaRecapConfig = {
  "id": "ManCityVsChelseaRecapStandings",
  "audioFile": "vo-mci-che-recap-master.mp3",
  "popSfxFile": "pop.mp3",
  "audioDurationSec": 72.464,
  "totalFrames": 2204,
  "sceneFrames": {
    "scene1": {
      "from": 0,
      "duration": 588
    },
    "scene2": {
      "from": 588,
      "duration": 497
    },
    "scene3": {
      "from": 1085,
      "duration": 519
    },
    "scene4": {
      "from": 1604,
      "duration": 600
    }
  },
  "gifs": {
    "scene1": "Gemini_Generated_Gif_9x2cqj9x2cqj9x2c.gif",
    "scene2": "Gemini_Generated_Gif_kgjsm9kgjsm9kgjs.gif",
    "scene3": "Gemini_Generated_Gif_l08sipl08sipl08s.gif",
    "scene4": "Gemini_Generated_Gif_zhtfkpzhtfkpzhtf.gif"
  },
  "words": [
    {
      "text": "Ingat",
      "startSec": 0.133,
      "endSec": 0.43
    },
    {
      "text": "pembahasan",
      "startSec": 0.43,
      "endSec": 1.024
    },
    {
      "text": "kita",
      "startSec": 1.024,
      "endSec": 1.262
    },
    {
      "text": "soal",
      "startSec": 1.262,
      "endSec": 1.5
    },
    {
      "text": "ujian",
      "startSec": 1.5,
      "endSec": 1.797
    },
    {
      "text": "nyali",
      "startSec": 1.797,
      "endSec": 2.094
    },
    {
      "text": "Xabi",
      "startSec": 2.094,
      "endSec": 2.331,
      "isKeyword": true
    },
    {
      "text": "Alonso",
      "startSec": 2.331,
      "endSec": 2.688,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 2.688,
      "endSec": 2.807
    },
    {
      "text": "Etihad",
      "startSec": 2.807,
      "endSec": 3.163,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 3.163,
      "endSec": 3.341
    },
    {
      "text": "persaingan",
      "startSec": 3.341,
      "endSec": 3.936
    },
    {
      "text": "papan",
      "startSec": 3.936,
      "endSec": 4.233
    },
    {
      "text": "atas",
      "startSec": 4.233,
      "endSec": 4.47
    },
    {
      "text": "klasemen",
      "startSec": 4.47,
      "endSec": 4.946,
      "isKeyword": true
    },
    {
      "text": "Liga",
      "startSec": 4.946,
      "endSec": 5.183
    },
    {
      "text": "Inggris",
      "startSec": 5.183,
      "endSec": 5.599
    },
    {
      "text": "kemarin?",
      "startSec": 5.599,
      "endSec": 6.223
    },
    {
      "text": "Dini",
      "startSec": 6.223,
      "endSec": 6.491
    },
    {
      "text": "hari",
      "startSec": 6.491,
      "endSec": 6.76
    },
    {
      "text": "tadi",
      "startSec": 6.76,
      "endSec": 7.028
    },
    {
      "text": "prediksi",
      "startSec": 7.028,
      "endSec": 7.565
    },
    {
      "text": "itu",
      "startSec": 7.565,
      "endSec": 7.766
    },
    {
      "text": "kejadian,",
      "startSec": 7.766,
      "endSec": 8.424
    },
    {
      "text": "Manchester",
      "startSec": 8.424,
      "endSec": 9.095
    },
    {
      "text": "City",
      "startSec": 9.095,
      "endSec": 9.363,
      "isKeyword": true
    },
    {
      "text": "kontra",
      "startSec": 9.363,
      "endSec": 9.766
    },
    {
      "text": "Chelsea",
      "startSec": 9.766,
      "endSec": 10.235,
      "isKeyword": true
    },
    {
      "text": "berakhir",
      "startSec": 10.235,
      "endSec": 10.772
    },
    {
      "text": "gila",
      "startSec": 10.772,
      "endSec": 11.04
    },
    {
      "text": "dengan",
      "startSec": 11.04,
      "endSec": 11.443
    },
    {
      "text": "skor",
      "startSec": 11.443,
      "endSec": 11.711
    },
    {
      "text": "tiga-tiga!",
      "startSec": 11.711,
      "endSec": 12.483,
      "isKeyword": true
    },
    {
      "text": "Chelsea",
      "startSec": 12.483,
      "endSec": 12.918,
      "isKeyword": true
    },
    {
      "text": "bahkan",
      "startSec": 12.918,
      "endSec": 13.29
    },
    {
      "text": "unggul",
      "startSec": 13.29,
      "endSec": 13.663
    },
    {
      "text": "duluan",
      "startSec": 13.663,
      "endSec": 14.035
    },
    {
      "text": "di",
      "startSec": 14.035,
      "endSec": 14.16
    },
    {
      "text": "menit",
      "startSec": 14.16,
      "endSec": 14.47
    },
    {
      "text": "dua",
      "startSec": 14.47,
      "endSec": 14.656
    },
    {
      "text": "puluh",
      "startSec": 14.656,
      "endSec": 14.967
    },
    {
      "text": "lewat",
      "startSec": 14.967,
      "endSec": 15.277
    },
    {
      "text": "skema",
      "startSec": 15.277,
      "endSec": 15.588
    },
    {
      "text": "bola",
      "startSec": 15.588,
      "endSec": 15.836
    },
    {
      "text": "mati",
      "startSec": 15.836,
      "endSec": 16.085
    },
    {
      "text": "cerdik",
      "startSec": 16.085,
      "endSec": 16.457
    },
    {
      "text": "Morgan",
      "startSec": 16.457,
      "endSec": 16.83
    },
    {
      "text": "Rogers",
      "startSec": 16.83,
      "endSec": 17.202,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 17.202,
      "endSec": 17.389
    },
    {
      "text": "Pedro",
      "startSec": 17.389,
      "endSec": 17.699
    },
    {
      "text": "Neto",
      "startSec": 17.699,
      "endSec": 17.947
    },
    {
      "text": "yang",
      "startSec": 17.947,
      "endSec": 18.196
    },
    {
      "text": "disambar",
      "startSec": 18.196,
      "endSec": 18.693
    },
    {
      "text": "Levi",
      "startSec": 18.693,
      "endSec": 18.941
    },
    {
      "text": "Colwill.",
      "startSec": 18.941,
      "endSec": 19.593,
      "isKeyword": true
    },
    {
      "text": "Babak",
      "startSec": 19.593,
      "endSec": 19.881
    },
    {
      "text": "kedua",
      "startSec": 19.881,
      "endSec": 20.169
    },
    {
      "text": "langsung",
      "startSec": 20.169,
      "endSec": 20.63
    },
    {
      "text": "meledak!",
      "startSec": 20.63,
      "endSec": 21.235
    },
    {
      "text": "City",
      "startSec": 21.235,
      "endSec": 21.465,
      "isKeyword": true
    },
    {
      "text": "sempat",
      "startSec": 21.465,
      "endSec": 21.811
    },
    {
      "text": "membalikkan",
      "startSec": 21.811,
      "endSec": 22.445
    },
    {
      "text": "skor",
      "startSec": 22.445,
      "endSec": 22.675
    },
    {
      "text": "jadi",
      "startSec": 22.675,
      "endSec": 22.906
    },
    {
      "text": "dua-satu",
      "startSec": 22.906,
      "endSec": 23.309
    },
    {
      "text": "lewat",
      "startSec": 23.309,
      "endSec": 23.597
    },
    {
      "text": "Erling",
      "startSec": 23.597,
      "endSec": 23.943
    },
    {
      "text": "Haaland",
      "startSec": 23.943,
      "endSec": 24.346,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 24.346,
      "endSec": 24.461
    },
    {
      "text": "menit",
      "startSec": 24.461,
      "endSec": 24.749
    },
    {
      "text": "lima",
      "startSec": 24.749,
      "endSec": 24.98
    },
    {
      "text": "puluh",
      "startSec": 24.98,
      "endSec": 25.268
    },
    {
      "text": "dua,",
      "startSec": 25.268,
      "endSec": 25.544
    },
    {
      "text": "gol",
      "startSec": 25.544,
      "endSec": 25.717
    },
    {
      "text": "ke-69-nya",
      "startSec": 25.717,
      "endSec": 26.12,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 26.12,
      "endSec": 26.236
    },
    {
      "text": "Etihad,",
      "startSec": 26.236,
      "endSec": 26.685,
      "isKeyword": true
    },
    {
      "text": "disusul",
      "startSec": 26.685,
      "endSec": 27.088
    },
    {
      "text": "aksi",
      "startSec": 27.088,
      "endSec": 27.319
    },
    {
      "text": "individu",
      "startSec": 27.319,
      "endSec": 27.779
    },
    {
      "text": "Elliot",
      "startSec": 27.779,
      "endSec": 28.125
    },
    {
      "text": "Anderson",
      "startSec": 28.125,
      "endSec": 28.586
    },
    {
      "text": "yang",
      "startSec": 28.586,
      "endSec": 28.816
    },
    {
      "text": "dituntaskan",
      "startSec": 28.816,
      "endSec": 29.45
    },
    {
      "text": "Iliman",
      "startSec": 29.45,
      "endSec": 29.796
    },
    {
      "text": "Ndiaye",
      "startSec": 29.796,
      "endSec": 30.142,
      "isKeyword": true
    },
    {
      "text": "sepuluh",
      "startSec": 30.142,
      "endSec": 30.545
    },
    {
      "text": "menit",
      "startSec": 30.545,
      "endSec": 30.833
    },
    {
      "text": "berselang.",
      "startSec": 30.833,
      "endSec": 31.553
    },
    {
      "text": "Untungnya,",
      "startSec": 31.553,
      "endSec": 32.117
    },
    {
      "text": "Emi",
      "startSec": 32.117,
      "endSec": 32.273
    },
    {
      "text": "Martinez",
      "startSec": 32.273,
      "endSec": 32.691,
      "isKeyword": true
    },
    {
      "text": "bikin",
      "startSec": 32.691,
      "endSec": 32.952
    },
    {
      "text": "dua",
      "startSec": 32.952,
      "endSec": 33.109
    },
    {
      "text": "penyelamatan",
      "startSec": 33.109,
      "endSec": 33.735
    },
    {
      "text": "kelas",
      "startSec": 33.735,
      "endSec": 33.996
    },
    {
      "text": "dunia",
      "startSec": 33.996,
      "endSec": 34.257
    },
    {
      "text": "yang",
      "startSec": 34.257,
      "endSec": 34.466
    },
    {
      "text": "ngejaga",
      "startSec": 34.466,
      "endSec": 34.832
    },
    {
      "text": "napas",
      "startSec": 34.832,
      "endSec": 35.093
    },
    {
      "text": "Chelsea",
      "startSec": 35.093,
      "endSec": 35.458,
      "isKeyword": true
    },
    {
      "text": "tetap",
      "startSec": 35.458,
      "endSec": 35.719
    },
    {
      "text": "hidup!",
      "startSec": 35.719,
      "endSec": 36.163
    },
    {
      "text": "Benar",
      "startSec": 36.163,
      "endSec": 36.43
    },
    {
      "text": "aja,",
      "startSec": 36.43,
      "endSec": 36.686
    },
    {
      "text": "taktik",
      "startSec": 36.686,
      "endSec": 37.006
    },
    {
      "text": "transisi",
      "startSec": 37.006,
      "endSec": 37.433
    },
    {
      "text": "cepat",
      "startSec": 37.433,
      "endSec": 37.7
    },
    {
      "text": "Xabi",
      "startSec": 37.7,
      "endSec": 37.914,
      "isKeyword": true
    },
    {
      "text": "Alonso",
      "startSec": 37.914,
      "endSec": 38.234,
      "isKeyword": true
    },
    {
      "text": "langsung",
      "startSec": 38.234,
      "endSec": 38.661
    },
    {
      "text": "menghukum",
      "startSec": 38.661,
      "endSec": 39.142
    },
    {
      "text": "City!",
      "startSec": 39.142,
      "endSec": 39.542,
      "isKeyword": true
    },
    {
      "text": "Sundulan",
      "startSec": 39.542,
      "endSec": 39.969
    },
    {
      "text": "Morgan",
      "startSec": 39.969,
      "endSec": 40.289
    },
    {
      "text": "Rogers",
      "startSec": 40.289,
      "endSec": 40.61,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 40.61,
      "endSec": 40.77
    },
    {
      "text": "gol",
      "startSec": 40.77,
      "endSec": 40.93
    },
    {
      "text": "Cole",
      "startSec": 40.93,
      "endSec": 41.144
    },
    {
      "text": "Palmer",
      "startSec": 41.144,
      "endSec": 41.464,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 41.464,
      "endSec": 41.677
    },
    {
      "text": "disahkan",
      "startSec": 41.677,
      "endSec": 42.104
    },
    {
      "text": "VAR",
      "startSec": 42.104,
      "endSec": 42.265,
      "isKeyword": true
    },
    {
      "text": "bikin",
      "startSec": 42.265,
      "endSec": 42.531
    },
    {
      "text": "Chelsea",
      "startSec": 42.531,
      "endSec": 42.905,
      "isKeyword": true
    },
    {
      "text": "berbalik",
      "startSec": 42.905,
      "endSec": 43.332
    },
    {
      "text": "unggul",
      "startSec": 43.332,
      "endSec": 43.652
    },
    {
      "text": "tiga-dua!",
      "startSec": 43.652,
      "endSec": 44.213,
      "isKeyword": true
    },
    {
      "text": "Sayangnya,",
      "startSec": 44.213,
      "endSec": 44.753
    },
    {
      "text": "keunggulan",
      "startSec": 44.753,
      "endSec": 45.252
    },
    {
      "text": "itu",
      "startSec": 45.252,
      "endSec": 45.402
    },
    {
      "text": "cuma",
      "startSec": 45.402,
      "endSec": 45.602
    },
    {
      "text": "bertahan",
      "startSec": 45.602,
      "endSec": 46.002
    },
    {
      "text": "empat",
      "startSec": 46.002,
      "endSec": 46.252
    },
    {
      "text": "menit",
      "startSec": 46.252,
      "endSec": 46.502
    },
    {
      "text": "karena",
      "startSec": 46.502,
      "endSec": 46.802
    },
    {
      "text": "benturan",
      "startSec": 46.802,
      "endSec": 47.201
    },
    {
      "text": "Emi",
      "startSec": 47.201,
      "endSec": 47.351
    },
    {
      "text": "Martinez",
      "startSec": 47.351,
      "endSec": 47.751,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 47.751,
      "endSec": 47.901
    },
    {
      "text": "Levi",
      "startSec": 47.901,
      "endSec": 48.101
    },
    {
      "text": "Colwill",
      "startSec": 48.101,
      "endSec": 48.451,
      "isKeyword": true
    },
    {
      "text": "usai",
      "startSec": 48.451,
      "endSec": 48.651
    },
    {
      "text": "dorongan",
      "startSec": 48.651,
      "endSec": 49.05
    },
    {
      "text": "Marc",
      "startSec": 49.05,
      "endSec": 49.25
    },
    {
      "text": "Guehi",
      "startSec": 49.25,
      "endSec": 49.5,
      "isKeyword": true
    },
    {
      "text": "berujung",
      "startSec": 49.5,
      "endSec": 49.9
    },
    {
      "text": "gol",
      "startSec": 49.9,
      "endSec": 50.05
    },
    {
      "text": "bunuh",
      "startSec": 50.05,
      "endSec": 50.3
    },
    {
      "text": "diri",
      "startSec": 50.3,
      "endSec": 50.5
    },
    {
      "text": "yang",
      "startSec": 50.5,
      "endSec": 50.699
    },
    {
      "text": "juga",
      "startSec": 50.699,
      "endSec": 50.899
    },
    {
      "text": "disahkan",
      "startSec": 50.899,
      "endSec": 51.299
    },
    {
      "text": "VAR,",
      "startSec": 51.299,
      "endSec": 51.539,
      "isKeyword": true
    },
    {
      "text": "skor",
      "startSec": 51.539,
      "endSec": 51.739
    },
    {
      "text": "imbang",
      "startSec": 51.739,
      "endSec": 52.039
    },
    {
      "text": "tiga-tiga",
      "startSec": 52.039,
      "endSec": 52.439,
      "isKeyword": true
    },
    {
      "text": "sampai",
      "startSec": 52.439,
      "endSec": 52.738
    },
    {
      "text": "peluit",
      "startSec": 52.738,
      "endSec": 53.038
    },
    {
      "text": "akhir!",
      "startSec": 53.038,
      "endSec": 53.463
    },
    {
      "text": "Hasil",
      "startSec": 53.463,
      "endSec": 53.746
    },
    {
      "text": "ini",
      "startSec": 53.746,
      "endSec": 53.916
    },
    {
      "text": "bikin",
      "startSec": 53.916,
      "endSec": 54.2
    },
    {
      "text": "Man",
      "startSec": 54.2,
      "endSec": 54.37
    },
    {
      "text": "City",
      "startSec": 54.37,
      "endSec": 54.596,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 54.596,
      "endSec": 54.71
    },
    {
      "text": "posisi",
      "startSec": 54.71,
      "endSec": 55.05
    },
    {
      "text": "dua",
      "startSec": 55.05,
      "endSec": 55.22
    },
    {
      "text": "klasemen",
      "startSec": 55.22,
      "endSec": 55.673,
      "isKeyword": true
    },
    {
      "text": "gagal",
      "startSec": 55.673,
      "endSec": 55.956
    },
    {
      "text": "menang",
      "startSec": 55.956,
      "endSec": 56.296
    },
    {
      "text": "di",
      "startSec": 56.296,
      "endSec": 56.41
    },
    {
      "text": "lima",
      "startSec": 56.41,
      "endSec": 56.636
    },
    {
      "text": "dari",
      "startSec": 56.636,
      "endSec": 56.863
    },
    {
      "text": "enam",
      "startSec": 56.863,
      "endSec": 57.09
    },
    {
      "text": "laga",
      "startSec": 57.09,
      "endSec": 57.316
    },
    {
      "text": "terakhirnya,",
      "startSec": 57.316,
      "endSec": 58.041
    },
    {
      "text": "makin",
      "startSec": 58.041,
      "endSec": 58.325
    },
    {
      "text": "berat",
      "startSec": 58.325,
      "endSec": 58.608
    },
    {
      "text": "ngejar",
      "startSec": 58.608,
      "endSec": 58.948
    },
    {
      "text": "Arsenal",
      "startSec": 58.948,
      "endSec": 59.345,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 59.345,
      "endSec": 59.571
    },
    {
      "text": "baru",
      "startSec": 59.571,
      "endSec": 59.798
    },
    {
      "text": "aja",
      "startSec": 59.798,
      "endSec": 59.968
    },
    {
      "text": "sikat",
      "startSec": 59.968,
      "endSec": 60.251
    },
    {
      "text": "MU",
      "startSec": 60.251,
      "endSec": 60.365,
      "isKeyword": true
    },
    {
      "text": "dua-nol!",
      "startSec": 60.365,
      "endSec": 60.903,
      "isKeyword": true
    },
    {
      "text": "Sementara",
      "startSec": 60.903,
      "endSec": 61.34
    },
    {
      "text": "Chelsea",
      "startSec": 61.34,
      "endSec": 61.68,
      "isKeyword": true
    },
    {
      "text": "naik",
      "startSec": 61.68,
      "endSec": 61.874
    },
    {
      "text": "ke",
      "startSec": 61.874,
      "endSec": 61.971
    },
    {
      "text": "dua",
      "startSec": 61.971,
      "endSec": 62.117
    },
    {
      "text": "puluh",
      "startSec": 62.117,
      "endSec": 62.359
    },
    {
      "text": "tiga",
      "startSec": 62.359,
      "endSec": 62.553
    },
    {
      "text": "poin",
      "startSec": 62.553,
      "endSec": 62.748
    },
    {
      "text": "dan",
      "startSec": 62.748,
      "endSec": 62.893
    },
    {
      "text": "ngebuktiin",
      "startSec": 62.893,
      "endSec": 63.379
    },
    {
      "text": "taktik",
      "startSec": 63.379,
      "endSec": 63.67
    },
    {
      "text": "Xabi",
      "startSec": 63.67,
      "endSec": 63.864,
      "isKeyword": true
    },
    {
      "text": "Alonso",
      "startSec": 63.864,
      "endSec": 64.155,
      "isKeyword": true
    },
    {
      "text": "emang",
      "startSec": 64.155,
      "endSec": 64.398
    },
    {
      "text": "bukan",
      "startSec": 64.398,
      "endSec": 64.641
    },
    {
      "text": "kaleng-kaleng.",
      "startSec": 64.641,
      "endSec": 65.393
    },
    {
      "text": "Jujur",
      "startSec": 65.393,
      "endSec": 65.615
    },
    {
      "text": "menurut",
      "startSec": 65.615,
      "endSec": 65.926
    },
    {
      "text": "gue,",
      "startSec": 65.926,
      "endSec": 66.139
    },
    {
      "text": "gol",
      "startSec": 66.139,
      "endSec": 66.272
    },
    {
      "text": "terakhir",
      "startSec": 66.272,
      "endSec": 66.628
    },
    {
      "text": "City",
      "startSec": 66.628,
      "endSec": 66.805,
      "isKeyword": true
    },
    {
      "text": "tadi",
      "startSec": 66.805,
      "endSec": 66.983
    },
    {
      "text": "kontroversial",
      "startSec": 66.983,
      "endSec": 67.56,
      "isKeyword": true
    },
    {
      "text": "banget",
      "startSec": 67.56,
      "endSec": 67.827
    },
    {
      "text": "karena",
      "startSec": 67.827,
      "endSec": 68.093
    },
    {
      "text": "Martinez",
      "startSec": 68.093,
      "endSec": 68.449,
      "isKeyword": true
    },
    {
      "text": "kelihatan",
      "startSec": 68.449,
      "endSec": 68.848
    },
    {
      "text": "terganggu,",
      "startSec": 68.848,
      "endSec": 69.328
    },
    {
      "text": "kalau",
      "startSec": 69.328,
      "endSec": 69.55
    },
    {
      "text": "menurut",
      "startSec": 69.55,
      "endSec": 69.861
    },
    {
      "text": "kalian",
      "startSec": 69.861,
      "endSec": 70.128
    },
    {
      "text": "sah",
      "startSec": 70.128,
      "endSec": 70.261,
      "isKeyword": true
    },
    {
      "text": "atau",
      "startSec": 70.261,
      "endSec": 70.438
    },
    {
      "text": "pelanggaran",
      "startSec": 70.438,
      "endSec": 70.927,
      "isKeyword": true
    },
    {
      "text": "nih?",
      "startSec": 70.927,
      "endSec": 71.216
    },
    {
      "text": "Komen",
      "startSec": 71.216,
      "endSec": 71.438
    },
    {
      "text": "di",
      "startSec": 71.438,
      "endSec": 71.527
    },
    {
      "text": "bawah",
      "startSec": 71.527,
      "endSec": 71.749
    },
    {
      "text": "ya!",
      "startSec": 71.749,
      "endSec": 71.993
    }
  ]
} as const;
