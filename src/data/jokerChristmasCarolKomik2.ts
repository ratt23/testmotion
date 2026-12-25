export type Komik2WordTiming = {
  readonly text: string;
  readonly startSec: number;
  readonly endSec: number;
};

export type Komik2Scene = {
  readonly id: number;
  readonly mode: "kenburns" | "scroll";
  readonly fromScale: number;
  readonly toScale: number;
  readonly images: readonly string[];
  readonly from: number;
  readonly duration: number;
};

export type JokerChristmasKomik2Config = {
  readonly id: string;
  readonly fps: number;
  readonly audioFile: string;
  readonly audioDurationSec: number;
  readonly totalFrames: number;
  readonly scenes: readonly Komik2Scene[];
  readonly words: readonly Komik2WordTiming[];
};

export const JOKER_CHRISTMAS_KOMIK2_DATA: JokerChristmasKomik2Config = {
  "id": "JokerChristmasCarolKomik2",
  "fps": 60,
  "audioFile": "vo-joker-christmas-master.mp3",
  "audioDurationSec": 81.711,
  "totalFrames": 4937,
  "scenes": [
    {
      "id": 1,
      "mode": "kenburns",
      "fromScale": 1.18,
      "toScale": 1,
      "images": [
        "joker-christmas/joker_scene_01_cover.jpg"
      ],
      "from": 0,
      "duration": 309
    },
    {
      "id": 2,
      "mode": "kenburns",
      "fromScale": 1,
      "toScale": 1.14,
      "images": [
        "joker-christmas/joker_scene_02_burning_toys.jpg"
      ],
      "from": 309,
      "duration": 490
    },
    {
      "id": 3,
      "mode": "kenburns",
      "fromScale": 1.16,
      "toScale": 1,
      "images": [
        "joker-christmas/joker_scene_03_ghost_sal_valestra.jpg"
      ],
      "from": 799,
      "duration": 530
    },
    {
      "id": 4,
      "mode": "scroll",
      "fromScale": 1,
      "toScale": 1,
      "images": [
        "joker-christmas/joker_scene_04_ghost_past_mr_freeze.jpg",
        "joker-christmas/joker_scene_05_childhood_wagon.jpg"
      ],
      "from": 1329,
      "duration": 738
    },
    {
      "id": 5,
      "mode": "scroll",
      "fromScale": 1,
      "toScale": 1,
      "images": [
        "joker-christmas/joker_scene_06_ghost_present_harley.jpg",
        "joker-christmas/joker_scene_07_justice_league_sleigh.jpg"
      ],
      "from": 2067,
      "duration": 758
    },
    {
      "id": 6,
      "mode": "scroll",
      "fromScale": 1,
      "toScale": 1,
      "images": [
        "joker-christmas/joker_scene_08_ghost_future_phantasm.jpg",
        "joker-christmas/joker_scene_09_villains_party.jpg",
        "joker-christmas/joker_scene_10_grave_nightmare.jpg"
      ],
      "from": 2825,
      "duration": 782
    },
    {
      "id": 7,
      "mode": "kenburns",
      "fromScale": 1.18,
      "toScale": 1.02,
      "images": [
        "joker-christmas/joker_scene_11_batman_punch_twist.jpg"
      ],
      "from": 3607,
      "duration": 740
    },
    {
      "id": 8,
      "mode": "kenburns",
      "fromScale": 1,
      "toScale": 1.12,
      "images": [
        "joker-christmas/joker_scene_12_ending_batmobile.jpg"
      ],
      "from": 4347,
      "duration": 590
    }
  ],
  "words": [
    {
      "text": "DC",
      "startSec": 0.067,
      "endSec": 0.22
    },
    {
      "text": "just",
      "startSec": 0.22,
      "endSec": 0.527
    },
    {
      "text": "gave",
      "startSec": 0.527,
      "endSec": 0.834
    },
    {
      "text": "The",
      "startSec": 0.834,
      "endSec": 1.064
    },
    {
      "text": "Joker",
      "startSec": 1.064,
      "endSec": 1.447
    },
    {
      "text": "his",
      "startSec": 1.447,
      "endSec": 1.677
    },
    {
      "text": "own",
      "startSec": 1.677,
      "endSec": 1.907
    },
    {
      "text": "Christmas",
      "startSec": 1.907,
      "endSec": 2.597
    },
    {
      "text": "Carol",
      "startSec": 2.597,
      "endSec": 3.225
    },
    {
      "text": "and",
      "startSec": 3.225,
      "endSec": 3.455
    },
    {
      "text": "the",
      "startSec": 3.455,
      "endSec": 3.685
    },
    {
      "text": "ending",
      "startSec": 3.685,
      "endSec": 4.145
    },
    {
      "text": "is",
      "startSec": 4.145,
      "endSec": 4.298
    },
    {
      "text": "pure",
      "startSec": 4.298,
      "endSec": 4.605
    },
    {
      "text": "evil",
      "startSec": 4.605,
      "endSec": 5.157
    },
    {
      "text": "On",
      "startSec": 5.157,
      "endSec": 5.279
    },
    {
      "text": "Christmas",
      "startSec": 5.279,
      "endSec": 5.827
    },
    {
      "text": "Eve",
      "startSec": 5.827,
      "endSec": 6.107
    },
    {
      "text": "Joker",
      "startSec": 6.107,
      "endSec": 6.411
    },
    {
      "text": "steals",
      "startSec": 6.411,
      "endSec": 6.777
    },
    {
      "text": "every",
      "startSec": 6.777,
      "endSec": 7.081
    },
    {
      "text": "toy",
      "startSec": 7.081,
      "endSec": 7.264
    },
    {
      "text": "meant",
      "startSec": 7.264,
      "endSec": 7.568
    },
    {
      "text": "for",
      "startSec": 7.568,
      "endSec": 7.751
    },
    {
      "text": "Gotham's",
      "startSec": 7.751,
      "endSec": 8.177
    },
    {
      "text": "orphans",
      "startSec": 8.177,
      "endSec": 8.701
    },
    {
      "text": "locks",
      "startSec": 8.701,
      "endSec": 9.006
    },
    {
      "text": "himself",
      "startSec": 9.006,
      "endSec": 9.432
    },
    {
      "text": "in",
      "startSec": 9.432,
      "endSec": 9.554
    },
    {
      "text": "his",
      "startSec": 9.554,
      "endSec": 9.736
    },
    {
      "text": "dead",
      "startSec": 9.736,
      "endSec": 9.98
    },
    {
      "text": "mob",
      "startSec": 9.98,
      "endSec": 10.163
    },
    {
      "text": "boss's",
      "startSec": 10.163,
      "endSec": 10.467
    },
    {
      "text": "mansion",
      "startSec": 10.467,
      "endSec": 10.991
    },
    {
      "text": "and",
      "startSec": 10.991,
      "endSec": 11.173
    },
    {
      "text": "torches",
      "startSec": 11.173,
      "endSec": 11.6
    },
    {
      "text": "them",
      "startSec": 11.6,
      "endSec": 11.843
    },
    {
      "text": "all",
      "startSec": 11.843,
      "endSec": 12.026
    },
    {
      "text": "with",
      "startSec": 12.026,
      "endSec": 12.27
    },
    {
      "text": "a",
      "startSec": 12.27,
      "endSec": 12.391
    },
    {
      "text": "flamethrower",
      "startSec": 12.391,
      "endSec": 13.317
    },
    {
      "text": "Suddenly",
      "startSec": 13.317,
      "endSec": 13.916
    },
    {
      "text": "the",
      "startSec": 13.916,
      "endSec": 14.104
    },
    {
      "text": "ghost",
      "startSec": 14.104,
      "endSec": 14.416
    },
    {
      "text": "of",
      "startSec": 14.416,
      "endSec": 14.541
    },
    {
      "text": "his",
      "startSec": 14.541,
      "endSec": 14.728
    },
    {
      "text": "murdered",
      "startSec": 14.728,
      "endSec": 15.227
    },
    {
      "text": "former",
      "startSec": 15.227,
      "endSec": 15.602
    },
    {
      "text": "boss",
      "startSec": 15.602,
      "endSec": 15.952
    },
    {
      "text": "Sal",
      "startSec": 15.952,
      "endSec": 16.139
    },
    {
      "text": "Valestra",
      "startSec": 16.139,
      "endSec": 16.738
    },
    {
      "text": "drags",
      "startSec": 16.738,
      "endSec": 17.05
    },
    {
      "text": "himself",
      "startSec": 17.05,
      "endSec": 17.487
    },
    {
      "text": "out",
      "startSec": 17.487,
      "endSec": 17.675
    },
    {
      "text": "of",
      "startSec": 17.675,
      "endSec": 17.799
    },
    {
      "text": "a",
      "startSec": 17.799,
      "endSec": 17.924
    },
    {
      "text": "painting",
      "startSec": 17.924,
      "endSec": 18.424
    },
    {
      "text": "in",
      "startSec": 18.424,
      "endSec": 18.549
    },
    {
      "text": "chains",
      "startSec": 18.549,
      "endSec": 19.023
    },
    {
      "text": "warning",
      "startSec": 19.023,
      "endSec": 19.46
    },
    {
      "text": "Joker",
      "startSec": 19.46,
      "endSec": 19.772
    },
    {
      "text": "that",
      "startSec": 19.772,
      "endSec": 20.022
    },
    {
      "text": "three",
      "startSec": 20.022,
      "endSec": 20.334
    },
    {
      "text": "spirits",
      "startSec": 20.334,
      "endSec": 20.771
    },
    {
      "text": "are",
      "startSec": 20.771,
      "endSec": 20.958
    },
    {
      "text": "coming",
      "startSec": 20.958,
      "endSec": 21.333
    },
    {
      "text": "for",
      "startSec": 21.333,
      "endSec": 21.52
    },
    {
      "text": "payback",
      "startSec": 21.52,
      "endSec": 22.157
    },
    {
      "text": "First",
      "startSec": 22.157,
      "endSec": 22.609
    },
    {
      "text": "the",
      "startSec": 22.609,
      "endSec": 22.814
    },
    {
      "text": "Ghost",
      "startSec": 22.814,
      "endSec": 23.157
    },
    {
      "text": "of",
      "startSec": 23.157,
      "endSec": 23.294
    },
    {
      "text": "Christmas",
      "startSec": 23.294,
      "endSec": 23.91
    },
    {
      "text": "Past",
      "startSec": 23.91,
      "endSec": 24.403
    },
    {
      "text": "Mr",
      "startSec": 24.403,
      "endSec": 24.759
    },
    {
      "text": "Freeze",
      "startSec": 24.759,
      "endSec": 25.39
    },
    {
      "text": "He",
      "startSec": 25.39,
      "endSec": 25.526
    },
    {
      "text": "forces",
      "startSec": 25.526,
      "endSec": 25.937
    },
    {
      "text": "Joker",
      "startSec": 25.937,
      "endSec": 26.28
    },
    {
      "text": "to",
      "startSec": 26.28,
      "endSec": 26.417
    },
    {
      "text": "relive",
      "startSec": 26.417,
      "endSec": 26.828
    },
    {
      "text": "his",
      "startSec": 26.828,
      "endSec": 27.033
    },
    {
      "text": "darkest",
      "startSec": 27.033,
      "endSec": 27.513
    },
    {
      "text": "memories",
      "startSec": 27.513,
      "endSec": 28.17
    },
    {
      "text": "including",
      "startSec": 28.17,
      "endSec": 28.786
    },
    {
      "text": "his",
      "startSec": 28.786,
      "endSec": 28.992
    },
    {
      "text": "abusive",
      "startSec": 28.992,
      "endSec": 29.471
    },
    {
      "text": "father",
      "startSec": 29.471,
      "endSec": 29.882
    },
    {
      "text": "smashing",
      "startSec": 29.882,
      "endSec": 30.43
    },
    {
      "text": "his",
      "startSec": 30.43,
      "endSec": 30.636
    },
    {
      "text": "favorite",
      "startSec": 30.636,
      "endSec": 31.183
    },
    {
      "text": "red",
      "startSec": 31.183,
      "endSec": 31.389
    },
    {
      "text": "wagon",
      "startSec": 31.389,
      "endSec": 31.731
    },
    {
      "text": "as",
      "startSec": 31.731,
      "endSec": 31.868
    },
    {
      "text": "a",
      "startSec": 31.868,
      "endSec": 32.005
    },
    {
      "text": "kid",
      "startSec": 32.005,
      "endSec": 32.32
    },
    {
      "text": "and",
      "startSec": 32.32,
      "endSec": 32.526
    },
    {
      "text": "every",
      "startSec": 32.526,
      "endSec": 32.868
    },
    {
      "text": "person",
      "startSec": 32.868,
      "endSec": 33.279
    },
    {
      "text": "he",
      "startSec": 33.279,
      "endSec": 33.416
    },
    {
      "text": "ever",
      "startSec": 33.416,
      "endSec": 33.69
    },
    {
      "text": "betrayed",
      "startSec": 33.69,
      "endSec": 34.457
    },
    {
      "text": "Next",
      "startSec": 34.457,
      "endSec": 34.804
    },
    {
      "text": "the",
      "startSec": 34.804,
      "endSec": 34.991
    },
    {
      "text": "Ghost",
      "startSec": 34.991,
      "endSec": 35.301
    },
    {
      "text": "of",
      "startSec": 35.301,
      "endSec": 35.425
    },
    {
      "text": "Christmas",
      "startSec": 35.425,
      "endSec": 35.983
    },
    {
      "text": "Present",
      "startSec": 35.983,
      "endSec": 36.517
    },
    {
      "text": "Harley",
      "startSec": 36.517,
      "endSec": 36.889
    },
    {
      "text": "Quinn",
      "startSec": 36.889,
      "endSec": 37.398
    },
    {
      "text": "She",
      "startSec": 37.398,
      "endSec": 37.584
    },
    {
      "text": "shows",
      "startSec": 37.584,
      "endSec": 37.894
    },
    {
      "text": "him",
      "startSec": 37.894,
      "endSec": 38.08
    },
    {
      "text": "that",
      "startSec": 38.08,
      "endSec": 38.329
    },
    {
      "text": "Batman",
      "startSec": 38.329,
      "endSec": 38.701
    },
    {
      "text": "already",
      "startSec": 38.701,
      "endSec": 39.135
    },
    {
      "text": "cured",
      "startSec": 39.135,
      "endSec": 39.445
    },
    {
      "text": "his",
      "startSec": 39.445,
      "endSec": 39.632
    },
    {
      "text": "victims",
      "startSec": 39.632,
      "endSec": 40.264
    },
    {
      "text": "and",
      "startSec": 40.264,
      "endSec": 40.451
    },
    {
      "text": "when",
      "startSec": 40.451,
      "endSec": 40.699
    },
    {
      "text": "Joker",
      "startSec": 40.699,
      "endSec": 41.009
    },
    {
      "text": "gloats",
      "startSec": 41.009,
      "endSec": 41.381
    },
    {
      "text": "that",
      "startSec": 41.381,
      "endSec": 41.629
    },
    {
      "text": "the",
      "startSec": 41.629,
      "endSec": 41.816
    },
    {
      "text": "orphans",
      "startSec": 41.816,
      "endSec": 42.25
    },
    {
      "text": "got",
      "startSec": 42.25,
      "endSec": 42.436
    },
    {
      "text": "nothing",
      "startSec": 42.436,
      "endSec": 42.97
    },
    {
      "text": "Superman",
      "startSec": 42.97,
      "endSec": 43.466
    },
    {
      "text": "and",
      "startSec": 43.466,
      "endSec": 43.652
    },
    {
      "text": "the",
      "startSec": 43.652,
      "endSec": 43.838
    },
    {
      "text": "entire",
      "startSec": 43.838,
      "endSec": 44.211
    },
    {
      "text": "Justice",
      "startSec": 44.211,
      "endSec": 44.645
    },
    {
      "text": "League",
      "startSec": 44.645,
      "endSec": 45.017
    },
    {
      "text": "swoop",
      "startSec": 45.017,
      "endSec": 45.327
    },
    {
      "text": "in",
      "startSec": 45.327,
      "endSec": 45.451
    },
    {
      "text": "with",
      "startSec": 45.451,
      "endSec": 45.7
    },
    {
      "text": "a",
      "startSec": 45.7,
      "endSec": 45.824
    },
    {
      "text": "giant",
      "startSec": 45.824,
      "endSec": 46.134
    },
    {
      "text": "sleigh",
      "startSec": 46.134,
      "endSec": 46.506
    },
    {
      "text": "of",
      "startSec": 46.506,
      "endSec": 46.63
    },
    {
      "text": "toys",
      "startSec": 46.63,
      "endSec": 47.077
    },
    {
      "text": "Finally",
      "startSec": 47.077,
      "endSec": 47.602
    },
    {
      "text": "the",
      "startSec": 47.602,
      "endSec": 47.785
    },
    {
      "text": "Ghost",
      "startSec": 47.785,
      "endSec": 48.09
    },
    {
      "text": "of",
      "startSec": 48.09,
      "endSec": 48.213
    },
    {
      "text": "Christmas",
      "startSec": 48.213,
      "endSec": 48.762
    },
    {
      "text": "Future",
      "startSec": 48.762,
      "endSec": 49.324
    },
    {
      "text": "The",
      "startSec": 49.324,
      "endSec": 49.507
    },
    {
      "text": "Phantasm",
      "startSec": 49.507,
      "endSec": 50.19
    },
    {
      "text": "It",
      "startSec": 50.19,
      "endSec": 50.313
    },
    {
      "text": "shows",
      "startSec": 50.313,
      "endSec": 50.618
    },
    {
      "text": "Gotham's",
      "startSec": 50.618,
      "endSec": 51.045
    },
    {
      "text": "villains",
      "startSec": 51.045,
      "endSec": 51.534
    },
    {
      "text": "throwing",
      "startSec": 51.534,
      "endSec": 52.022
    },
    {
      "text": "a",
      "startSec": 52.022,
      "endSec": 52.144
    },
    {
      "text": "party",
      "startSec": 52.144,
      "endSec": 52.449
    },
    {
      "text": "to",
      "startSec": 52.449,
      "endSec": 52.571
    },
    {
      "text": "celebrate",
      "startSec": 52.571,
      "endSec": 53.121
    },
    {
      "text": "Joker's",
      "startSec": 53.121,
      "endSec": 53.487
    },
    {
      "text": "death",
      "startSec": 53.487,
      "endSec": 53.89
    },
    {
      "text": "Harley",
      "startSec": 53.89,
      "endSec": 54.256
    },
    {
      "text": "laughing",
      "startSec": 54.256,
      "endSec": 54.745
    },
    {
      "text": "at",
      "startSec": 54.745,
      "endSec": 54.867
    },
    {
      "text": "his",
      "startSec": 54.867,
      "endSec": 55.05
    },
    {
      "text": "grave",
      "startSec": 55.05,
      "endSec": 55.551
    },
    {
      "text": "and",
      "startSec": 55.551,
      "endSec": 55.734
    },
    {
      "text": "the",
      "startSec": 55.734,
      "endSec": 55.917
    },
    {
      "text": "tombstone",
      "startSec": 55.917,
      "endSec": 56.466
    },
    {
      "text": "says",
      "startSec": 56.466,
      "endSec": 56.71
    },
    {
      "text": "he",
      "startSec": 56.71,
      "endSec": 56.833
    },
    {
      "text": "dies",
      "startSec": 56.833,
      "endSec": 57.077
    },
    {
      "text": "TONIGHT",
      "startSec": 57.077,
      "endSec": 57.602
    },
    {
      "text": "before",
      "startSec": 57.602,
      "endSec": 57.968
    },
    {
      "text": "vines",
      "startSec": 57.968,
      "endSec": 58.273
    },
    {
      "text": "drag",
      "startSec": 58.273,
      "endSec": 58.518
    },
    {
      "text": "him",
      "startSec": 58.518,
      "endSec": 58.701
    },
    {
      "text": "straight",
      "startSec": 58.701,
      "endSec": 59.189
    },
    {
      "text": "into",
      "startSec": 59.189,
      "endSec": 59.433
    },
    {
      "text": "his",
      "startSec": 59.433,
      "endSec": 59.616
    },
    {
      "text": "grave",
      "startSec": 59.616,
      "endSec": 60.117
    },
    {
      "text": "Joker",
      "startSec": 60.117,
      "endSec": 60.442
    },
    {
      "text": "wakes",
      "startSec": 60.442,
      "endSec": 60.767
    },
    {
      "text": "up",
      "startSec": 60.767,
      "endSec": 60.897
    },
    {
      "text": "screaming",
      "startSec": 60.897,
      "endSec": 61.482
    },
    {
      "text": "in",
      "startSec": 61.482,
      "endSec": 61.612
    },
    {
      "text": "the",
      "startSec": 61.612,
      "endSec": 61.807
    },
    {
      "text": "snow",
      "startSec": 61.807,
      "endSec": 62.171
    },
    {
      "text": "right",
      "startSec": 62.171,
      "endSec": 62.497
    },
    {
      "text": "before",
      "startSec": 62.497,
      "endSec": 62.887
    },
    {
      "text": "Batman",
      "startSec": 62.887,
      "endSec": 63.277
    },
    {
      "text": "decks",
      "startSec": 63.277,
      "endSec": 63.602
    },
    {
      "text": "him",
      "startSec": 63.602,
      "endSec": 63.797
    },
    {
      "text": "in",
      "startSec": 63.797,
      "endSec": 63.927
    },
    {
      "text": "the",
      "startSec": 63.927,
      "endSec": 64.122
    },
    {
      "text": "face",
      "startSec": 64.122,
      "endSec": 64.59
    },
    {
      "text": "Turns",
      "startSec": 64.59,
      "endSec": 64.915
    },
    {
      "text": "out",
      "startSec": 64.915,
      "endSec": 65.11
    },
    {
      "text": "there",
      "startSec": 65.11,
      "endSec": 65.435
    },
    {
      "text": "were",
      "startSec": 65.435,
      "endSec": 65.695
    },
    {
      "text": "no",
      "startSec": 65.695,
      "endSec": 65.825
    },
    {
      "text": "ghosts",
      "startSec": 65.825,
      "endSec": 66.424
    },
    {
      "text": "The",
      "startSec": 66.424,
      "endSec": 66.619
    },
    {
      "text": "toxic",
      "startSec": 66.619,
      "endSec": 66.944
    },
    {
      "text": "fumes",
      "startSec": 66.944,
      "endSec": 67.269
    },
    {
      "text": "from",
      "startSec": 67.269,
      "endSec": 67.529
    },
    {
      "text": "burning",
      "startSec": 67.529,
      "endSec": 67.984
    },
    {
      "text": "plastic",
      "startSec": 67.984,
      "endSec": 68.439
    },
    {
      "text": "toys",
      "startSec": 68.439,
      "endSec": 68.699
    },
    {
      "text": "almost",
      "startSec": 68.699,
      "endSec": 69.089
    },
    {
      "text": "killed",
      "startSec": 69.089,
      "endSec": 69.479
    },
    {
      "text": "him",
      "startSec": 69.479,
      "endSec": 69.778
    },
    {
      "text": "and",
      "startSec": 69.778,
      "endSec": 69.973
    },
    {
      "text": "Batman",
      "startSec": 69.973,
      "endSec": 70.363
    },
    {
      "text": "had",
      "startSec": 70.363,
      "endSec": 70.559
    },
    {
      "text": "to",
      "startSec": 70.559,
      "endSec": 70.689
    },
    {
      "text": "pull",
      "startSec": 70.689,
      "endSec": 70.949
    },
    {
      "text": "him",
      "startSec": 70.949,
      "endSec": 71.144
    },
    {
      "text": "out",
      "startSec": 71.144,
      "endSec": 71.339
    },
    {
      "text": "and",
      "startSec": 71.339,
      "endSec": 71.534
    },
    {
      "text": "save",
      "startSec": 71.534,
      "endSec": 71.794
    },
    {
      "text": "his",
      "startSec": 71.794,
      "endSec": 71.989
    },
    {
      "text": "life",
      "startSec": 71.989,
      "endSec": 72.457
    },
    {
      "text": "Did",
      "startSec": 72.457,
      "endSec": 72.629
    },
    {
      "text": "Joker",
      "startSec": 72.629,
      "endSec": 72.917
    },
    {
      "text": "learn",
      "startSec": 72.917,
      "endSec": 73.204
    },
    {
      "text": "his",
      "startSec": 73.204,
      "endSec": 73.377
    },
    {
      "text": "lesson?",
      "startSec": 73.377,
      "endSec": 73.906
    },
    {
      "text": "Not",
      "startSec": 73.906,
      "endSec": 74.078
    },
    {
      "text": "a",
      "startSec": 74.078,
      "endSec": 74.193
    },
    {
      "text": "chance",
      "startSec": 74.193,
      "endSec": 74.722
    },
    {
      "text": "To",
      "startSec": 74.722,
      "endSec": 74.837
    },
    {
      "text": "him",
      "startSec": 74.837,
      "endSec": 75.102
    },
    {
      "text": "surviving",
      "startSec": 75.102,
      "endSec": 75.619
    },
    {
      "text": "the",
      "startSec": 75.619,
      "endSec": 75.792
    },
    {
      "text": "night",
      "startSec": 75.792,
      "endSec": 76.079
    },
    {
      "text": "is",
      "startSec": 76.079,
      "endSec": 76.194
    },
    {
      "text": "the",
      "startSec": 76.194,
      "endSec": 76.367
    },
    {
      "text": "best",
      "startSec": 76.367,
      "endSec": 76.597
    },
    {
      "text": "Christmas",
      "startSec": 76.597,
      "endSec": 77.114
    },
    {
      "text": "gift",
      "startSec": 77.114,
      "endSec": 77.344
    },
    {
      "text": "ever",
      "startSec": 77.344,
      "endSec": 77.666
    },
    {
      "text": "more",
      "startSec": 77.666,
      "endSec": 77.896
    },
    {
      "text": "years",
      "startSec": 77.896,
      "endSec": 78.184
    },
    {
      "text": "to",
      "startSec": 78.184,
      "endSec": 78.299
    },
    {
      "text": "terrorize",
      "startSec": 78.299,
      "endSec": 78.816
    },
    {
      "text": "Gotham",
      "startSec": 78.816,
      "endSec": 79.345
    },
    {
      "text": "Follow",
      "startSec": 79.345,
      "endSec": 79.69
    },
    {
      "text": "for",
      "startSec": 79.69,
      "endSec": 79.863
    },
    {
      "text": "more",
      "startSec": 79.863,
      "endSec": 80.093
    },
    {
      "text": "comic",
      "startSec": 80.093,
      "endSec": 80.38
    },
    {
      "text": "stories!",
      "startSec": 80.38,
      "endSec": 80.967
    }
  ]
} as const;
