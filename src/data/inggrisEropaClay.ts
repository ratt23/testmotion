import type { ClaySticker } from "../components/EplClayGifVideo";
import type { EduWordTiming } from "../components/EduClayScene";

export type ContinuousGifScene = {
  readonly id: string;
  readonly sceneNumber: number;
  readonly headerBadge: string;
  readonly headerSubLabel: string;
  readonly headerTitle: string;
  readonly accentColor: string;
  readonly gifFile: string;
  readonly startSec: number;
  readonly endSec: number;
};

export type ContinuousClayConfig = {
  readonly id: string;
  readonly audioFile: string;
  readonly audioDurationSec: number;
  readonly totalFrames: number;
  readonly scenes: readonly ContinuousGifScene[];
  readonly stickers: readonly ClaySticker[];
  readonly words: readonly EduWordTiming[];
};

export const INGG_EROPA_CLAY: ContinuousClayConfig = {
  "id": "InggrisEropa7SceneClay",
  "audioFile": "vo-inggris-eropa-master.mp3",
  "audioDurationSec": 115.435,
  "totalFrames": 3487,
  "scenes": [
    {
      "id": "s1-hook",
      "sceneNumber": 1,
      "headerBadge": "1 / 7 • MALAM KELAM INGGRIS",
      "headerSubLabel": "9 WAKIL EPL DI EROPA",
      "headerTitle": "0 MENANG: 5 KALAH, 4 IMBANG!",
      "accentColor": "#EF4444",
      "gifFile": "Gemini_Generated_Gif_n6jvwcn6jvwcn6jv.gif",
      "startSec": 0,
      "endSec": 13.273
    },
    {
      "id": "s2-ucl-ars-liv",
      "sceneNumber": 2,
      "headerBadge": "2 / 7 • LIGA CHAMPIONS",
      "headerSubLabel": "ARSENAL & LIVERPOOL TUMBANG",
      "headerTitle": "RAKSASA INGGRIS RONTOK DI KANDANG",
      "accentColor": "#EF4444",
      "gifFile": "Gemini_Generated_Gif_6wwu9k6wwu9k6wwu.gif",
      "startSec": 13.273,
      "endSec": 35.853
    },
    {
      "id": "s3-ucl-mci-avl",
      "sceneNumber": 3,
      "headerBadge": "3 / 7 • LIGA CHAMPIONS",
      "headerSubLabel": "MAN CITY & ASTON VILLA",
      "headerTitle": "CITY TAKLUK • VILLA BUANG UNGGUL",
      "accentColor": "#38BDF8",
      "gifFile": "Gemini_Generated_Gif_gr9bw4gr9bw4gr9b.gif",
      "startSec": 35.853,
      "endSec": 45.123
    },
    {
      "id": "s4-ucl-mun",
      "sceneNumber": 4,
      "headerBadge": "4 / 7 • LIGA CHAMPIONS",
      "headerSubLabel": "OLD TRAFFORD • 28 TEMBAKAN",
      "headerTitle": "MAN UNITED TERCECER POSISI 20",
      "accentColor": "#F97316",
      "gifFile": "Gemini_Generated_Gif_ct6jjdct6jjdct6j.gif",
      "startSec": 45.123,
      "endSec": 52.843
    },
    {
      "id": "s5-uel",
      "sceneNumber": 5,
      "headerBadge": "5 / 7 • LIGA EUROPA",
      "headerSubLabel": "BOURNEMOUTH & SUNDERLAND",
      "headerTitle": "REKOR PUTUS & BABAK BELUR MILAN",
      "accentColor": "#F59E0B",
      "gifFile": "Gemini_Generated_Gif_mwz377mwz377mwz3.gif",
      "startSec": 52.843,
      "endSec": 70.611
    },
    {
      "id": "s6-uecl",
      "sceneNumber": 6,
      "headerBadge": "6 / 7 • CONFERENCE LEAGUE",
      "headerSubLabel": "CRYSTAL PALACE & BRIGHTON",
      "headerTitle": "PALACE SELAMAT • BRIGHTON COLLAPSE",
      "accentColor": "#10B981",
      "gifFile": "Gemini_Generated_Gif_ot6ks9ot6ks9ot6k.gif",
      "startSec": 70.611,
      "endSec": 82.42
    },
    {
      "id": "s7-opini",
      "sceneNumber": 7,
      "headerBadge": "7 / 7 • OPINI & PREDIKSI EPL",
      "headerSubLabel": "JADWAL PADAT DESEMBER",
      "headerTitle": "SIAPA PALING RAWAN TERPELESET?",
      "accentColor": "#A855F7",
      "gifFile": "Gemini_Generated_Gif_lbvbzslbvbzslbvb.gif",
      "startSec": 82.42,
      "endSec": 116.218
    }
  ],
  "stickers": [
    {
      "id": "st-hook",
      "emoji": "📉",
      "title": "0 MENANG • 5 KALAH • 4 IMBANG",
      "subtitle": "9 WAKIL INGGRIS TERBANTAI DI EROPA",
      "bg": "#EF4444",
      "textColor": "#FFFFFF",
      "startSec": 4.53,
      "endSec": 13.02,
      "position": "top-right",
      "rotateDeg": 3
    },
    {
      "id": "st-ars",
      "emoji": "😱",
      "title": "ARSENAL BOBOL 4 GOL!",
      "subtitle": "REKOR TERBURUK KANDANG UCL • POSISI 9",
      "bg": "#DC2626",
      "textColor": "#FFFFFF",
      "startSec": 17.77,
      "endSec": 29.06,
      "position": "left",
      "rotateDeg": -3
    },
    {
      "id": "st-liv",
      "emoji": "🔄",
      "title": "LIVERPOOL KENA COMEBACK!",
      "subtitle": "KALAH VS PORTO DI ANFIELD • POSISI 7",
      "bg": "#1E293B",
      "textColor": "#FACC15",
      "startSec": 29.31,
      "endSec": 35.6,
      "position": "top-right",
      "rotateDeg": 3
    },
    {
      "id": "st-mci-avl",
      "emoji": "⚡",
      "title": "CITY #11 • VILLA #10",
      "subtitle": "TAKLUK BARCA • DITAHAN PSG",
      "bg": "#38BDF8",
      "textColor": "#0A0E17",
      "startSec": 36.25,
      "endSec": 44.87,
      "position": "top-right",
      "rotateDeg": -2
    },
    {
      "id": "st-mun",
      "emoji": "🎯",
      "title": "MU DIGEMPUR 28 TEMBAKAN!",
      "subtitle": "IMBANG 1-1 LEIPZIG • PERINGKAT 20",
      "bg": "#F97316",
      "textColor": "#FFFFFF",
      "startSec": 45.47,
      "endSec": 52.59,
      "position": "left",
      "rotateDeg": 3
    },
    {
      "id": "st-uel",
      "emoji": "🦷",
      "title": "ADLI PATAH GIGI • MILAN 3-0!",
      "subtitle": "BOURNEMOUTH KALAH • SUNDERLAND 38'",
      "bg": "#FACC15",
      "textColor": "#0A0E17",
      "startSec": 53.84,
      "endSec": 70.36,
      "position": "top-right",
      "rotateDeg": -3
    },
    {
      "id": "st-uecl",
      "emoji": "⏱️",
      "title": "BRIGHTON COLLAPSE 3 MENIT!",
      "subtitle": "PALACE SELAMAT (NKETIAH) • MONACO BALAS",
      "bg": "#10B981",
      "textColor": "#052E16",
      "startSec": 71.21,
      "endSec": 82.17,
      "position": "left",
      "rotateDeg": 3
    },
    {
      "id": "st-opini",
      "emoji": "🔋",
      "title": "FISIK & MENTAL KEDODORAN!",
      "subtitle": "EFEK JADWAL GILA DESEMBER EPL",
      "bg": "#7C3AED",
      "textColor": "#FFFFFF",
      "startSec": 83.62,
      "endSec": 110.25,
      "position": "top-right",
      "rotateDeg": -2
    },
    {
      "id": "st-cta",
      "emoji": "💬",
      "title": "SIAPA RAWAN TERPELESET?",
      "subtitle": "DROP PREDIKSI DI KOMENTAR YA!",
      "bg": "#22C55E",
      "textColor": "#052E16",
      "startSec": 110.6,
      "endSec": 116.07,
      "position": "bottom-center",
      "rotateDeg": 2
    }
  ],
  "words": [
    {
      "text": "Malam",
      "startSec": 0.133,
      "endSec": 0.439
    },
    {
      "text": "kelam",
      "startSec": 0.439,
      "endSec": 0.745,
      "isKeyword": true
    },
    {
      "text": "buat",
      "startSec": 0.745,
      "endSec": 0.989
    },
    {
      "text": "sepak",
      "startSec": 0.989,
      "endSec": 1.295
    },
    {
      "text": "bola",
      "startSec": 1.295,
      "endSec": 1.539
    },
    {
      "text": "Inggris",
      "startSec": 1.539,
      "endSec": 1.967,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 1.967,
      "endSec": 2.102
    },
    {
      "text": "kompetisi",
      "startSec": 2.102,
      "endSec": 2.652
    },
    {
      "text": "Eropa",
      "startSec": 2.652,
      "endSec": 2.957,
      "isKeyword": true
    },
    {
      "text": "tengah",
      "startSec": 2.957,
      "endSec": 3.324
    },
    {
      "text": "pekan",
      "startSec": 3.324,
      "endSec": 3.63
    },
    {
      "text": "ini!",
      "startSec": 3.63,
      "endSec": 3.923
    },
    {
      "text": "Dari",
      "startSec": 4.303,
      "endSec": 4.529
    },
    {
      "text": "sembilan",
      "startSec": 4.529,
      "endSec": 4.98,
      "isKeyword": true
    },
    {
      "text": "wakil",
      "startSec": 4.98,
      "endSec": 5.262
    },
    {
      "text": "Premier",
      "startSec": 5.262,
      "endSec": 5.657
    },
    {
      "text": "League",
      "startSec": 5.657,
      "endSec": 5.995
    },
    {
      "text": "yang",
      "startSec": 5.995,
      "endSec": 6.22
    },
    {
      "text": "turun",
      "startSec": 6.22,
      "endSec": 6.502
    },
    {
      "text": "di",
      "startSec": 6.502,
      "endSec": 6.626
    },
    {
      "text": "Liga",
      "startSec": 6.626,
      "endSec": 6.852
    },
    {
      "text": "Champions,",
      "startSec": 6.852,
      "endSec": 7.489
    },
    {
      "text": "Liga",
      "startSec": 7.489,
      "endSec": 7.715
    },
    {
      "text": "Europa,",
      "startSec": 7.715,
      "endSec": 8.183
    },
    {
      "text": "dan",
      "startSec": 8.183,
      "endSec": 8.352
    },
    {
      "text": "Conference",
      "startSec": 8.352,
      "endSec": 8.916
    },
    {
      "text": "League,",
      "startSec": 8.916,
      "endSec": 9.384
    },
    {
      "text": "nggak",
      "startSec": 9.384,
      "endSec": 9.666
    },
    {
      "text": "ada",
      "startSec": 9.666,
      "endSec": 9.835
    },
    {
      "text": "satu",
      "startSec": 9.835,
      "endSec": 10.06
    },
    {
      "text": "pun",
      "startSec": 10.06,
      "endSec": 10.229
    },
    {
      "text": "yang",
      "startSec": 10.229,
      "endSec": 10.455
    },
    {
      "text": "menang,",
      "startSec": 10.455,
      "endSec": 10.923
    },
    {
      "text": "total",
      "startSec": 10.923,
      "endSec": 11.205
    },
    {
      "text": "lima",
      "startSec": 11.205,
      "endSec": 11.431,
      "isKeyword": true
    },
    {
      "text": "kalah",
      "startSec": 11.431,
      "endSec": 11.712
    },
    {
      "text": "dan",
      "startSec": 11.712,
      "endSec": 11.882
    },
    {
      "text": "empat",
      "startSec": 11.882,
      "endSec": 12.164,
      "isKeyword": true
    },
    {
      "text": "imbang!",
      "startSec": 12.164,
      "endSec": 12.603
    },
    {
      "text": "Kita",
      "startSec": 13.273,
      "endSec": 13.506
    },
    {
      "text": "mulai",
      "startSec": 13.506,
      "endSec": 13.797
    },
    {
      "text": "dari",
      "startSec": 13.797,
      "endSec": 14.029
    },
    {
      "text": "Liga",
      "startSec": 14.029,
      "endSec": 14.262
    },
    {
      "text": "Champions,",
      "startSec": 14.262,
      "endSec": 14.919
    },
    {
      "text": "di",
      "startSec": 14.919,
      "endSec": 15.047
    },
    {
      "text": "mana",
      "startSec": 15.047,
      "endSec": 15.28
    },
    {
      "text": "lima",
      "startSec": 15.28,
      "endSec": 15.512,
      "isKeyword": true
    },
    {
      "text": "wakil",
      "startSec": 15.512,
      "endSec": 15.803
    },
    {
      "text": "Inggris",
      "startSec": 15.803,
      "endSec": 16.21,
      "isKeyword": true
    },
    {
      "text": "kompak",
      "startSec": 16.21,
      "endSec": 16.559
    },
    {
      "text": "gagal",
      "startSec": 16.559,
      "endSec": 16.85
    },
    {
      "text": "menang.",
      "startSec": 16.85,
      "endSec": 17.303
    },
    {
      "text": "Arsenal",
      "startSec": 17.773,
      "endSec": 18.161,
      "isKeyword": true
    },
    {
      "text": "jadi",
      "startSec": 18.161,
      "endSec": 18.382
    },
    {
      "text": "sorotan",
      "startSec": 18.382,
      "endSec": 18.77
    },
    {
      "text": "terbesar",
      "startSec": 18.77,
      "endSec": 19.213
    },
    {
      "text": "setelah",
      "startSec": 19.213,
      "endSec": 19.601
    },
    {
      "text": "kebobolan",
      "startSec": 19.601,
      "endSec": 20.099
    },
    {
      "text": "empat",
      "startSec": 20.099,
      "endSec": 20.376,
      "isKeyword": true
    },
    {
      "text": "gol",
      "startSec": 20.376,
      "endSec": 20.542
    },
    {
      "text": "dari",
      "startSec": 20.542,
      "endSec": 20.764
    },
    {
      "text": "Real",
      "startSec": 20.764,
      "endSec": 20.985
    },
    {
      "text": "Madrid",
      "startSec": 20.985,
      "endSec": 21.317,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 21.317,
      "endSec": 21.439
    },
    {
      "text": "babak",
      "startSec": 21.439,
      "endSec": 21.716
    },
    {
      "text": "pertama",
      "startSec": 21.716,
      "endSec": 22.104
    },
    {
      "text": "di",
      "startSec": 22.104,
      "endSec": 22.226
    },
    {
      "text": "kandang",
      "startSec": 22.226,
      "endSec": 22.613
    },
    {
      "text": "sendiri,",
      "startSec": 22.613,
      "endSec": 23.128
    },
    {
      "text": "rekor",
      "startSec": 23.128,
      "endSec": 23.405
    },
    {
      "text": "terburuk",
      "startSec": 23.405,
      "endSec": 23.848
    },
    {
      "text": "klub",
      "startSec": 23.848,
      "endSec": 24.069
    },
    {
      "text": "Inggris",
      "startSec": 24.069,
      "endSec": 24.457,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 24.457,
      "endSec": 24.579
    },
    {
      "text": "kandang",
      "startSec": 24.579,
      "endSec": 24.967
    },
    {
      "text": "dalam",
      "startSec": 24.967,
      "endSec": 25.243
    },
    {
      "text": "sejarah",
      "startSec": 25.243,
      "endSec": 25.631
    },
    {
      "text": "Liga",
      "startSec": 25.631,
      "endSec": 25.853
    },
    {
      "text": "Champions,",
      "startSec": 25.853,
      "endSec": 26.478
    },
    {
      "text": "yang",
      "startSec": 26.478,
      "endSec": 26.7
    },
    {
      "text": "bikin",
      "startSec": 26.7,
      "endSec": 26.977
    },
    {
      "text": "mereka",
      "startSec": 26.977,
      "endSec": 27.309
    },
    {
      "text": "melorot",
      "startSec": 27.309,
      "endSec": 27.697
    },
    {
      "text": "ke",
      "startSec": 27.697,
      "endSec": 27.818
    },
    {
      "text": "posisi",
      "startSec": 27.818,
      "endSec": 28.151
    },
    {
      "text": "sembilan.",
      "startSec": 28.151,
      "endSec": 28.693,
      "isKeyword": true
    },
    {
      "text": "Liverpool",
      "startSec": 29.313,
      "endSec": 29.819,
      "isKeyword": true
    },
    {
      "text": "juga",
      "startSec": 29.819,
      "endSec": 30.043
    },
    {
      "text": "kena",
      "startSec": 30.043,
      "endSec": 30.268
    },
    {
      "text": "comeback",
      "startSec": 30.268,
      "endSec": 30.717,
      "isKeyword": true
    },
    {
      "text": "Porto",
      "startSec": 30.717,
      "endSec": 30.997,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 30.997,
      "endSec": 31.121
    },
    {
      "text": "Anfield",
      "startSec": 31.121,
      "endSec": 31.514
    },
    {
      "text": "meski",
      "startSec": 31.514,
      "endSec": 31.795
    },
    {
      "text": "sempat",
      "startSec": 31.795,
      "endSec": 32.131
    },
    {
      "text": "dominan",
      "startSec": 32.131,
      "endSec": 32.524
    },
    {
      "text": "di",
      "startSec": 32.524,
      "endSec": 32.648
    },
    {
      "text": "babak",
      "startSec": 32.648,
      "endSec": 32.929
    },
    {
      "text": "pertama,",
      "startSec": 32.929,
      "endSec": 33.451
    },
    {
      "text": "walau",
      "startSec": 33.451,
      "endSec": 33.731
    },
    {
      "text": "masih",
      "startSec": 33.731,
      "endSec": 34.012
    },
    {
      "text": "tertahan",
      "startSec": 34.012,
      "endSec": 34.461
    },
    {
      "text": "di",
      "startSec": 34.461,
      "endSec": 34.585
    },
    {
      "text": "posisi",
      "startSec": 34.585,
      "endSec": 34.922
    },
    {
      "text": "tujuh.",
      "startSec": 34.922,
      "endSec": 35.303
    },
    {
      "text": "Manchester",
      "startSec": 35.853,
      "endSec": 36.444
    },
    {
      "text": "City",
      "startSec": 36.444,
      "endSec": 36.68,
      "isKeyword": true
    },
    {
      "text": "pun",
      "startSec": 36.68,
      "endSec": 36.857
    },
    {
      "text": "takluk",
      "startSec": 36.857,
      "endSec": 37.211
    },
    {
      "text": "di",
      "startSec": 37.211,
      "endSec": 37.341
    },
    {
      "text": "markas",
      "startSec": 37.341,
      "endSec": 37.696
    },
    {
      "text": "Barcelona",
      "startSec": 37.696,
      "endSec": 38.227,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 38.227,
      "endSec": 38.404
    },
    {
      "text": "turun",
      "startSec": 38.404,
      "endSec": 38.699
    },
    {
      "text": "ke",
      "startSec": 38.699,
      "endSec": 38.829
    },
    {
      "text": "posisi",
      "startSec": 38.829,
      "endSec": 39.184
    },
    {
      "text": "sebelas.",
      "startSec": 39.184,
      "endSec": 39.703
    },
    {
      "text": "Sementara",
      "startSec": 40.073,
      "endSec": 40.555
    },
    {
      "text": "Aston",
      "startSec": 40.555,
      "endSec": 40.823
    },
    {
      "text": "Villa",
      "startSec": 40.823,
      "endSec": 41.09,
      "isKeyword": true
    },
    {
      "text": "membuang",
      "startSec": 41.09,
      "endSec": 41.519
    },
    {
      "text": "keunggulan",
      "startSec": 41.519,
      "endSec": 42.054
    },
    {
      "text": "menjelang",
      "startSec": 42.054,
      "endSec": 42.536
    },
    {
      "text": "akhir",
      "startSec": 42.536,
      "endSec": 42.803
    },
    {
      "text": "laga",
      "startSec": 42.803,
      "endSec": 43.017
    },
    {
      "text": "saat",
      "startSec": 43.017,
      "endSec": 43.231
    },
    {
      "text": "ditahan",
      "startSec": 43.231,
      "endSec": 43.606
    },
    {
      "text": "PSG",
      "startSec": 43.606,
      "endSec": 43.767,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 43.767,
      "endSec": 43.884
    },
    {
      "text": "posisi",
      "startSec": 43.884,
      "endSec": 44.206
    },
    {
      "text": "sepuluh,",
      "startSec": 44.206,
      "endSec": 44.703
    },
    {
      "text": "dan",
      "startSec": 45.123,
      "endSec": 45.288
    },
    {
      "text": "Manchester",
      "startSec": 45.288,
      "endSec": 45.837
    },
    {
      "text": "United",
      "startSec": 45.837,
      "endSec": 46.166,
      "isKeyword": true
    },
    {
      "text": "ditahan",
      "startSec": 46.166,
      "endSec": 46.55
    },
    {
      "text": "imbang",
      "startSec": 46.55,
      "endSec": 46.879
    },
    {
      "text": "Leipzig",
      "startSec": 46.879,
      "endSec": 47.264,
      "isKeyword": true
    },
    {
      "text": "satu-satu",
      "startSec": 47.264,
      "endSec": 47.703
    },
    {
      "text": "di",
      "startSec": 47.703,
      "endSec": 47.823
    },
    {
      "text": "Old",
      "startSec": 47.823,
      "endSec": 47.988
    },
    {
      "text": "Trafford",
      "startSec": 47.988,
      "endSec": 48.427
    },
    {
      "text": "setelah",
      "startSec": 48.427,
      "endSec": 48.811
    },
    {
      "text": "digempur",
      "startSec": 48.811,
      "endSec": 49.25
    },
    {
      "text": "28",
      "startSec": 49.25,
      "endSec": 49.854,
      "isKeyword": true
    },
    {
      "text": "tembakan",
      "startSec": 49.854,
      "endSec": 50.293
    },
    {
      "text": "hingga",
      "startSec": 50.293,
      "endSec": 50.622
    },
    {
      "text": "tercecer",
      "startSec": 50.622,
      "endSec": 51.061
    },
    {
      "text": "di",
      "startSec": 51.061,
      "endSec": 51.182
    },
    {
      "text": "peringkat",
      "startSec": 51.182,
      "endSec": 51.676
    },
    {
      "text": "dua",
      "startSec": 51.676,
      "endSec": 51.84
    },
    {
      "text": "puluh.",
      "startSec": 51.84,
      "endSec": 52.213
    },
    {
      "text": "Beralih",
      "startSec": 52.843,
      "endSec": 53.247
    },
    {
      "text": "ke",
      "startSec": 53.247,
      "endSec": 53.374
    },
    {
      "text": "Liga",
      "startSec": 53.374,
      "endSec": 53.605
    },
    {
      "text": "Europa,",
      "startSec": 53.605,
      "endSec": 54.084
    },
    {
      "text": "rekor",
      "startSec": 54.084,
      "endSec": 54.373
    },
    {
      "text": "sempurna",
      "startSec": 54.373,
      "endSec": 54.835
    },
    {
      "text": "Bournemouth",
      "startSec": 54.835,
      "endSec": 55.47,
      "isKeyword": true
    },
    {
      "text": "akhirnya",
      "startSec": 55.47,
      "endSec": 55.932
    },
    {
      "text": "putus",
      "startSec": 55.932,
      "endSec": 56.22
    },
    {
      "text": "usai",
      "startSec": 56.22,
      "endSec": 56.451
    },
    {
      "text": "kalah",
      "startSec": 56.451,
      "endSec": 56.74
    },
    {
      "text": "dari",
      "startSec": 56.74,
      "endSec": 56.971
    },
    {
      "text": "Viktoria",
      "startSec": 56.971,
      "endSec": 57.433
    },
    {
      "text": "Plzen",
      "startSec": 57.433,
      "endSec": 57.721,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 57.721,
      "endSec": 57.848
    },
    {
      "text": "kandang",
      "startSec": 57.848,
      "endSec": 58.253
    },
    {
      "text": "sendiri",
      "startSec": 58.253,
      "endSec": 58.657
    },
    {
      "text": "setelah",
      "startSec": 58.657,
      "endSec": 59.061
    },
    {
      "text": "sempat",
      "startSec": 59.061,
      "endSec": 59.407
    },
    {
      "text": "unggul",
      "startSec": 59.407,
      "endSec": 59.753
    },
    {
      "text": "di",
      "startSec": 59.753,
      "endSec": 59.88
    },
    {
      "text": "babak",
      "startSec": 59.88,
      "endSec": 60.169
    },
    {
      "text": "pertama,",
      "startSec": 60.169,
      "endSec": 60.706
    },
    {
      "text": "bahkan",
      "startSec": 60.706,
      "endSec": 61.052
    },
    {
      "text": "Amine",
      "startSec": 61.052,
      "endSec": 61.341
    },
    {
      "text": "Adli",
      "startSec": 61.341,
      "endSec": 61.572,
      "isKeyword": true
    },
    {
      "text": "sampai",
      "startSec": 61.572,
      "endSec": 61.918
    },
    {
      "text": "kehilangan",
      "startSec": 61.918,
      "endSec": 62.496
    },
    {
      "text": "sebagian",
      "startSec": 62.496,
      "endSec": 62.957
    },
    {
      "text": "giginya",
      "startSec": 62.957,
      "endSec": 63.361,
      "isKeyword": true
    },
    {
      "text": "saat",
      "startSec": 63.361,
      "endSec": 63.592
    },
    {
      "text": "mencetak",
      "startSec": 63.592,
      "endSec": 64.054
    },
    {
      "text": "gol.",
      "startSec": 64.054,
      "endSec": 64.331
    },
    {
      "text": "Di",
      "startSec": 64.873,
      "endSec": 64.99
    },
    {
      "text": "San",
      "startSec": 64.99,
      "endSec": 65.149
    },
    {
      "text": "Siro,",
      "startSec": 65.149,
      "endSec": 65.484
    },
    {
      "text": "Sunderland",
      "startSec": 65.484,
      "endSec": 66.014,
      "isKeyword": true
    },
    {
      "text": "juga",
      "startSec": 66.014,
      "endSec": 66.227
    },
    {
      "text": "babak",
      "startSec": 66.227,
      "endSec": 66.492
    },
    {
      "text": "belur",
      "startSec": 66.492,
      "endSec": 66.757
    },
    {
      "text": "setelah",
      "startSec": 66.757,
      "endSec": 67.129
    },
    {
      "text": "tertinggal",
      "startSec": 67.129,
      "endSec": 67.659
    },
    {
      "text": "tiga",
      "startSec": 67.659,
      "endSec": 67.872,
      "isKeyword": true
    },
    {
      "text": "gol",
      "startSec": 67.872,
      "endSec": 68.031
    },
    {
      "text": "dari",
      "startSec": 68.031,
      "endSec": 68.243
    },
    {
      "text": "AC",
      "startSec": 68.243,
      "endSec": 68.36
    },
    {
      "text": "Milan",
      "startSec": 68.36,
      "endSec": 68.625,
      "isKeyword": true
    },
    {
      "text": "hanya",
      "startSec": 68.625,
      "endSec": 68.89
    },
    {
      "text": "dalam",
      "startSec": 68.89,
      "endSec": 69.156
    },
    {
      "text": "38",
      "startSec": 69.156,
      "endSec": 69.739,
      "isKeyword": true
    },
    {
      "text": "menit.",
      "startSec": 69.739,
      "endSec": 70.1
    },
    {
      "text": "Sedangkan",
      "startSec": 70.611,
      "endSec": 71.084
    },
    {
      "text": "di",
      "startSec": 71.084,
      "endSec": 71.2
    },
    {
      "text": "Conference",
      "startSec": 71.2,
      "endSec": 71.725
    },
    {
      "text": "League,",
      "startSec": 71.725,
      "endSec": 72.161
    },
    {
      "text": "Crystal",
      "startSec": 72.161,
      "endSec": 72.529
    },
    {
      "text": "Palace",
      "startSec": 72.529,
      "endSec": 72.844,
      "isKeyword": true
    },
    {
      "text": "selamat",
      "startSec": 72.844,
      "endSec": 73.212
    },
    {
      "text": "dari",
      "startSec": 73.212,
      "endSec": 73.422
    },
    {
      "text": "kekalahan",
      "startSec": 73.422,
      "endSec": 73.895
    },
    {
      "text": "di",
      "startSec": 73.895,
      "endSec": 74.011
    },
    {
      "text": "markas",
      "startSec": 74.011,
      "endSec": 74.326
    },
    {
      "text": "Jagiellonia",
      "startSec": 74.326,
      "endSec": 74.904
    },
    {
      "text": "berkat",
      "startSec": 74.904,
      "endSec": 75.22
    },
    {
      "text": "gol",
      "startSec": 75.22,
      "endSec": 75.377
    },
    {
      "text": "Eddie",
      "startSec": 75.377,
      "endSec": 75.64
    },
    {
      "text": "Nketiah,",
      "startSec": 75.64,
      "endSec": 76.129,
      "isKeyword": true
    },
    {
      "text": "tapi",
      "startSec": 76.129,
      "endSec": 76.339
    },
    {
      "text": "Brighton",
      "startSec": 76.339,
      "endSec": 76.759,
      "isKeyword": true
    },
    {
      "text": "justru",
      "startSec": 76.759,
      "endSec": 77.074
    },
    {
      "text": "gagal",
      "startSec": 77.074,
      "endSec": 77.337
    },
    {
      "text": "menang",
      "startSec": 77.337,
      "endSec": 77.652
    },
    {
      "text": "setelah",
      "startSec": 77.652,
      "endSec": 78.02
    },
    {
      "text": "keunggulan",
      "startSec": 78.02,
      "endSec": 78.546
    },
    {
      "text": "dua",
      "startSec": 78.546,
      "endSec": 78.703
    },
    {
      "text": "gol",
      "startSec": 78.703,
      "endSec": 78.861
    },
    {
      "text": "mereka",
      "startSec": 78.861,
      "endSec": 79.176
    },
    {
      "text": "dibalas",
      "startSec": 79.176,
      "endSec": 79.544
    },
    {
      "text": "AS",
      "startSec": 79.544,
      "endSec": 79.66
    },
    {
      "text": "Monaco",
      "startSec": 79.66,
      "endSec": 79.975,
      "isKeyword": true
    },
    {
      "text": "hanya",
      "startSec": 79.975,
      "endSec": 80.238
    },
    {
      "text": "dalam",
      "startSec": 80.238,
      "endSec": 80.5
    },
    {
      "text": "rentang",
      "startSec": 80.5,
      "endSec": 80.868
    },
    {
      "text": "waktu",
      "startSec": 80.868,
      "endSec": 81.131
    },
    {
      "text": "tiga",
      "startSec": 81.131,
      "endSec": 81.341,
      "isKeyword": true
    },
    {
      "text": "menit!",
      "startSec": 81.341,
      "endSec": 81.698
    },
    {
      "text": "Jujur",
      "startSec": 82.42,
      "endSec": 82.694
    },
    {
      "text": "menurut",
      "startSec": 82.694,
      "endSec": 83.077
    },
    {
      "text": "gue,",
      "startSec": 83.077,
      "endSec": 83.367
    },
    {
      "text": "hasil",
      "startSec": 83.367,
      "endSec": 83.641
    },
    {
      "text": "buruk",
      "startSec": 83.641,
      "endSec": 83.914
    },
    {
      "text": "sembilan",
      "startSec": 83.914,
      "endSec": 84.352,
      "isKeyword": true
    },
    {
      "text": "klub",
      "startSec": 84.352,
      "endSec": 84.571
    },
    {
      "text": "Inggris",
      "startSec": 84.571,
      "endSec": 84.954,
      "isKeyword": true
    },
    {
      "text": "ini",
      "startSec": 84.954,
      "endSec": 85.119
    },
    {
      "text": "bukan",
      "startSec": 85.119,
      "endSec": 85.392
    },
    {
      "text": "kebetulan,",
      "startSec": 85.392,
      "endSec": 86.011
    },
    {
      "text": "ini",
      "startSec": 86.011,
      "endSec": 86.175
    },
    {
      "text": "efek",
      "startSec": 86.175,
      "endSec": 86.394
    },
    {
      "text": "langsung",
      "startSec": 86.394,
      "endSec": 86.832
    },
    {
      "text": "dari",
      "startSec": 86.832,
      "endSec": 87.051
    },
    {
      "text": "jadwal",
      "startSec": 87.051,
      "endSec": 87.379
    },
    {
      "text": "gila",
      "startSec": 87.379,
      "endSec": 87.598
    },
    {
      "text": "dan",
      "startSec": 87.598,
      "endSec": 87.762
    },
    {
      "text": "intensitas",
      "startSec": 87.762,
      "endSec": 88.309
    },
    {
      "text": "tinggi",
      "startSec": 88.309,
      "endSec": 88.638
    },
    {
      "text": "di",
      "startSec": 88.638,
      "endSec": 88.758
    },
    {
      "text": "Premier",
      "startSec": 88.758,
      "endSec": 89.141
    },
    {
      "text": "League",
      "startSec": 89.141,
      "endSec": 89.47
    },
    {
      "text": "yang",
      "startSec": 89.47,
      "endSec": 89.689
    },
    {
      "text": "bikin",
      "startSec": 89.689,
      "endSec": 89.962
    },
    {
      "text": "fisik",
      "startSec": 89.962,
      "endSec": 90.236
    },
    {
      "text": "dan",
      "startSec": 90.236,
      "endSec": 90.4
    },
    {
      "text": "konsentrasi",
      "startSec": 90.4,
      "endSec": 91.002
    },
    {
      "text": "mereka",
      "startSec": 91.002,
      "endSec": 91.331
    },
    {
      "text": "mulai",
      "startSec": 91.331,
      "endSec": 91.604
    },
    {
      "text": "kedodoran.",
      "startSec": 91.604,
      "endSec": 92.195
    },
    {
      "text": "Apalagi",
      "startSec": 92.73,
      "endSec": 93.111
    },
    {
      "text": "masuk",
      "startSec": 93.111,
      "endSec": 93.384
    },
    {
      "text": "periode",
      "startSec": 93.384,
      "endSec": 93.765
    },
    {
      "text": "padat",
      "startSec": 93.765,
      "endSec": 94.037
    },
    {
      "text": "Desember",
      "startSec": 94.037,
      "endSec": 94.473,
      "isKeyword": true
    },
    {
      "text": "di",
      "startSec": 94.473,
      "endSec": 94.593
    },
    {
      "text": "Liga",
      "startSec": 94.593,
      "endSec": 94.81
    },
    {
      "text": "Inggris:",
      "startSec": 94.81,
      "endSec": 95.317,
      "isKeyword": true
    },
    {
      "text": "Arsenal",
      "startSec": 95.317,
      "endSec": 95.698,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 95.698,
      "endSec": 95.861
    },
    {
      "text": "Liverpool",
      "startSec": 95.861,
      "endSec": 96.351,
      "isKeyword": true
    },
    {
      "text": "yang",
      "startSec": 96.351,
      "endSec": 96.569
    },
    {
      "text": "baru",
      "startSec": 96.569,
      "endSec": 96.787
    },
    {
      "text": "kalah",
      "startSec": 96.787,
      "endSec": 97.059
    },
    {
      "text": "di",
      "startSec": 97.059,
      "endSec": 97.179
    },
    {
      "text": "kandang",
      "startSec": 97.179,
      "endSec": 97.56
    },
    {
      "text": "sendiri",
      "startSec": 97.56,
      "endSec": 97.941
    },
    {
      "text": "jelas",
      "startSec": 97.941,
      "endSec": 98.214
    },
    {
      "text": "terancam",
      "startSec": 98.214,
      "endSec": 98.649
    },
    {
      "text": "mentalnya",
      "startSec": 98.649,
      "endSec": 99.139
    },
    {
      "text": "saat",
      "startSec": 99.139,
      "endSec": 99.357
    },
    {
      "text": "harus",
      "startSec": 99.357,
      "endSec": 99.629
    },
    {
      "text": "jaga",
      "startSec": 99.629,
      "endSec": 99.847
    },
    {
      "text": "posisi",
      "startSec": 99.847,
      "endSec": 100.174
    },
    {
      "text": "di",
      "startSec": 100.174,
      "endSec": 100.294
    },
    {
      "text": "papan",
      "startSec": 100.294,
      "endSec": 100.566
    },
    {
      "text": "atas,",
      "startSec": 100.566,
      "endSec": 100.909
    },
    {
      "text": "sementara",
      "startSec": 100.909,
      "endSec": 101.399
    },
    {
      "text": "tim",
      "startSec": 101.399,
      "endSec": 101.562
    },
    {
      "text": "kejutan",
      "startSec": 101.562,
      "endSec": 101.943
    },
    {
      "text": "seperti",
      "startSec": 101.943,
      "endSec": 102.325
    },
    {
      "text": "Brighton",
      "startSec": 102.325,
      "endSec": 102.76,
      "isKeyword": true
    },
    {
      "text": "dan",
      "startSec": 102.76,
      "endSec": 102.924
    },
    {
      "text": "Bournemouth",
      "startSec": 102.924,
      "endSec": 103.523,
      "isKeyword": true
    },
    {
      "text": "juga",
      "startSec": 103.523,
      "endSec": 103.74
    },
    {
      "text": "mulai",
      "startSec": 103.74,
      "endSec": 104.013
    },
    {
      "text": "kelihatan",
      "startSec": 104.013,
      "endSec": 104.503
    },
    {
      "text": "celah",
      "startSec": 104.503,
      "endSec": 104.775
    },
    {
      "text": "kelelahannya.",
      "startSec": 104.775,
      "endSec": 105.526
    },
    {
      "text": "Kalau",
      "startSec": 106.064,
      "endSec": 106.299
    },
    {
      "text": "menurut",
      "startSec": 106.299,
      "endSec": 106.629
    },
    {
      "text": "kalian",
      "startSec": 106.629,
      "endSec": 106.911
    },
    {
      "text": "gimana,",
      "startSec": 106.911,
      "endSec": 107.301
    },
    {
      "text": "kekalahan",
      "startSec": 107.301,
      "endSec": 107.724
    },
    {
      "text": "massal",
      "startSec": 107.724,
      "endSec": 108.006
    },
    {
      "text": "di",
      "startSec": 108.006,
      "endSec": 108.109
    },
    {
      "text": "Eropa",
      "startSec": 108.109,
      "endSec": 108.345,
      "isKeyword": true
    },
    {
      "text": "ini",
      "startSec": 108.345,
      "endSec": 108.486
    },
    {
      "text": "bakal",
      "startSec": 108.486,
      "endSec": 108.721
    },
    {
      "text": "bikin",
      "startSec": 108.721,
      "endSec": 108.956
    },
    {
      "text": "peta",
      "startSec": 108.956,
      "endSec": 109.144
    },
    {
      "text": "klasemen",
      "startSec": 109.144,
      "endSec": 109.52
    },
    {
      "text": "Liga",
      "startSec": 109.52,
      "endSec": 109.708
    },
    {
      "text": "Inggris",
      "startSec": 109.708,
      "endSec": 110.037,
      "isKeyword": true
    },
    {
      "text": "makin",
      "startSec": 110.037,
      "endSec": 110.272
    },
    {
      "text": "gampang",
      "startSec": 110.272,
      "endSec": 110.601
    },
    {
      "text": "goyang",
      "startSec": 110.601,
      "endSec": 110.883
    },
    {
      "text": "nggak",
      "startSec": 110.883,
      "endSec": 111.118
    },
    {
      "text": "akhir",
      "startSec": 111.118,
      "endSec": 111.353
    },
    {
      "text": "pekan",
      "startSec": 111.353,
      "endSec": 111.589
    },
    {
      "text": "ini?",
      "startSec": 111.589,
      "endSec": 111.814
    },
    {
      "text": "Dan",
      "startSec": 111.814,
      "endSec": 111.955
    },
    {
      "text": "tim",
      "startSec": 111.955,
      "endSec": 112.096
    },
    {
      "text": "mana",
      "startSec": 112.096,
      "endSec": 112.284
    },
    {
      "text": "yang",
      "startSec": 112.284,
      "endSec": 112.472
    },
    {
      "text": "paling",
      "startSec": 112.472,
      "endSec": 112.754
    },
    {
      "text": "rawan",
      "startSec": 112.754,
      "endSec": 112.99
    },
    {
      "text": "terpeleset?",
      "startSec": 112.99,
      "endSec": 113.544
    },
    {
      "text": "Drop",
      "startSec": 113.874,
      "endSec": 114.056
    },
    {
      "text": "prediksi",
      "startSec": 114.056,
      "endSec": 114.421
    },
    {
      "text": "kalian",
      "startSec": 114.421,
      "endSec": 114.694
    },
    {
      "text": "di",
      "startSec": 114.694,
      "endSec": 114.794
    },
    {
      "text": "kolom",
      "startSec": 114.794,
      "endSec": 115.022
    },
    {
      "text": "komentar",
      "startSec": 115.022,
      "endSec": 115.386,
      "isKeyword": true
    },
    {
      "text": "ya!",
      "startSec": 115.386,
      "endSec": 115.568
    }
  ]
} as const;
