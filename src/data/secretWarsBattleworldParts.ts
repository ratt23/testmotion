import type { DirectedComicPartConfig } from "./bpNamorDoomedParts";

export type Komik2WithFooterConfig = DirectedComicPartConfig & {
  readonly footerTitle: string;
  readonly partLabel: string;
  readonly endCta: string;
};

export const SECRET_WARS_BW_PARTS: {
  readonly part1: Komik2WithFooterConfig;
  readonly part2: Komik2WithFooterConfig;
  readonly part3: Komik2WithFooterConfig;
} = {
  "part1": {
    "id": "SecretWarsBattleworldPart1",
    "fps": 60,
    "audioFile": "vo-sw-bw-part1.mp3",
    "audioDurationSec": 56.947,
    "totalFrames": 3451,
    "footerTitle": "SECRET WARS: BATTLEWORLD #1",
    "partLabel": "PART 1 / 3",
    "endCta": "🔥 LANJUT PART 2 →",
    "scenes": [
      {
        "image": "secret-wars-bw/01_cover.png",
        "fromX": 52,
        "fromY": 42,
        "fromScale": 1.9,
        "toX": 50,
        "toY": 50,
        "toScale": 1.05,
        "from": 0,
        "duration": 599
      },
      {
        "image": "secret-wars-bw/05_god_doom_flashback.png",
        "fromX": 50,
        "fromY": 28,
        "fromScale": 1.9,
        "toX": 50,
        "toY": 66,
        "toScale": 1.55,
        "from": 599,
        "duration": 510
      },
      {
        "image": "secret-wars-bw/02_ice_giants_ambush.png",
        "fromX": 35,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 66,
        "toY": 72,
        "toScale": 1.75,
        "from": 1109,
        "duration": 406
      },
      {
        "image": "secret-wars-bw/06_beyonders_pick_spidey.png",
        "fromX": 34,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 66,
        "toY": 74,
        "toScale": 1.75,
        "from": 1515,
        "duration": 649
      },
      {
        "image": "secret-wars-bw/07_spidey_slingshot.png",
        "fromX": 48,
        "fromY": 28,
        "fromScale": 1.9,
        "toX": 52,
        "toY": 74,
        "toScale": 1.75,
        "from": 2164,
        "duration": 313
      },
      {
        "image": "secret-wars-bw/08_wolf_rescue_smash.png",
        "fromX": 36,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 64,
        "toY": 74,
        "toScale": 1.8,
        "from": 2477,
        "duration": 460
      },
      {
        "image": "secret-wars-bw/09_shoulder_pop.png",
        "fromX": 34,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 68,
        "toY": 74,
        "toScale": 1.8,
        "from": 2937,
        "duration": 514
      }
    ],
    "words": [
      {
        "text": "Ada",
        "startSec": 0.067,
        "endSec": 0.265
      },
      {
        "text": "satu",
        "startSec": 0.265,
        "endSec": 0.529
      },
      {
        "text": "cerita",
        "startSec": 0.529,
        "endSec": 0.926
      },
      {
        "text": "rahasia",
        "startSec": 0.926,
        "endSec": 1.388
      },
      {
        "text": "yang",
        "startSec": 1.388,
        "endSec": 1.652
      },
      {
        "text": "hilang",
        "startSec": 1.652,
        "endSec": 2.048
      },
      {
        "text": "di",
        "startSec": 2.048,
        "endSec": 2.18
      },
      {
        "text": "tengah",
        "startSec": 2.18,
        "endSec": 2.577
      },
      {
        "text": "event",
        "startSec": 2.577,
        "endSec": 2.907
      },
      {
        "text": "legendaris",
        "startSec": 2.907,
        "endSec": 3.567
      },
      {
        "text": "Secret",
        "startSec": 3.567,
        "endSec": 3.964
      },
      {
        "text": "Wars",
        "startSec": 3.964,
        "endSec": 4.228
      },
      {
        "text": "tahun",
        "startSec": 4.228,
        "endSec": 4.558
      },
      {
        "text": "1984—dan",
        "startSec": 4.558,
        "endSec": 5.02
      },
      {
        "text": "kali",
        "startSec": 5.02,
        "endSec": 5.285
      },
      {
        "text": "ini",
        "startSec": 5.285,
        "endSec": 5.483
      },
      {
        "text": "Spider-Man",
        "startSec": 5.483,
        "endSec": 6.077
      },
      {
        "text": "kostum",
        "startSec": 6.077,
        "endSec": 6.473
      },
      {
        "text": "hitam",
        "startSec": 6.473,
        "endSec": 6.804
      },
      {
        "text": "jadi",
        "startSec": 6.804,
        "endSec": 7.068
      },
      {
        "text": "satu-satunya",
        "startSec": 7.068,
        "endSec": 7.794
      },
      {
        "text": "kelinci",
        "startSec": 7.794,
        "endSec": 8.257
      },
      {
        "text": "percobaan",
        "startSec": 8.257,
        "endSec": 8.851
      },
      {
        "text": "para",
        "startSec": 8.851,
        "endSec": 9.115
      },
      {
        "text": "dewa",
        "startSec": 9.115,
        "endSec": 9.379
      },
      {
        "text": "kosmik!",
        "startSec": 9.379,
        "endSec": 9.987
      },
      {
        "text": "Tepat",
        "startSec": 9.987,
        "endSec": 10.249
      },
      {
        "text": "setelah",
        "startSec": 10.249,
        "endSec": 10.615
      },
      {
        "text": "Doctor",
        "startSec": 10.615,
        "endSec": 10.929
      },
      {
        "text": "Doom",
        "startSec": 10.929,
        "endSec": 11.138
      },
      {
        "text": "sempat",
        "startSec": 11.138,
        "endSec": 11.453
      },
      {
        "text": "mencuri",
        "startSec": 11.453,
        "endSec": 11.819
      },
      {
        "text": "kekuatan",
        "startSec": 11.819,
        "endSec": 12.238
      },
      {
        "text": "Beyonder",
        "startSec": 12.238,
        "endSec": 12.656
      },
      {
        "text": "dan",
        "startSec": 12.656,
        "endSec": 12.813
      },
      {
        "text": "Reed",
        "startSec": 12.813,
        "endSec": 13.023
      },
      {
        "text": "Richards",
        "startSec": 13.023,
        "endSec": 13.441
      },
      {
        "text": "sibuk",
        "startSec": 13.441,
        "endSec": 13.703
      },
      {
        "text": "membangun",
        "startSec": 13.703,
        "endSec": 14.174
      },
      {
        "text": "jalan",
        "startSec": 14.174,
        "endSec": 14.436
      },
      {
        "text": "pulang",
        "startSec": 14.436,
        "endSec": 14.75
      },
      {
        "text": "ke",
        "startSec": 14.75,
        "endSec": 14.855
      },
      {
        "text": "Bumi",
        "startSec": 14.855,
        "endSec": 15.148
      },
      {
        "text": "Spider-Man",
        "startSec": 15.148,
        "endSec": 15.619
      },
      {
        "text": "pergi",
        "startSec": 15.619,
        "endSec": 15.88
      },
      {
        "text": "sebentar",
        "startSec": 15.88,
        "endSec": 16.299
      },
      {
        "text": "cari",
        "startSec": 16.299,
        "endSec": 16.509
      },
      {
        "text": "camilan—eh",
        "startSec": 16.509,
        "endSec": 17.063
      },
      {
        "text": "mendadak",
        "startSec": 17.063,
        "endSec": 17.482
      },
      {
        "text": "lenyap",
        "startSec": 17.482,
        "endSec": 17.796
      },
      {
        "text": "tanpa",
        "startSec": 17.796,
        "endSec": 18.058
      },
      {
        "text": "jejak!",
        "startSec": 18.058,
        "endSec": 18.487
      },
      {
        "text": "Ia",
        "startSec": 18.487,
        "endSec": 18.603
      },
      {
        "text": "langsung",
        "startSec": 18.603,
        "endSec": 19.066
      },
      {
        "text": "dilempar",
        "startSec": 19.066,
        "endSec": 19.529
      },
      {
        "text": "ke",
        "startSec": 19.529,
        "endSec": 19.645
      },
      {
        "text": "gurun",
        "startSec": 19.645,
        "endSec": 19.934
      },
      {
        "text": "es",
        "startSec": 19.934,
        "endSec": 20.05
      },
      {
        "text": "alien",
        "startSec": 20.05,
        "endSec": 20.34
      },
      {
        "text": "di",
        "startSec": 20.34,
        "endSec": 20.455
      },
      {
        "text": "bawah",
        "startSec": 20.455,
        "endSec": 20.745
      },
      {
        "text": "langit",
        "startSec": 20.745,
        "endSec": 21.092
      },
      {
        "text": "penuh",
        "startSec": 21.092,
        "endSec": 21.382
      },
      {
        "text": "planet",
        "startSec": 21.382,
        "endSec": 21.822
      },
      {
        "text": "dan",
        "startSec": 21.822,
        "endSec": 21.995
      },
      {
        "text": "seketika",
        "startSec": 21.995,
        "endSec": 22.459
      },
      {
        "text": "disergap",
        "startSec": 22.459,
        "endSec": 22.922
      },
      {
        "text": "raksasa",
        "startSec": 22.922,
        "endSec": 23.327
      },
      {
        "text": "es",
        "startSec": 23.327,
        "endSec": 23.443
      },
      {
        "text": "serta",
        "startSec": 23.443,
        "endSec": 23.732
      },
      {
        "text": "monster",
        "startSec": 23.732,
        "endSec": 24.137
      },
      {
        "text": "bertaring",
        "startSec": 24.137,
        "endSec": 24.658
      },
      {
        "text": "raksasa!",
        "startSec": 24.658,
        "endSec": 25.249
      },
      {
        "text": "Spidey",
        "startSec": 25.249,
        "endSec": 25.574
      },
      {
        "text": "mengira",
        "startSec": 25.574,
        "endSec": 25.954
      },
      {
        "text": "Beyonder",
        "startSec": 25.954,
        "endSec": 26.387
      },
      {
        "text": "usil",
        "startSec": 26.387,
        "endSec": 26.604
      },
      {
        "text": "lagi",
        "startSec": 26.604,
        "endSec": 26.908
      },
      {
        "text": "padahal",
        "startSec": 26.908,
        "endSec": 27.287
      },
      {
        "text": "ada",
        "startSec": 27.287,
        "endSec": 27.45
      },
      {
        "text": "dua",
        "startSec": 27.45,
        "endSec": 27.612
      },
      {
        "text": "Beyonder",
        "startSec": 27.612,
        "endSec": 28.046
      },
      {
        "text": "tingkat",
        "startSec": 28.046,
        "endSec": 28.426
      },
      {
        "text": "tinggi",
        "startSec": 28.426,
        "endSec": 28.751
      },
      {
        "text": "yang",
        "startSec": 28.751,
        "endSec": 28.968
      },
      {
        "text": "diam-diam",
        "startSec": 28.968,
        "endSec": 29.401
      },
      {
        "text": "mengawasi!",
        "startSec": 29.401,
        "endSec": 30.063
      },
      {
        "text": "Mereka",
        "startSec": 30.063,
        "endSec": 30.388
      },
      {
        "text": "menolak",
        "startSec": 30.388,
        "endSec": 30.767
      },
      {
        "text": "Captain",
        "startSec": 30.767,
        "endSec": 31.147
      },
      {
        "text": "America",
        "startSec": 31.147,
        "endSec": 31.526
      },
      {
        "text": "dan",
        "startSec": 31.526,
        "endSec": 31.689
      },
      {
        "text": "Reed",
        "startSec": 31.689,
        "endSec": 31.906
      },
      {
        "text": "Richards",
        "startSec": 31.906,
        "endSec": 32.426
      },
      {
        "text": "lalu",
        "startSec": 32.426,
        "endSec": 32.643
      },
      {
        "text": "memilih",
        "startSec": 32.643,
        "endSec": 33.022
      },
      {
        "text": "Spider-Man",
        "startSec": 33.022,
        "endSec": 33.51
      },
      {
        "text": "karena",
        "startSec": 33.51,
        "endSec": 33.836
      },
      {
        "text": "penasaran",
        "startSec": 33.836,
        "endSec": 34.323
      },
      {
        "text": "dengan",
        "startSec": 34.323,
        "endSec": 34.649
      },
      {
        "text": "kostum",
        "startSec": 34.649,
        "endSec": 34.974
      },
      {
        "text": "hitam",
        "startSec": 34.974,
        "endSec": 35.245
      },
      {
        "text": "misteriusnya!",
        "startSec": 35.245,
        "endSec": 36.069
      },
      {
        "text": "Spidey",
        "startSec": 36.069,
        "endSec": 36.372
      },
      {
        "text": "melontarkan",
        "startSec": 36.372,
        "endSec": 36.929
      },
      {
        "text": "dirinya",
        "startSec": 36.929,
        "endSec": 37.283
      },
      {
        "text": "bak",
        "startSec": 37.283,
        "endSec": 37.435
      },
      {
        "text": "ketapel",
        "startSec": 37.435,
        "endSec": 37.789
      },
      {
        "text": "menghantam",
        "startSec": 37.789,
        "endSec": 38.295
      },
      {
        "text": "raksasa",
        "startSec": 38.295,
        "endSec": 38.649
      },
      {
        "text": "es",
        "startSec": 38.649,
        "endSec": 38.75
      },
      {
        "text": "hingga",
        "startSec": 38.75,
        "endSec": 39.053
      },
      {
        "text": "tumbang",
        "startSec": 39.053,
        "endSec": 39.407
      },
      {
        "text": "ke",
        "startSec": 39.407,
        "endSec": 39.509
      },
      {
        "text": "arah",
        "startSec": 39.509,
        "endSec": 39.711
      },
      {
        "text": "induk",
        "startSec": 39.711,
        "endSec": 39.964
      },
      {
        "text": "serigala",
        "startSec": 39.964,
        "endSec": 40.368
      },
      {
        "text": "alien",
        "startSec": 40.368,
        "endSec": 40.621
      },
      {
        "text": "dan",
        "startSec": 40.621,
        "endSec": 40.773
      },
      {
        "text": "anaknya!",
        "startSec": 40.773,
        "endSec": 41.289
      },
      {
        "text": "Walau",
        "startSec": 41.289,
        "endSec": 41.569
      },
      {
        "text": "monster",
        "startSec": 41.569,
        "endSec": 41.961
      },
      {
        "text": "itu",
        "startSec": 41.961,
        "endSec": 42.129
      },
      {
        "text": "tadi",
        "startSec": 42.129,
        "endSec": 42.353
      },
      {
        "text": "mau",
        "startSec": 42.353,
        "endSec": 42.521
      },
      {
        "text": "memakannya",
        "startSec": 42.521,
        "endSec": 43.17
      },
      {
        "text": "jiwa",
        "startSec": 43.17,
        "endSec": 43.394
      },
      {
        "text": "heroik",
        "startSec": 43.394,
        "endSec": 43.73
      },
      {
        "text": "Spidey",
        "startSec": 43.73,
        "endSec": 44.066
      },
      {
        "text": "tetap",
        "startSec": 44.066,
        "endSec": 44.346
      },
      {
        "text": "menarik",
        "startSec": 44.346,
        "endSec": 44.738
      },
      {
        "text": "mereka",
        "startSec": 44.738,
        "endSec": 45.074
      },
      {
        "text": "pakai",
        "startSec": 45.074,
        "endSec": 45.354
      },
      {
        "text": "jaring—akibatnya",
        "startSec": 45.354,
        "endSec": 46.194
      },
      {
        "text": "ia",
        "startSec": 46.194,
        "endSec": 46.306
      },
      {
        "text": "malah",
        "startSec": 46.306,
        "endSec": 46.586
      },
      {
        "text": "dihantam",
        "startSec": 46.586,
        "endSec": 47.034
      },
      {
        "text": "gada",
        "startSec": 47.034,
        "endSec": 47.258
      },
      {
        "text": "es",
        "startSec": 47.258,
        "endSec": 47.37
      },
      {
        "text": "raksasa",
        "startSec": 47.37,
        "endSec": 47.762
      },
      {
        "text": "sampai",
        "startSec": 47.762,
        "endSec": 48.098
      },
      {
        "text": "bahunya",
        "startSec": 48.098,
        "endSec": 48.49
      },
      {
        "text": "lepas!",
        "startSec": 48.49,
        "endSec": 48.949
      },
      {
        "text": "Dengan",
        "startSec": 48.949,
        "endSec": 49.25
      },
      {
        "text": "nekat",
        "startSec": 49.25,
        "endSec": 49.581
      },
      {
        "text": "Spidey",
        "startSec": 49.581,
        "endSec": 49.881
      },
      {
        "text": "menempelkan",
        "startSec": 49.881,
        "endSec": 50.433
      },
      {
        "text": "tangannya",
        "startSec": 50.433,
        "endSec": 50.884
      },
      {
        "text": "ke",
        "startSec": 50.884,
        "endSec": 50.984
      },
      {
        "text": "dinding",
        "startSec": 50.984,
        "endSec": 51.335
      },
      {
        "text": "es",
        "startSec": 51.335,
        "endSec": 51.435
      },
      {
        "text": "lalu",
        "startSec": 51.435,
        "endSec": 51.636
      },
      {
        "text": "menarik",
        "startSec": 51.636,
        "endSec": 51.987
      },
      {
        "text": "paksa",
        "startSec": 51.987,
        "endSec": 52.238
      },
      {
        "text": "tubuhnya",
        "startSec": 52.238,
        "endSec": 52.639
      },
      {
        "text": "sendiri",
        "startSec": 52.639,
        "endSec": 52.99
      },
      {
        "text": "supaya",
        "startSec": 52.99,
        "endSec": 53.29
      },
      {
        "text": "sendi",
        "startSec": 53.29,
        "endSec": 53.541
      },
      {
        "text": "bahunya",
        "startSec": 53.541,
        "endSec": 53.892
      },
      {
        "text": "masuk",
        "startSec": 53.892,
        "endSec": 54.143
      },
      {
        "text": "lagi!",
        "startSec": 54.143,
        "endSec": 54.503
      },
      {
        "text": "Tapi",
        "startSec": 54.503,
        "endSec": 54.704
      },
      {
        "text": "ujian",
        "startSec": 54.704,
        "endSec": 54.955
      },
      {
        "text": "gilanya",
        "startSec": 54.955,
        "endSec": 55.306
      },
      {
        "text": "baru",
        "startSec": 55.306,
        "endSec": 55.506
      },
      {
        "text": "dimulai—lanjut",
        "startSec": 55.506,
        "endSec": 56.158
      },
      {
        "text": "Part",
        "startSec": 56.158,
        "endSec": 56.358
      },
      {
        "text": "2!",
        "startSec": 56.358,
        "endSec": 56.619
      }
    ]
  },
  "part2": {
    "id": "SecretWarsBattleworldPart2",
    "fps": 60,
    "audioFile": "vo-sw-bw-part2.mp3",
    "audioDurationSec": 51.801,
    "totalFrames": 3143,
    "footerTitle": "SECRET WARS: BATTLEWORLD #1",
    "partLabel": "PART 2 / 3",
    "endCta": "🔥 LANJUT PART 3 →",
    "scenes": [
      {
        "image": "secret-wars-bw/10_vortex_pull.png",
        "fromX": 45,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 55,
        "toY": 72,
        "toScale": 1.75,
        "from": 0,
        "duration": 414
      },
      {
        "image": "secret-wars-bw/11_cosmic_void.png",
        "fromX": 36,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 66,
        "toY": 74,
        "toScale": 1.75,
        "from": 414,
        "duration": 479
      },
      {
        "image": "secret-wars-bw/12_desert_warzone_spread.png",
        "fromX": 30,
        "fromY": 48,
        "fromScale": 1.9,
        "toX": 72,
        "toY": 52,
        "toScale": 1.75,
        "from": 893,
        "duration": 519
      },
      {
        "image": "secret-wars-bw/13_human_torch_arrives.png",
        "fromX": 38,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 64,
        "toY": 74,
        "toScale": 1.8,
        "from": 1412,
        "duration": 477
      },
      {
        "image": "secret-wars-bw/14_symbiote_flinches.png",
        "fromX": 36,
        "fromY": 28,
        "fromScale": 2,
        "toX": 66,
        "toY": 74,
        "toScale": 1.85,
        "from": 1889,
        "duration": 766
      },
      {
        "image": "secret-wars-bw/15_cave_zombies_flame_on.png",
        "fromX": 36,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 64,
        "toY": 74,
        "toScale": 1.8,
        "from": 2655,
        "duration": 488
      }
    ],
    "words": [
      {
        "text": "Lanjut",
        "startSec": 0.407,
        "endSec": 0.74
      },
      {
        "text": "Part",
        "startSec": 0.74,
        "endSec": 0.963
      },
      {
        "text": "2!",
        "startSec": 0.963,
        "endSec": 1.251
      },
      {
        "text": "Dengan",
        "startSec": 1.251,
        "endSec": 1.585
      },
      {
        "text": "tangan",
        "startSec": 1.585,
        "endSec": 1.918
      },
      {
        "text": "cedera",
        "startSec": 1.918,
        "endSec": 2.251
      },
      {
        "text": "yang",
        "startSec": 2.251,
        "endSec": 2.474
      },
      {
        "text": "diikat",
        "startSec": 2.474,
        "endSec": 2.807
      },
      {
        "text": "jaring",
        "startSec": 2.807,
        "endSec": 3.229
      },
      {
        "text": "Spider-Man",
        "startSec": 3.229,
        "endSec": 3.729
      },
      {
        "text": "mendadak",
        "startSec": 3.729,
        "endSec": 4.174
      },
      {
        "text": "tersedot",
        "startSec": 4.174,
        "endSec": 4.618
      },
      {
        "text": "pusaran",
        "startSec": 4.618,
        "endSec": 5.007
      },
      {
        "text": "dimensi",
        "startSec": 5.007,
        "endSec": 5.396
      },
      {
        "text": "raksasa",
        "startSec": 5.396,
        "endSec": 5.785
      },
      {
        "text": "milik",
        "startSec": 5.785,
        "endSec": 6.063
      },
      {
        "text": "para",
        "startSec": 6.063,
        "endSec": 6.285
      },
      {
        "text": "Beyonder!",
        "startSec": 6.285,
        "endSec": 6.907
      },
      {
        "text": "Ia",
        "startSec": 6.907,
        "endSec": 7.031
      },
      {
        "text": "melayang",
        "startSec": 7.031,
        "endSec": 7.526
      },
      {
        "text": "di",
        "startSec": 7.526,
        "endSec": 7.649
      },
      {
        "text": "ruang",
        "startSec": 7.649,
        "endSec": 7.959
      },
      {
        "text": "hampa",
        "startSec": 7.959,
        "endSec": 8.268
      },
      {
        "text": "kosmik",
        "startSec": 8.268,
        "endSec": 8.639
      },
      {
        "text": "penuh",
        "startSec": 8.639,
        "endSec": 8.948
      },
      {
        "text": "retakan",
        "startSec": 8.948,
        "endSec": 9.381
      },
      {
        "text": "realitas",
        "startSec": 9.381,
        "endSec": 9.876
      },
      {
        "text": "yang",
        "startSec": 9.876,
        "endSec": 10.124
      },
      {
        "text": "mematikan!",
        "startSec": 10.124,
        "endSec": 10.878
      },
      {
        "text": "Mengandalkan",
        "startSec": 10.878,
        "endSec": 11.621
      },
      {
        "text": "Spider-Sense",
        "startSec": 11.621,
        "endSec": 12.4
      },
      {
        "text": "ia",
        "startSec": 12.4,
        "endSec": 12.524
      },
      {
        "text": "nekat",
        "startSec": 12.524,
        "endSec": 12.833
      },
      {
        "text": "melompat",
        "startSec": 12.833,
        "endSec": 13.328
      },
      {
        "text": "ke",
        "startSec": 13.328,
        "endSec": 13.452
      },
      {
        "text": "portal",
        "startSec": 13.452,
        "endSec": 13.823
      },
      {
        "text": "yang",
        "startSec": 13.823,
        "endSec": 14.07
      },
      {
        "text": "paling",
        "startSec": 14.07,
        "endSec": 14.442
      },
      {
        "text": "aman",
        "startSec": 14.442,
        "endSec": 14.887
      },
      {
        "text": "eh",
        "startSec": 14.887,
        "endSec": 15.006
      },
      {
        "text": "malah",
        "startSec": 15.006,
        "endSec": 15.302
      },
      {
        "text": "jatuh",
        "startSec": 15.302,
        "endSec": 15.598
      },
      {
        "text": "tepat",
        "startSec": 15.598,
        "endSec": 15.894
      },
      {
        "text": "di",
        "startSec": 15.894,
        "endSec": 16.013
      },
      {
        "text": "tengah",
        "startSec": 16.013,
        "endSec": 16.368
      },
      {
        "text": "gurun",
        "startSec": 16.368,
        "endSec": 16.665
      },
      {
        "text": "perang",
        "startSec": 16.665,
        "endSec": 17.02
      },
      {
        "text": "super",
        "startSec": 17.02,
        "endSec": 17.317
      },
      {
        "text": "panas",
        "startSec": 17.317,
        "endSec": 17.613
      },
      {
        "text": "antara",
        "startSec": 17.613,
        "endSec": 17.968
      },
      {
        "text": "dua",
        "startSec": 17.968,
        "endSec": 18.146
      },
      {
        "text": "pasukan",
        "startSec": 18.146,
        "endSec": 18.561
      },
      {
        "text": "alien",
        "startSec": 18.561,
        "endSec": 18.952
      },
      {
        "text": "prajurit",
        "startSec": 18.952,
        "endSec": 19.426
      },
      {
        "text": "batu",
        "startSec": 19.426,
        "endSec": 19.663
      },
      {
        "text": "menunggangi",
        "startSec": 19.663,
        "endSec": 20.315
      },
      {
        "text": "kepiting",
        "startSec": 20.315,
        "endSec": 20.789
      },
      {
        "text": "mekanik",
        "startSec": 20.789,
        "endSec": 21.204
      },
      {
        "text": "melawan",
        "startSec": 21.204,
        "endSec": 21.619
      },
      {
        "text": "monster",
        "startSec": 21.619,
        "endSec": 22.034
      },
      {
        "text": "tanaman",
        "startSec": 22.034,
        "endSec": 22.448
      },
      {
        "text": "rawa",
        "startSec": 22.448,
        "endSec": 22.686
      },
      {
        "text": "bertentakel!",
        "startSec": 22.686,
        "endSec": 23.527
      },
      {
        "text": "Saat",
        "startSec": 23.527,
        "endSec": 23.763
      },
      {
        "text": "bertarung",
        "startSec": 23.763,
        "endSec": 24.294
      },
      {
        "text": "satu",
        "startSec": 24.294,
        "endSec": 24.529
      },
      {
        "text": "tangan",
        "startSec": 24.529,
        "endSec": 24.977
      },
      {
        "text": "semburan",
        "startSec": 24.977,
        "endSec": 25.449
      },
      {
        "text": "api",
        "startSec": 25.449,
        "endSec": 25.626
      },
      {
        "text": "raksasa",
        "startSec": 25.626,
        "endSec": 26.039
      },
      {
        "text": "menyambar—ternyata",
        "startSec": 26.039,
        "endSec": 27.041
      },
      {
        "text": "Human",
        "startSec": 27.041,
        "endSec": 27.336
      },
      {
        "text": "Torch",
        "startSec": 27.336,
        "endSec": 27.631
      },
      {
        "text": "ikut",
        "startSec": 27.631,
        "endSec": 27.867
      },
      {
        "text": "ditarik",
        "startSec": 27.867,
        "endSec": 28.279
      },
      {
        "text": "masuk!",
        "startSec": 28.279,
        "endSec": 28.763
      },
      {
        "text": "Johnny",
        "startSec": 28.763,
        "endSec": 29.117
      },
      {
        "text": "langsung",
        "startSec": 29.117,
        "endSec": 29.588
      },
      {
        "text": "ngamuk",
        "startSec": 29.588,
        "endSec": 29.942
      },
      {
        "text": "dan",
        "startSec": 29.942,
        "endSec": 30.119
      },
      {
        "text": "menyalahkan",
        "startSec": 30.119,
        "endSec": 30.768
      },
      {
        "text": "Spider-Man!",
        "startSec": 30.768,
        "endSec": 31.487
      },
      {
        "text": "Ketika",
        "startSec": 31.487,
        "endSec": 31.922
      },
      {
        "text": "tentakel",
        "startSec": 31.922,
        "endSec": 32.502
      },
      {
        "text": "alien",
        "startSec": 32.502,
        "endSec": 32.864
      },
      {
        "text": "mencekik",
        "startSec": 32.864,
        "endSec": 33.444
      },
      {
        "text": "Spidey",
        "startSec": 33.444,
        "endSec": 33.995
      },
      {
        "text": "Torch",
        "startSec": 33.995,
        "endSec": 34.358
      },
      {
        "text": "memotongnya",
        "startSec": 34.358,
        "endSec": 35.155
      },
      {
        "text": "dengan",
        "startSec": 35.155,
        "endSec": 35.59
      },
      {
        "text": "semburan",
        "startSec": 35.59,
        "endSec": 36.17
      },
      {
        "text": "api—dan",
        "startSec": 36.17,
        "endSec": 36.605
      },
      {
        "text": "kostum",
        "startSec": 36.605,
        "endSec": 37.04
      },
      {
        "text": "hitam",
        "startSec": 37.04,
        "endSec": 37.403
      },
      {
        "text": "Spidey",
        "startSec": 37.403,
        "endSec": 37.838
      },
      {
        "text": "mendadak",
        "startSec": 37.838,
        "endSec": 38.418
      },
      {
        "text": "bergetar",
        "startSec": 38.418,
        "endSec": 38.998
      },
      {
        "text": "ketakutan",
        "startSec": 38.998,
        "endSec": 39.65
      },
      {
        "text": "terkena",
        "startSec": 39.65,
        "endSec": 40.158
      },
      {
        "text": "panas!",
        "startSec": 40.158,
        "endSec": 40.752
      },
      {
        "text": "Petunjuk",
        "startSec": 40.752,
        "endSec": 41.332
      },
      {
        "text": "awal",
        "startSec": 41.332,
        "endSec": 41.622
      },
      {
        "text": "kalau",
        "startSec": 41.622,
        "endSec": 41.985
      },
      {
        "text": "kostum",
        "startSec": 41.985,
        "endSec": 42.42
      },
      {
        "text": "itu",
        "startSec": 42.42,
        "endSec": 42.637
      },
      {
        "text": "adalah",
        "startSec": 42.637,
        "endSec": 43.072
      },
      {
        "text": "Symbiote",
        "startSec": 43.072,
        "endSec": 43.652
      },
      {
        "text": "hidup!",
        "startSec": 43.652,
        "endSec": 44.247
      },
      {
        "text": "Pusaran",
        "startSec": 44.247,
        "endSec": 44.527
      },
      {
        "text": "lain",
        "startSec": 44.527,
        "endSec": 44.688
      },
      {
        "text": "lalu",
        "startSec": 44.688,
        "endSec": 44.848
      },
      {
        "text": "menyedot",
        "startSec": 44.848,
        "endSec": 45.169
      },
      {
        "text": "mereka",
        "startSec": 45.169,
        "endSec": 45.409
      },
      {
        "text": "ke",
        "startSec": 45.409,
        "endSec": 45.489
      },
      {
        "text": "gua",
        "startSec": 45.489,
        "endSec": 45.609
      },
      {
        "text": "gelap",
        "startSec": 45.609,
        "endSec": 45.81
      },
      {
        "text": "penuh",
        "startSec": 45.81,
        "endSec": 46.01
      },
      {
        "text": "zombie",
        "startSec": 46.01,
        "endSec": 46.25
      },
      {
        "text": "alien!",
        "startSec": 46.25,
        "endSec": 46.579
      },
      {
        "text": "Dengan",
        "startSec": 46.579,
        "endSec": 46.819
      },
      {
        "text": "teriakan",
        "startSec": 46.819,
        "endSec": 47.14
      },
      {
        "text": "Flame",
        "startSec": 47.14,
        "endSec": 47.34
      },
      {
        "text": "On",
        "startSec": 47.34,
        "endSec": 47.484
      },
      {
        "text": "Torch",
        "startSec": 47.484,
        "endSec": 47.685
      },
      {
        "text": "menjebol",
        "startSec": 47.685,
        "endSec": 48.005
      },
      {
        "text": "gunung",
        "startSec": 48.005,
        "endSec": 48.246
      },
      {
        "text": "menuju",
        "startSec": 48.246,
        "endSec": 48.486
      },
      {
        "text": "reruntuhan",
        "startSec": 48.486,
        "endSec": 48.887
      },
      {
        "text": "kota",
        "startSec": 48.887,
        "endSec": 49.047
      },
      {
        "text": "misterius—di",
        "startSec": 49.047,
        "endSec": 49.488
      },
      {
        "text": "mana",
        "startSec": 49.488,
        "endSec": 49.648
      },
      {
        "text": "dua",
        "startSec": 49.648,
        "endSec": 49.768
      },
      {
        "text": "musuh",
        "startSec": 49.768,
        "endSec": 49.968
      },
      {
        "text": "mematikan",
        "startSec": 49.968,
        "endSec": 50.329
      },
      {
        "text": "sudah",
        "startSec": 50.329,
        "endSec": 50.529
      },
      {
        "text": "menunggu!",
        "startSec": 50.529,
        "endSec": 50.978
      },
      {
        "text": "Lanjut",
        "startSec": 50.978,
        "endSec": 51.218
      },
      {
        "text": "Part",
        "startSec": 51.218,
        "endSec": 51.379
      },
      {
        "text": "3!",
        "startSec": 51.379,
        "endSec": 51.587
      }
    ]
  },
  "part3": {
    "id": "SecretWarsBattleworldPart3",
    "fps": 60,
    "audioFile": "vo-sw-bw-part3.mp3",
    "audioDurationSec": 49.868,
    "totalFrames": 3027,
    "footerTitle": "SECRET WARS: BATTLEWORLD #1",
    "partLabel": "PART 3 / 3",
    "endCta": "💬 KOMEN PENDAPAT LO DI BAWAH!",
    "scenes": [
      {
        "image": "secret-wars-bw/16_absorbing_man_fire.png",
        "fromX": 36,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 66,
        "toY": 74,
        "toScale": 1.8,
        "from": 0,
        "duration": 839
      },
      {
        "image": "secret-wars-bw/17_torch_ko_rubble.png",
        "fromX": 34,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 66,
        "toY": 74,
        "toScale": 1.8,
        "from": 839,
        "duration": 591
      },
      {
        "image": "secret-wars-bw/18_hobgoblin_twist.png",
        "fromX": 50,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 50,
        "toY": 74,
        "toScale": 1.8,
        "from": 1430,
        "duration": 706
      },
      {
        "image": "secret-wars-bw/19_multiverse_erasure.png",
        "fromX": 48,
        "fromY": 28,
        "fromScale": 1.95,
        "toX": 50,
        "toY": 72,
        "toScale": 1.5,
        "from": 2136,
        "duration": 891
      }
    ],
    "words": [
      {
        "text": "Part",
        "startSec": 0.067,
        "endSec": 0.329
      },
      {
        "text": "3",
        "startSec": 0.329,
        "endSec": 0.565
      },
      {
        "text": "klimaksnya!",
        "startSec": 0.565,
        "endSec": 1.43
      },
      {
        "text": "Baru",
        "startSec": 1.43,
        "endSec": 1.692
      },
      {
        "text": "saja",
        "startSec": 1.692,
        "endSec": 1.954
      },
      {
        "text": "masuk",
        "startSec": 1.954,
        "endSec": 2.282
      },
      {
        "text": "reruntuhan",
        "startSec": 2.282,
        "endSec": 2.938
      },
      {
        "text": "kota",
        "startSec": 2.938,
        "endSec": 3.305
      },
      {
        "text": "bola",
        "startSec": 3.305,
        "endSec": 3.567
      },
      {
        "text": "penghancur",
        "startSec": 3.567,
        "endSec": 4.222
      },
      {
        "text": "raksasa",
        "startSec": 4.222,
        "endSec": 4.681
      },
      {
        "text": "menjebol",
        "startSec": 4.681,
        "endSec": 5.205
      },
      {
        "text": "tembok—Absorbing",
        "startSec": 5.205,
        "endSec": 6.188
      },
      {
        "text": "Man",
        "startSec": 6.188,
        "endSec": 6.385
      },
      {
        "text": "mengamuk!",
        "startSec": 6.385,
        "endSec": 7.119
      },
      {
        "text": "Sayangnya",
        "startSec": 7.119,
        "endSec": 7.709
      },
      {
        "text": "Johnny",
        "startSec": 7.709,
        "endSec": 8.102
      },
      {
        "text": "kelewat",
        "startSec": 8.102,
        "endSec": 8.561
      },
      {
        "text": "nekat",
        "startSec": 8.561,
        "endSec": 8.888
      },
      {
        "text": "menyemburkan",
        "startSec": 8.888,
        "endSec": 9.675
      },
      {
        "text": "api",
        "startSec": 9.675,
        "endSec": 9.976
      },
      {
        "text": "bikin",
        "startSec": 9.976,
        "endSec": 10.304
      },
      {
        "text": "Absorbing",
        "startSec": 10.304,
        "endSec": 10.894
      },
      {
        "text": "Man",
        "startSec": 10.894,
        "endSec": 11.09
      },
      {
        "text": "menyerap",
        "startSec": 11.09,
        "endSec": 11.615
      },
      {
        "text": "apinya",
        "startSec": 11.615,
        "endSec": 12.008
      },
      {
        "text": "dan",
        "startSec": 12.008,
        "endSec": 12.204
      },
      {
        "text": "berubah",
        "startSec": 12.204,
        "endSec": 12.663
      },
      {
        "text": "jadi",
        "startSec": 12.663,
        "endSec": 12.925
      },
      {
        "text": "raksasa",
        "startSec": 12.925,
        "endSec": 13.384
      },
      {
        "text": "berapi!",
        "startSec": 13.384,
        "endSec": 13.987
      },
      {
        "text": "Sekali",
        "startSec": 13.987,
        "endSec": 14.327
      },
      {
        "text": "pukul",
        "startSec": 14.327,
        "endSec": 14.702
      },
      {
        "text": "Human",
        "startSec": 14.702,
        "endSec": 14.986
      },
      {
        "text": "Torch",
        "startSec": 14.986,
        "endSec": 15.269
      },
      {
        "text": "langsung",
        "startSec": 15.269,
        "endSec": 15.723
      },
      {
        "text": "tumbang",
        "startSec": 15.723,
        "endSec": 16.12
      },
      {
        "text": "pingsan!",
        "startSec": 16.12,
        "endSec": 16.699
      },
      {
        "text": "Spidey",
        "startSec": 16.699,
        "endSec": 17.04
      },
      {
        "text": "buru-buru",
        "startSec": 17.04,
        "endSec": 17.494
      },
      {
        "text": "meruntuhkan",
        "startSec": 17.494,
        "endSec": 18.118
      },
      {
        "text": "batu",
        "startSec": 18.118,
        "endSec": 18.345
      },
      {
        "text": "untuk",
        "startSec": 18.345,
        "endSec": 18.628
      },
      {
        "text": "memaksa",
        "startSec": 18.628,
        "endSec": 19.025
      },
      {
        "text": "tubuh",
        "startSec": 19.025,
        "endSec": 19.309
      },
      {
        "text": "Absorbing",
        "startSec": 19.309,
        "endSec": 19.82
      },
      {
        "text": "Man",
        "startSec": 19.82,
        "endSec": 19.99
      },
      {
        "text": "berubah",
        "startSec": 19.99,
        "endSec": 20.387
      },
      {
        "text": "ke",
        "startSec": 20.387,
        "endSec": 20.501
      },
      {
        "text": "batu",
        "startSec": 20.501,
        "endSec": 20.818
      },
      {
        "text": "lalu",
        "startSec": 20.818,
        "endSec": 21.045
      },
      {
        "text": "menggendong",
        "startSec": 21.045,
        "endSec": 21.67
      },
      {
        "text": "Johnny",
        "startSec": 21.67,
        "endSec": 22.01
      },
      {
        "text": "kabur",
        "startSec": 22.01,
        "endSec": 22.294
      },
      {
        "text": "dengan",
        "startSec": 22.294,
        "endSec": 22.634
      },
      {
        "text": "satu",
        "startSec": 22.634,
        "endSec": 22.861
      },
      {
        "text": "tangan",
        "startSec": 22.861,
        "endSec": 23.202
      },
      {
        "text": "sehatnya!",
        "startSec": 23.202,
        "endSec": 23.837
      },
      {
        "text": "Tiba-tiba",
        "startSec": 23.837,
        "endSec": 24.354
      },
      {
        "text": "bom",
        "startSec": 24.354,
        "endSec": 24.548
      },
      {
        "text": "labu",
        "startSec": 24.548,
        "endSec": 24.806
      },
      {
        "text": "berapi",
        "startSec": 24.806,
        "endSec": 25.194
      },
      {
        "text": "menghujani",
        "startSec": 25.194,
        "endSec": 25.84
      },
      {
        "text": "mereka!",
        "startSec": 25.84,
        "endSec": 26.435
      },
      {
        "text": "Spidey",
        "startSec": 26.435,
        "endSec": 26.823
      },
      {
        "text": "langsung",
        "startSec": 26.823,
        "endSec": 27.34
      },
      {
        "text": "membeku",
        "startSec": 27.34,
        "endSec": 27.792
      },
      {
        "text": "nggak",
        "startSec": 27.792,
        "endSec": 28.115
      },
      {
        "text": "percaya",
        "startSec": 28.115,
        "endSec": 28.671
      },
      {
        "text": "yang",
        "startSec": 28.671,
        "endSec": 28.93
      },
      {
        "text": "muncul",
        "startSec": 28.93,
        "endSec": 29.317
      },
      {
        "text": "di",
        "startSec": 29.317,
        "endSec": 29.447
      },
      {
        "text": "langit",
        "startSec": 29.447,
        "endSec": 29.834
      },
      {
        "text": "adalah",
        "startSec": 29.834,
        "endSec": 30.222
      },
      {
        "text": "The",
        "startSec": 30.222,
        "endSec": 30.416
      },
      {
        "text": "Hobgoblin—musuh",
        "startSec": 30.416,
        "endSec": 31.321
      },
      {
        "text": "yang",
        "startSec": 31.321,
        "endSec": 31.579
      },
      {
        "text": "ia",
        "startSec": 31.579,
        "endSec": 31.708
      },
      {
        "text": "kira",
        "startSec": 31.708,
        "endSec": 31.967
      },
      {
        "text": "sudah",
        "startSec": 31.967,
        "endSec": 32.29
      },
      {
        "text": "tewas—dan",
        "startSec": 32.29,
        "endSec": 32.807
      },
      {
        "text": "kini",
        "startSec": 32.807,
        "endSec": 33.066
      },
      {
        "text": "langsung",
        "startSec": 33.066,
        "endSec": 33.583
      },
      {
        "text": "beraliansi",
        "startSec": 33.583,
        "endSec": 34.229
      },
      {
        "text": "dengan",
        "startSec": 34.229,
        "endSec": 34.617
      },
      {
        "text": "Absorbing",
        "startSec": 34.617,
        "endSec": 35.198
      },
      {
        "text": "Man!",
        "startSec": 35.198,
        "endSec": 35.599
      },
      {
        "text": "Terkepung",
        "startSec": 35.599,
        "endSec": 36.12
      },
      {
        "text": "dua",
        "startSec": 36.12,
        "endSec": 36.294
      },
      {
        "text": "penjahat",
        "startSec": 36.294,
        "endSec": 36.758
      },
      {
        "text": "kelas",
        "startSec": 36.758,
        "endSec": 37.048
      },
      {
        "text": "berat",
        "startSec": 37.048,
        "endSec": 37.337
      },
      {
        "text": "dalam",
        "startSec": 37.337,
        "endSec": 37.627
      },
      {
        "text": "kondisi",
        "startSec": 37.627,
        "endSec": 38.033
      },
      {
        "text": "cedera",
        "startSec": 38.033,
        "endSec": 38.38
      },
      {
        "text": "sambil",
        "startSec": 38.38,
        "endSec": 38.728
      },
      {
        "text": "menggendong",
        "startSec": 38.728,
        "endSec": 39.365
      },
      {
        "text": "Johnny",
        "startSec": 39.365,
        "endSec": 39.806
      },
      {
        "text": "para",
        "startSec": 39.806,
        "endSec": 40.037
      },
      {
        "text": "Beyonder",
        "startSec": 40.037,
        "endSec": 40.501
      },
      {
        "text": "akhirnya",
        "startSec": 40.501,
        "endSec": 40.964
      },
      {
        "text": "mengungkap",
        "startSec": 40.964,
        "endSec": 41.544
      },
      {
        "text": "taruhan",
        "startSec": 41.544,
        "endSec": 41.95
      },
      {
        "text": "aslinya",
        "startSec": 41.95,
        "endSec": 42.448
      },
      {
        "text": "jika",
        "startSec": 42.448,
        "endSec": 42.68
      },
      {
        "text": "Spider-Man",
        "startSec": 42.68,
        "endSec": 43.201
      },
      {
        "text": "gagal",
        "startSec": 43.201,
        "endSec": 43.491
      },
      {
        "text": "di",
        "startSec": 43.491,
        "endSec": 43.607
      },
      {
        "text": "ujian",
        "startSec": 43.607,
        "endSec": 43.896
      },
      {
        "text": "ini",
        "startSec": 43.896,
        "endSec": 44.163
      },
      {
        "text": "seluruh",
        "startSec": 44.163,
        "endSec": 44.569
      },
      {
        "text": "umat",
        "startSec": 44.569,
        "endSec": 44.8
      },
      {
        "text": "manusia",
        "startSec": 44.8,
        "endSec": 45.206
      },
      {
        "text": "akan",
        "startSec": 45.206,
        "endSec": 45.438
      },
      {
        "text": "dihapus",
        "startSec": 45.438,
        "endSec": 45.843
      },
      {
        "text": "total",
        "startSec": 45.843,
        "endSec": 46.133
      },
      {
        "text": "dari",
        "startSec": 46.133,
        "endSec": 46.365
      },
      {
        "text": "sejarah",
        "startSec": 46.365,
        "endSec": 46.77
      },
      {
        "text": "multiverse!",
        "startSec": 46.77,
        "endSec": 47.535
      },
      {
        "text": "Sanggup",
        "startSec": 47.535,
        "endSec": 47.941
      },
      {
        "text": "nggak",
        "startSec": 47.941,
        "endSec": 48.23
      },
      {
        "text": "Spidey",
        "startSec": 48.23,
        "endSec": 48.578
      },
      {
        "text": "lolos?",
        "startSec": 48.578,
        "endSec": 49.053
      },
      {
        "text": "Komen",
        "startSec": 49.053,
        "endSec": 49.343
      },
      {
        "text": "di",
        "startSec": 49.343,
        "endSec": 49.459
      },
      {
        "text": "bawah!",
        "startSec": 49.459,
        "endSec": 49.934
      }
    ]
  }
} as const;
