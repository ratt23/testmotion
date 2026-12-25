export interface ShangChiLandscapeSegment {
  type: "clip" | "infographic";
  sectionId: string;
  infoKind?: string;
  clipFile: string;
  fromFrame: number;
  durationInFrames: number;
  zoomDir?: "in" | "out";
  panDir?: "left" | "right" | "center";
  ringTransition?: boolean;
}

export interface ShangChiPortraitSegment {
  type: "clip" | "infographic";
  infoKind?: string;
  clipFile: string;
  fromFrame: number;
  durationInFrames: number;
  panFrom?: number;
  panTo?: number;
  ringTransition?: boolean;
}

export interface SubtitleChunk {
  text: string;
  startSec: number;
  endSec: number;
}

export interface WordTiming {
  text: string;
  startSec: number;
  endSec: number;
}

export interface ChapterSection {
  id: string;
  chapterLabel: string;
  chapterTitle: string;
  startSec: number;
  endSec: number;
  durationSec: number;
}

export const SHANG_CHI_LANDSCAPE_DATA = {
  "id": "ShangChiSecretWarsLandscape",
  "fps": 30,
  "audioFile": "shang-chi-secret-wars/vo-landscape.mp3",
  "audioDurationSec": 715.572,
  "totalFrames": 21503,
  "hickmanStartSec": 474.93,
  "sections": [
    {
      "id": "sec1_hook",
      "chapterLabel": "BAGIAN 1 • HOOK",
      "chapterTitle": "Shang-Chi Benar-Benar Gugur?",
      "startSec": 0.287,
      "endSec": 84.898,
      "durationSec": 84.611
    },
    {
      "id": "sec2_incursion",
      "chapterLabel": "BAGIAN 2 • BABAK KETIGA DOOMSDAY",
      "chapterTitle": "Usaha Terakhir Menahan Incursion",
      "startSec": 85.499,
      "endSec": 199.863,
      "durationSec": 114.364
    },
    {
      "id": "sec3_battleworld",
      "chapterLabel": "BAGIAN 3 • BUKTI PROMOSI MARVEL",
      "chapterTitle": "Lokasi Resmi: Battleworld",
      "startSec": 200.464,
      "endSec": 299.886,
      "durationSec": 99.422
    },
    {
      "id": "sec4_beacon",
      "chapterLabel": "BAGIAN 4 • MISTERI TEN RINGS",
      "chapterTitle": "Sinyal Beacon yang Belum Terjawab",
      "startSec": 300.487,
      "endSec": 421.303,
      "durationSec": 120.816
    },
    {
      "id": "sec5_comic",
      "chapterLabel": "BAGIAN 5 • MCU VS KOMIK MARVEL",
      "chapterTitle": "Cincin Makluan & Kloning Kosmik",
      "startSec": 421.904,
      "endSec": 517.46,
      "durationSec": 95.556
    },
    {
      "id": "sec6_kunlun",
      "chapterLabel": "BAGIAN 6 • PREDIKSI SECRET WARS",
      "chapterTitle": "Komik Master of Kung Fu & K'un-Lun",
      "startSec": 518.06,
      "endSec": 637.309,
      "durationSec": 119.249
    },
    {
      "id": "sec7_outro",
      "chapterLabel": "BAGIAN 7 • KESIMPULAN",
      "chapterTitle": "Sekutu Doom atau Pemberontak?",
      "startSec": 637.91,
      "endSec": 716.095,
      "durationSec": 78.184
    }
  ],
  "segments": [
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 9,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 135,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 261,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 387,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_13.mp4",
      "fromFrame": 513,
      "durationInFrames": 105,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec1_hook",
      "infoKind": "detective_status",
      "clipFile": "shang-chi-secret-wars/clip_08.mp4",
      "fromFrame": 618,
      "durationInFrames": 360,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 978,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 1104,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 1230,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 1356,
      "durationInFrames": 74,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec1_hook",
      "infoKind": "kinetic_quote_tidak_ada",
      "clipFile": "shang-chi-secret-wars/clip_13.mp4",
      "fromFrame": 1430,
      "durationInFrames": 78,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_08.mp4",
      "fromFrame": 1508,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 1634,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 1760,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 1886,
      "durationInFrames": 102,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec1_hook",
      "infoKind": "roadmap_overview",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 1989,
      "durationInFrames": 330,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_13.mp4",
      "fromFrame": 2319,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec1_hook",
      "clipFile": "shang-chi-secret-wars/clip_08.mp4",
      "fromFrame": 2445,
      "durationInFrames": 102,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_13.mp4",
      "fromFrame": 2565,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_14.mp4",
      "fromFrame": 2691,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 2817,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_08.mp4",
      "fromFrame": 2943,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_09.mp4",
      "fromFrame": 3069,
      "durationInFrames": 45,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec2_incursion",
      "infoKind": "incursion_planets",
      "clipFile": "shang-chi-secret-wars/clip_12.mp4",
      "fromFrame": 3114,
      "durationInFrames": 390,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 3504,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_13.mp4",
      "fromFrame": 3630,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_14.mp4",
      "fromFrame": 3756,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 3882,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_08.mp4",
      "fromFrame": 4008,
      "durationInFrames": 67,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec2_incursion",
      "infoKind": "four_heroes_lineup",
      "clipFile": "shang-chi-secret-wars/clip_09.mp4",
      "fromFrame": 4075,
      "durationInFrames": 420,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_12.mp4",
      "fromFrame": 4495,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 4621,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_13.mp4",
      "fromFrame": 4747,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_14.mp4",
      "fromFrame": 4873,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 4999,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_08.mp4",
      "fromFrame": 5125,
      "durationInFrames": 117,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec2_incursion",
      "infoKind": "cover_secret_wars_full",
      "clipFile": "shang-chi-secret-wars/clip_09.mp4",
      "fromFrame": 5241,
      "durationInFrames": 225,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_12.mp4",
      "fromFrame": 5466,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 5592,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_13.mp4",
      "fromFrame": 5718,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_14.mp4",
      "fromFrame": 5844,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec2_incursion",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 5970,
      "durationInFrames": 26,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 6014,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 6140,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_14.mp4",
      "fromFrame": 6266,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_02.mp4",
      "fromFrame": 6392,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_03.mp4",
      "fromFrame": 6518,
      "durationInFrames": 33,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec3_battleworld",
      "infoKind": "battleworld_ig",
      "clipFile": "shang-chi-secret-wars/clip_12.mp4",
      "fromFrame": 6551,
      "durationInFrames": 420,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 6971,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 7097,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_14.mp4",
      "fromFrame": 7223,
      "durationInFrames": 103,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec3_battleworld",
      "infoKind": "kinetic_quote_doom",
      "clipFile": "shang-chi-secret-wars/clip_02.mp4",
      "fromFrame": 7326,
      "durationInFrames": 78,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_03.mp4",
      "fromFrame": 7404,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_12.mp4",
      "fromFrame": 7530,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 7656,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 7782,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_14.mp4",
      "fromFrame": 7908,
      "durationInFrames": 15,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec3_battleworld",
      "infoKind": "scrolling_timeline",
      "clipFile": "shang-chi-secret-wars/clip_02.mp4",
      "fromFrame": 7923,
      "durationInFrames": 390,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_03.mp4",
      "fromFrame": 8313,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_12.mp4",
      "fromFrame": 8439,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 8565,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 8691,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_14.mp4",
      "fromFrame": 8817,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec3_battleworld",
      "clipFile": "shang-chi-secret-wars/clip_02.mp4",
      "fromFrame": 8943,
      "durationInFrames": 54,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_15.mp4",
      "fromFrame": 9015,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_16.mp4",
      "fromFrame": 9141,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 9267,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_02.mp4",
      "fromFrame": 9393,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 9519,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_09.mp4",
      "fromFrame": 9645,
      "durationInFrames": 22,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec4_beacon",
      "infoKind": "freeze_beacon_detail",
      "clipFile": "shang-chi-secret-wars/clip_15.mp4",
      "fromFrame": 9667,
      "durationInFrames": 240,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_16.mp4",
      "fromFrame": 9907,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_15.mp4",
      "fromFrame": 10033,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_16.mp4",
      "fromFrame": 10159,
      "durationInFrames": 88,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec4_beacon",
      "infoKind": "beacon_3facts",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 10247,
      "durationInFrames": 420,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_02.mp4",
      "fromFrame": 10667,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 10793,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_09.mp4",
      "fromFrame": 10919,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_15.mp4",
      "fromFrame": 11045,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_16.mp4",
      "fromFrame": 11171,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_15.mp4",
      "fromFrame": 11297,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_16.mp4",
      "fromFrame": 11423,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 11549,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_02.mp4",
      "fromFrame": 11675,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 11801,
      "durationInFrames": 41,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec4_beacon",
      "infoKind": "quantum_bands_link",
      "clipFile": "shang-chi-secret-wars/clip_09.mp4",
      "fromFrame": 11842,
      "durationInFrames": 390,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_15.mp4",
      "fromFrame": 12232,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_16.mp4",
      "fromFrame": 12358,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_15.mp4",
      "fromFrame": 12484,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec4_beacon",
      "clipFile": "shang-chi-secret-wars/clip_16.mp4",
      "fromFrame": 12610,
      "durationInFrames": 29,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 12657,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_03.mp4",
      "fromFrame": 12783,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_04.mp4",
      "fromFrame": 12909,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_05.mp4",
      "fromFrame": 13035,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 13161,
      "durationInFrames": 15,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec5_comic",
      "infoKind": "split_film_vs_comic",
      "clipFile": "shang-chi-secret-wars/clip_08.mp4",
      "fromFrame": 13173,
      "durationInFrames": 420,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_09.mp4",
      "fromFrame": 13593,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 13719,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_03.mp4",
      "fromFrame": 13845,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_04.mp4",
      "fromFrame": 13971,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_05.mp4",
      "fromFrame": 14097,
      "durationInFrames": 108,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec5_comic",
      "infoKind": "cover_time_runs_out_full",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 14205,
      "durationInFrames": 255,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_08.mp4",
      "fromFrame": 14460,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_09.mp4",
      "fromFrame": 14586,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 14712,
      "durationInFrames": 124,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec5_comic",
      "infoKind": "mcu_vs_comic",
      "clipFile": "shang-chi-secret-wars/clip_03.mp4",
      "fromFrame": 14836,
      "durationInFrames": 390,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_04.mp4",
      "fromFrame": 15226,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_05.mp4",
      "fromFrame": 15352,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec5_comic",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 15478,
      "durationInFrames": 46,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_06.mp4",
      "fromFrame": 15542,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_02.mp4",
      "fromFrame": 15668,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_03.mp4",
      "fromFrame": 15794,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 15920,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 16046,
      "durationInFrames": 68,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec6_kunlun",
      "infoKind": "cover_master_kung_fu_full",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 16114,
      "durationInFrames": 270,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_08.mp4",
      "fromFrame": 16384,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_06.mp4",
      "fromFrame": 16510,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_02.mp4",
      "fromFrame": 16636,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_03.mp4",
      "fromFrame": 16762,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 16888,
      "durationInFrames": 15,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec6_kunlun",
      "infoKind": "kunlun_scroll",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 16901,
      "durationInFrames": 390,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 17291,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_08.mp4",
      "fromFrame": 17417,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_06.mp4",
      "fromFrame": 17543,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_02.mp4",
      "fromFrame": 17669,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_03.mp4",
      "fromFrame": 17795,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 17921,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 18047,
      "durationInFrames": 70,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec6_kunlun",
      "infoKind": "wenwu_rebellion",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 18118,
      "durationInFrames": 390,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_08.mp4",
      "fromFrame": 18508,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_06.mp4",
      "fromFrame": 18634,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_02.mp4",
      "fromFrame": 18760,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_03.mp4",
      "fromFrame": 18886,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec6_kunlun",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 19012,
      "durationInFrames": 108,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec7_outro",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 19137,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec7_outro",
      "clipFile": "shang-chi-secret-wars/clip_15.mp4",
      "fromFrame": 19263,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec7_outro",
      "clipFile": "shang-chi-secret-wars/clip_13.mp4",
      "fromFrame": 19389,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec7_outro",
      "clipFile": "shang-chi-secret-wars/clip_14.mp4",
      "fromFrame": 19515,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec7_outro",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 19641,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec7_outro",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 19767,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec7_outro",
      "clipFile": "shang-chi-secret-wars/clip_15.mp4",
      "fromFrame": 19893,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec7_outro",
      "clipFile": "shang-chi-secret-wars/clip_13.mp4",
      "fromFrame": 20019,
      "durationInFrames": 126,
      "zoomDir": "out",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec7_outro",
      "clipFile": "shang-chi-secret-wars/clip_14.mp4",
      "fromFrame": 20145,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "right",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec7_outro",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 20271,
      "durationInFrames": 39,
      "zoomDir": "out",
      "panDir": "center",
      "ringTransition": false
    },
    {
      "type": "infographic",
      "sectionId": "sec7_outro",
      "infoKind": "outro_debate",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 20310,
      "durationInFrames": 1020,
      "ringTransition": true
    },
    {
      "type": "clip",
      "sectionId": "sec7_outro",
      "clipFile": "shang-chi-secret-wars/clip_15.mp4",
      "fromFrame": 21330,
      "durationInFrames": 126,
      "zoomDir": "in",
      "panDir": "left",
      "ringTransition": false
    },
    {
      "type": "clip",
      "sectionId": "sec7_outro",
      "clipFile": "shang-chi-secret-wars/clip_13.mp4",
      "fromFrame": 21456,
      "durationInFrames": 47,
      "zoomDir": "out",
      "panDir": "right",
      "ringTransition": false
    }
  ],
  "subtitles": [
    {
      "text": "Kalau kalian baru saja selesai menonton Avengers:",
      "startSec": 0.357,
      "endSec": 3.166
    },
    {
      "text": "Doomsday dan langsung berpikir bahwa Shang-Chi sudah",
      "startSec": 3.224,
      "endSec": 7.323
    },
    {
      "text": "ikut tamat bersama hancurnya dua planet di",
      "startSec": 7.346,
      "endSec": 10.202
    },
    {
      "text": "babak akhir...",
      "startSec": 10.26,
      "endSec": 11.398
    },
    {
      "text": "tahan dulu.",
      "startSec": 11.909,
      "endSec": 12.814
    },
    {
      "text": "Coba putar balik ingatan kalian ke beberapa",
      "startSec": 13.627,
      "endSec": 16.402
    },
    {
      "text": "menit terakhir film itu.",
      "startSec": 16.46,
      "endSec": 18.016
    },
    {
      "text": "Berapa banyak pahlawan yang benar-benar diperlihatkan mati",
      "startSec": 18.527,
      "endSec": 21.986
    },
    {
      "text": "secara jelas di layar?",
      "startSec": 22.056,
      "endSec": 23.461
    },
    {
      "text": "Thor, Cyclops, sampai Ant-Man--semuanya mendapat momen penutup",
      "startSec": 24.157,
      "endSec": 29.08
    },
    {
      "text": "yang tegas.",
      "startSec": 29.127,
      "endSec": 30.044
    },
    {
      "text": "Penonton tahu persis kapan mereka jatuh, bagaimana",
      "startSec": 30.427,
      "endSec": 33.712
    },
    {
      "text": "mereka kalah, dan tidak ada ruang untuk",
      "startSec": 33.759,
      "endSec": 36.429
    },
    {
      "text": "menebak-nebak.",
      "startSec": 36.487,
      "endSec": 37.579
    },
    {
      "text": "Lalu sekarang, tanyakan satu hal: apakah ada",
      "startSec": 38.02,
      "endSec": 41.63
    },
    {
      "text": "satu frame pun yang memperlihatkan Shang-Chi benar-benar",
      "startSec": 41.677,
      "endSec": 44.579
    },
    {
      "text": "tewas?",
      "startSec": 44.626,
      "endSec": 45.346
    },
    {
      "text": "Jawabannya: tidak ada.",
      "startSec": 45.787,
      "endSec": 47.656
    },
    {
      "text": "Dan beberapa hari setelah film ini rilis,",
      "startSec": 48.039,
      "endSec": 50.442
    },
    {
      "text": "Marvel justru menjatuhkan satu petunjuk kecil yang",
      "startSec": 50.651,
      "endSec": 53.762
    },
    {
      "text": "membuat banyak penggemar langsung yakin bahwa kisah",
      "startSec": 53.821,
      "endSec": 57.408
    },
    {
      "text": "Shang-Chi belum selesai--melainkan sedang disimpan untuk sesuatu",
      "startSec": 57.478,
      "endSec": 62.075
    },
    {
      "text": "yang jauh lebih besar di Avengers: Secret",
      "startSec": 62.133,
      "endSec": 65.129
    },
    {
      "text": "Wars.",
      "startSec": 65.221,
      "endSec": 65.941
    },
    {
      "text": "Di video ini, kita akan membedah semuanya",
      "startSec": 66.324,
      "endSec": 68.913
    },
    {
      "text": "secara runtut.",
      "startSec": 68.971,
      "endSec": 70.004
    },
    {
      "text": "Mulai dari apa yang sebenarnya terjadi pada",
      "startSec": 70.388,
      "endSec": 72.744
    },
    {
      "text": "Shang-Chi di babak ketiga Doomsday, misteri sinyal",
      "startSec": 72.791,
      "endSec": 76.169
    },
    {
      "text": "Ten Rings yang sampai sekarang belum terjawab,",
      "startSec": 76.227,
      "endSec": 79.269
    },
    {
      "text": "perbedaannya dengan versi komik, sampai bagaimana posisinya",
      "startSec": 79.548,
      "endSec": 83.275
    },
    {
      "text": "di Battleworld nanti.",
      "startSec": 83.321,
      "endSec": 84.668
    },
    {
      "text": "Mari kita lihat dulu fakta di dalam",
      "startSec": 85.569,
      "endSec": 87.31
    },
    {
      "text": "filmnya.",
      "startSec": 87.345,
      "endSec": 88.053
    },
    {
      "text": "Puncak kekacauan Avengers: Doomsday terjadi ketika incursion",
      "startSec": 88.436,
      "endSec": 93.301
    },
    {
      "text": "menghantam dua semesta sekaligus: Earth-616, yang merupakan",
      "startSec": 93.394,
      "endSec": 98.34
    },
    {
      "text": "Bumi utama MCU, dan Earth-828, semesta tempat",
      "startSec": 98.398,
      "endSec": 103.123
    },
    {
      "text": "Fantastic Four berasal.",
      "startSec": 103.216,
      "endSec": 104.864
    },
    {
      "text": "Di momen itu, tidak ada lagi ruang",
      "startSec": 105.248,
      "endSec": 107.488
    },
    {
      "text": "untuk bertarung satu lawan satu atau mencari",
      "startSec": 107.546,
      "endSec": 110.286
    },
    {
      "text": "solusi diplomatis.",
      "startSec": 110.344,
      "endSec": 111.889
    },
    {
      "text": "Dua planet benar-benar bergerak menuju titik tabrakan.",
      "startSec": 112.399,
      "endSec": 115.499
    },
    {
      "text": "Di barisan depan, Shang-Chi tidak sendirian.",
      "startSec": 116.196,
      "endSec": 118.704
    },
    {
      "text": "Ia berdiri bersama kombinasi karakter yang luar",
      "startSec": 119.145,
      "endSec": 121.862
    },
    {
      "text": "biasa kuat: Namor, Magneto, dan Sentry.",
      "startSec": 121.943,
      "endSec": 125.658
    },
    {
      "text": "Secara skala kekuatan, ini sebenarnya momen yang",
      "startSec": 126.099,
      "endSec": 129.64
    },
    {
      "text": "membuktikan betapa jauh posisi Shang-Chi dibandingkan film",
      "startSec": 129.71,
      "endSec": 133.646
    },
    {
      "text": "pertamanya di tahun 2021.",
      "startSec": 133.704,
      "endSec": 136.409
    },
    {
      "text": "Dulu, ia hanya dilihat sebagai petarung bela",
      "startSec": 136.792,
      "endSec": 139.602
    },
    {
      "text": "diri dengan sejarah keluarga yang rumit.",
      "startSec": 139.66,
      "endSec": 141.646
    },
    {
      "text": "Di Doomsday, ia berdiri sejajar dengan mutan",
      "startSec": 142.156,
      "endSec": 145.419
    },
    {
      "text": "penguasa medan magnet, penguasa lautan Talokan, dan",
      "startSec": 145.488,
      "endSec": 149.436
    },
    {
      "text": "salah satu entitas terkuat di Marvel.",
      "startSec": 149.517,
      "endSec": 151.688
    },
    {
      "text": "Shang-Chi mengerahkan energi penuh dari Ten Rings",
      "startSec": 152.129,
      "endSec": 155.613
    },
    {
      "text": "demi membantu menahan gaya dorong dua planet",
      "startSec": 155.996,
      "endSec": 159.119
    },
    {
      "text": "yang hampir bertabrakan.",
      "startSec": 159.235,
      "endSec": 160.976
    },
    {
      "text": "Sayangnya, usaha mereka gagal.",
      "startSec": 161.36,
      "endSec": 163.774
    },
    {
      "text": "Kekuatan incursion terlalu besar, dan kedua Bumi",
      "startSec": 164.216,
      "endSec": 167.606
    },
    {
      "text": "tetap menghantam satu sama lain.",
      "startSec": 167.664,
      "endSec": 169.626
    },
    {
      "text": "Layar pun menutup konflik dengan kehancuran yang",
      "startSec": 170.137,
      "endSec": 172.876
    },
    {
      "text": "memicu spekulasi bahwa hampir semua pahlawan di",
      "startSec": 172.911,
      "endSec": 176.383
    },
    {
      "text": "lokasi tersebut ikut lenyap.",
      "startSec": 176.429,
      "endSec": 178.02
    },
    {
      "text": "Tapi di sinilah kita harus jeli.",
      "startSec": 178.461,
      "endSec": 180.69
    },
    {
      "text": "Dalam aturan penulisan film besar--apalagi Marvel--ketika sebuah",
      "startSec": 181.131,
      "endSec": 185.88
    },
    {
      "text": "karakter utama bertarung di tengah ledakan kosmik",
      "startSec": 185.949,
      "endSec": 189.107
    },
    {
      "text": "dan tidak diberi adegan kematian yang eksplisit,",
      "startSec": 189.351,
      "endSec": 192.404
    },
    {
      "text": "itu hampir selalu berarti satu hal: pintu",
      "startSec": 192.787,
      "endSec": 195.933
    },
    {
      "text": "untuk membawa karakter tersebut kembali sengaja dibiarkan",
      "startSec": 195.98,
      "endSec": 198.917
    },
    {
      "text": "terbuka.",
      "startSec": 198.964,
      "endSec": 199.637
    },
    {
      "text": "Dan kecurigaan itu ternyata bukan sekadar angan-angan",
      "startSec": 200.534,
      "endSec": 203.494
    },
    {
      "text": "fans.",
      "startSec": 203.61,
      "endSec": 204.284
    },
    {
      "text": "Beberapa hari setelah Avengers: Doomsday tayang, Marvel",
      "startSec": 204.725,
      "endSec": 210.263
    },
    {
      "text": "melakukan langkah promosi yang sangat cerdas sekaligus",
      "startSec": 210.379,
      "endSec": 213.641
    },
    {
      "text": "mencurigakan di media sosial.",
      "startSec": 213.723,
      "endSec": 215.545
    },
    {
      "text": "Akun Instagram resmi beberapa karakter MCU--termasuk Shang-Chi,",
      "startSec": 216.056,
      "endSec": 220.572
    },
    {
      "text": "dan juga Yelena Belova alias Black Widow--mengalami",
      "startSec": 220.689,
      "endSec": 224.102
    },
    {
      "text": "perubahan profil yang seragam.",
      "startSec": 224.16,
      "endSec": 225.832
    },
    {
      "text": "Lokasi mereka diganti menjadi Battleworld, lengkap dengan",
      "startSec": 226.273,
      "endSec": 229.28
    },
    {
      "text": "caption singkat: 'All Hail God Emperor Doom.'",
      "startSec": 229.35,
      "endSec": 233.727
    },
    {
      "text": "Kenapa perubahan kecil ini sangat penting?",
      "startSec": 234.11,
      "endSec": 236.618
    },
    {
      "text": "Karena Battleworld bukanlah tempat biasa.",
      "startSec": 236.769,
      "endSec": 239.567
    },
    {
      "text": "Dalam sejarah Marvel, Battleworld adalah dunia tambal-sulam",
      "startSec": 239.95,
      "endSec": 243.712
    },
    {
      "text": "yang lahir setelah tabrakan incursion menghancurkan multiverse.",
      "startSec": 244.153,
      "endSec": 248.367
    },
    {
      "text": "Artinya, karakter yang sudah tercatat 'berlokasi di",
      "startSec": 248.878,
      "endSec": 252.187
    },
    {
      "text": "Battleworld' bukan sedang mengenang masa lalu--mereka adalah",
      "startSec": 252.245,
      "endSec": 256.169
    },
    {
      "text": "penyintas yang realitasnya sudah ditarik dan disatukan",
      "startSec": 256.192,
      "endSec": 259.431
    },
    {
      "text": "ulang di bawah kendali Doctor Doom.",
      "startSec": 259.489,
      "endSec": 261.568
    },
    {
      "text": "Dengan kata lain, petunjuk resmi itu secara",
      "startSec": 262.171,
      "endSec": 265.225
    },
    {
      "text": "tidak langsung mengonfirmasi bahwa Shang-Chi sangat mungkin",
      "startSec": 265.272,
      "endSec": 269.033
    },
    {
      "text": "masih hidup dan akan kembali mengambil bagian",
      "startSec": 269.08,
      "endSec": 271.692
    },
    {
      "text": "penting di Avengers: Secret Wars yang dijadwalkan",
      "startSec": 271.75,
      "endSec": 275.639
    },
    {
      "text": "rilis Desember 2027.",
      "startSec": 275.732,
      "endSec": 277.845
    },
    {
      "text": "Pertanyaannya sekarang bergeser: kalau ia memang selamat",
      "startSec": 278.542,
      "endSec": 282.199
    },
    {
      "text": "dan berada di Battleworld, dalam kondisi seperti",
      "startSec": 282.315,
      "endSec": 285.531
    },
    {
      "text": "apa ia akan muncul?",
      "startSec": 285.601,
      "endSec": 287.029
    },
    {
      "text": "Apakah ingatannya masih utuh soal Earth-616 dan",
      "startSec": 287.412,
      "endSec": 290.616
    },
    {
      "text": "orang-orang yang hilang, atau seperti di komik,",
      "startSec": 290.674,
      "endSec": 293.96
    },
    {
      "text": "Doom sudah menulis ulang ingatan semua orang",
      "startSec": 294.471,
      "endSec": 297.338
    },
    {
      "text": "agar tunduk pada kekuasaannya?",
      "startSec": 297.721,
      "endSec": 299.591
    },
    {
      "text": "Sebelum kita masuk ke kemungkinan alur di",
      "startSec": 300.545,
      "endSec": 302.786
    },
    {
      "text": "Secret Wars, ada satu fakta besar yang",
      "startSec": 302.832,
      "endSec": 306.373
    },
    {
      "text": "sering terlupakan orang setelah menonton Doomsday: misteri",
      "startSec": 306.455,
      "endSec": 310.611
    },
    {
      "text": "sinyal Ten Rings sampai sekarang sama sekali",
      "startSec": 310.657,
      "endSec": 312.782
    },
    {
      "text": "belum dijelaskan.",
      "startSec": 312.817,
      "endSec": 313.885
    },
    {
      "text": "Coba kita tarik mundur ke adegan post-credits",
      "startSec": 314.396,
      "endSec": 317.193
    },
    {
      "text": "film Shang-Chi and the Legend of the",
      "startSec": 317.309,
      "endSec": 319.283
    },
    {
      "text": "Ten Rings tahun 2021.",
      "startSec": 319.341,
      "endSec": 321.733
    },
    {
      "text": "Waktu itu, Wong, Bruce Banner, dan Carol",
      "startSec": 322.058,
      "endSec": 325.355
    },
    {
      "text": "Danvers memeriksa sepuluh gelang energi yang dipakai",
      "startSec": 325.402,
      "endSec": 328.304
    },
    {
      "text": "Shang-Chi.",
      "startSec": 328.351,
      "endSec": 329.059
    },
    {
      "text": "Hasil pemeriksaan mereka membuat semuanya terdiam.",
      "startSec": 329.442,
      "endSec": 332.275
    },
    {
      "text": "Pertama, cincin itu berusia lebih dari seribu",
      "startSec": 332.6,
      "endSec": 335.7
    },
    {
      "text": "tahun.",
      "startSec": 335.746,
      "endSec": 336.257
    },
    {
      "text": "Kedua, komposisi materialnya tidak cocok dengan apa",
      "startSec": 336.64,
      "endSec": 340.088
    },
    {
      "text": "pun yang ada di database mereka--bukan vibranium",
      "startSec": 340.135,
      "endSec": 343.223
    },
    {
      "text": "dari Wakanda, bukan teknologi dari Asgard, dan",
      "startSec": 343.281,
      "endSec": 346.636
    },
    {
      "text": "bukan pula sihir dari Kamar-Taj.",
      "startSec": 346.706,
      "endSec": 348.738
    },
    {
      "text": "Dan yang paling aneh: cincin itu baru",
      "startSec": 349.121,
      "endSec": 351.71
    },
    {
      "text": "memancarkan sinyal--semacam beacon--tepat setelah Shang-Chi memakainya untuk",
      "startSec": 351.745,
      "endSec": 356.714
    },
    {
      "text": "pertama kali.",
      "startSec": 356.737,
      "endSec": 357.643
    },
    {
      "text": "Artinya, ada sesuatu atau seseorang di luar",
      "startSec": 357.922,
      "endSec": 360.604
    },
    {
      "text": "sana yang menerima panggilan itu.",
      "startSec": 360.662,
      "endSec": 363.297
    },
    {
      "text": "Banyak penggemar berharap Avengers: Doomsday akan menjawab",
      "startSec": 363.901,
      "endSec": 367.906
    },
    {
      "text": "siapa pengirim atau pemilik asli Ten Rings.",
      "startSec": 367.976,
      "endSec": 371.517
    },
    {
      "text": "Tapi nyatanya, film itu terlalu padat mengurus",
      "startSec": 371.9,
      "endSec": 374.93
    },
    {
      "text": "incursion dan konflik lintas semesta, sehingga misteri",
      "startSec": 375.023,
      "endSec": 379.052
    },
    {
      "text": "beacon ini masih dibiarkan menggantung.",
      "startSec": 379.11,
      "endSec": 381.745
    },
    {
      "text": "Di satu sisi, ini memang terasa seperti",
      "startSec": 382.558,
      "endSec": 385.1
    },
    {
      "text": "pertanyaan yang tertunda.",
      "startSec": 385.158,
      "endSec": 386.505
    },
    {
      "text": "Tapi di sisi lain, justru karena belum",
      "startSec": 386.888,
      "endSec": 389.477
    },
    {
      "text": "dijawab di Doomsday, Marvel kini punya amunisi",
      "startSec": 389.524,
      "endSec": 393.552
    },
    {
      "text": "yang sangat segar.",
      "startSec": 393.575,
      "endSec": 394.713
    },
    {
      "text": "Entah sinyal itu akan terhubung langsung dengan",
      "startSec": 394.992,
      "endSec": 397.348
    },
    {
      "text": "mekanisme pertahanan di Secret Wars, atau baru",
      "startSec": 397.406,
      "endSec": 400.402
    },
    {
      "text": "dibongkar habis-habisan di sekuel Shang-Chi 2 yang",
      "startSec": 400.437,
      "endSec": 403.966
    },
    {
      "text": "masih dalam pengembangan.",
      "startSec": 404.012,
      "endSec": 405.406
    },
    {
      "text": "Belum lagi ada satu teori lama yang",
      "startSec": 405.916,
      "endSec": 407.495
    },
    {
      "text": "makin relevan sekarang: kemiripan visual dan energi",
      "startSec": 407.542,
      "endSec": 411.617
    },
    {
      "text": "Ten Rings dengan Quantum Bands milik Kamala",
      "startSec": 411.733,
      "endSec": 414.566
    },
    {
      "text": "Khan di Ms.",
      "startSec": 414.624,
      "endSec": 415.506
    },
    {
      "text": "Marvel--dua artefak kuno yang sama-sama terasa 'asing'",
      "startSec": 415.553,
      "endSec": 419.001
    },
    {
      "text": "bagi hukum fisika Bumi.",
      "startSec": 419.047,
      "endSec": 421.079
    },
    {
      "text": "Supaya kita tidak cuma menebak dari film,",
      "startSec": 421.974,
      "endSec": 424.272
    },
    {
      "text": "mari kita lihat juga bagaimana posisi Shang-Chi",
      "startSec": 424.598,
      "endSec": 427.14
    },
    {
      "text": "dan Ten Rings di komik Marvel.",
      "startSec": 427.221,
      "endSec": 429.242
    },
    {
      "text": "Ada dua perbedaan besar yang menarik untuk",
      "startSec": 429.752,
      "endSec": 432.005
    },
    {
      "text": "dicatat.",
      "startSec": 432.04,
      "endSec": 432.713
    },
    {
      "text": "Pertama, asal-usul cincinnya.",
      "startSec": 433.224,
      "endSec": 436.149
    },
    {
      "text": "Di komik utama, Ten Rings bukanlah gelang",
      "startSec": 436.591,
      "endSec": 439.447
    },
    {
      "text": "besar di lengan seperti yang dipakai Wenwu",
      "startSec": 439.505,
      "endSec": 442.593
    },
    {
      "text": "dan Shang-Chi di MCU.",
      "startSec": 442.768,
      "endSec": 444.463
    },
    {
      "text": "Di komik, itu adalah sepuluh cincin jari",
      "startSec": 444.904,
      "endSec": 447.377
    },
    {
      "text": "berteknologi alien milik ras naga luar angkasa",
      "startSec": 447.423,
      "endSec": 450.837
    },
    {
      "text": "Makluan, yang ditemukan dan digunakan oleh musuh",
      "startSec": 451.011,
      "endSec": 455.039
    },
    {
      "text": "klasik Iron Man, yaitu The Mandarin.",
      "startSec": 455.063,
      "endSec": 458.279
    },
    {
      "text": "Masing-masing cincin di komik punya fungsi spesifik--ada",
      "startSec": 458.72,
      "endSec": 462.435
    },
    {
      "text": "yang menembakkan api, es, petir, sampai memanipulasi",
      "startSec": 462.493,
      "endSec": 466.545
    },
    {
      "text": "gravitasi dan materi.",
      "startSec": 466.615,
      "endSec": 468.275
    },
    {
      "text": "Kedua, soal peran Shang-Chi di masa krisis",
      "startSec": 468.6,
      "endSec": 471.398
    },
    {
      "text": "multiverse versi komik.",
      "startSec": 471.479,
      "endSec": 472.989
    },
    {
      "text": "Dalam alur Avengers karya Jonathan Hickman menuju",
      "startSec": 473.314,
      "endSec": 476.402
    },
    {
      "text": "Secret Wars, terutama era Time Runs Out,",
      "startSec": 476.46,
      "endSec": 479.305
    },
    {
      "text": "Shang-Chi tetap menjadi bagian dari tim utama",
      "startSec": 479.63,
      "endSec": 482.381
    },
    {
      "text": "Avengers--tapi ia bukan cuma mengandalkan pukulan dan",
      "startSec": 482.416,
      "endSec": 485.841
    },
    {
      "text": "tendangan biasa.",
      "startSec": 485.911,
      "endSec": 487.084
    },
    {
      "text": "Ia sempat mendapatkan kemampuan unik hasil paparan",
      "startSec": 487.594,
      "endSec": 490.671
    },
    {
      "text": "sistem Kosmik yang membuatnya bisa menggandakan diri",
      "startSec": 490.729,
      "endSec": 494.119
    },
    {
      "text": "di tengah pertempuran, menciptakan puluhan versi dirinya",
      "startSec": 494.165,
      "endSec": 497.579
    },
    {
      "text": "sendiri untuk menghadapi pasukan musuh.",
      "startSec": 497.625,
      "endSec": 500.412
    },
    {
      "text": "Ini menunjukkan satu pola yang konsisten antara",
      "startSec": 500.853,
      "endSec": 503.79
    },
    {
      "text": "komik dan film: meski awalnya Shang-Chi selalu",
      "startSec": 503.848,
      "endSec": 507.18
    },
    {
      "text": "diperkenalkan sebagai karakter yang membumi, penulis Marvel",
      "startSec": 507.226,
      "endSec": 510.999
    },
    {
      "text": "senang menempatkannya di tengah konflik kosmik yang",
      "startSec": 511.057,
      "endSec": 514.459
    },
    {
      "text": "jauh melampaui skala bela diri jalanan.",
      "startSec": 514.575,
      "endSec": 517.188
    },
    {
      "text": "Sekarang, mari kita masuk ke bagian yang",
      "startSec": 518.118,
      "endSec": 520.777
    },
    {
      "text": "paling seru: kalau benar Shang-Chi muncul di",
      "startSec": 520.823,
      "endSec": 523.517
    },
    {
      "text": "Battleworld dalam Avengers: Secret Wars, cerita apa",
      "startSec": 523.586,
      "endSec": 528.137
    },
    {
      "text": "yang paling masuk akal untuk diadaptasi?",
      "startSec": 528.172,
      "endSec": 531.017
    },
    {
      "text": "Komik Secret Wars 2015 sebenarnya sudah memberikan",
      "startSec": 531.295,
      "endSec": 535.428
    },
    {
      "text": "cetak biru yang sangat jelas lewat mini-seri",
      "startSec": 535.486,
      "endSec": 538.145
    },
    {
      "text": "empat edisi berjudul Master of Kung Fu.",
      "startSec": 538.192,
      "endSec": 541.454
    },
    {
      "text": "Di komik itu, ketika Doom menyatukan sisa-sisa",
      "startSec": 542.058,
      "endSec": 545.808
    },
    {
      "text": "semesta menjadi satu planet bernama Battleworld, salah",
      "startSec": 545.866,
      "endSec": 549.662
    },
    {
      "text": "satu wilayah atau domain yang ia ciptakan",
      "startSec": 549.685,
      "endSec": 552.542
    },
    {
      "text": "bernama K'un-Lun.",
      "startSec": 552.6,
      "endSec": 553.691
    },
    {
      "text": "Nuansanya bukan lagi kota modern dengan gedung",
      "startSec": 553.97,
      "endSec": 556.838
    },
    {
      "text": "pencakar langit, melainkan dunia persilatan klasik yang",
      "startSec": 556.873,
      "endSec": 560.657
    },
    {
      "text": "penuh perguruan bela diri, hukum keras, dan",
      "startSec": 560.727,
      "endSec": 564.036
    },
    {
      "text": "turnamen hidup-mati.",
      "startSec": 564.117,
      "endSec": 565.429
    },
    {
      "text": "Siapa penguasa wilayah K'un-Lun itu?",
      "startSec": 565.754,
      "endSec": 567.913
    },
    {
      "text": "Ayah Shang-Chi versi komik, Zheng Zu, yang",
      "startSec": 568.354,
      "endSec": 572.07
    },
    {
      "text": "menjabat sebagai kaisar.",
      "startSec": 572.116,
      "endSec": 573.741
    },
    {
      "text": "Sementara itu, Shang-Chi justru berada di posisi",
      "startSec": 574.125,
      "endSec": 577.468
    },
    {
      "text": "paling bawah--seorang petarung terbuang yang kemudian bangkit",
      "startSec": 577.526,
      "endSec": 581.915
    },
    {
      "text": "menyatukan para murid tersisih untuk memimpin pemberontakan",
      "startSec": 581.996,
      "endSec": 585.851
    },
    {
      "text": "melawan kekuasaan ayahnya sendiri.",
      "startSec": 585.921,
      "endSec": 587.86
    },
    {
      "text": "Bayangkan betapa cocoknya elemen ini kalau diangkat",
      "startSec": 588.951,
      "endSec": 592.655
    },
    {
      "text": "sebagian saja ke versi film Avengers: Secret",
      "startSec": 592.724,
      "endSec": 596.544
    },
    {
      "text": "Wars.",
      "startSec": 596.637,
      "endSec": 597.287
    },
    {
      "text": "Di MCU, ayah Shang-Chi, Wenwu, memang sudah",
      "startSec": 597.786,
      "endSec": 601.443
    },
    {
      "text": "tiada, tapi Battleworld bekerja dengan mencampurkan varian",
      "startSec": 601.466,
      "endSec": 605.449
    },
    {
      "text": "dari berbagai realitas.",
      "startSec": 605.565,
      "endSec": 607.167
    },
    {
      "text": "Sangat mudah bagi God Emperor Doom untuk",
      "startSec": 607.551,
      "endSec": 610.07
    },
    {
      "text": "menempatkan Shang-Chi di sebuah wilayah yang menguji",
      "startSec": 610.128,
      "endSec": 613.39
    },
    {
      "text": "ulang trauma keluarganya--mungkin dengan varian Wenwu yang",
      "startSec": 613.483,
      "endSec": 617.14
    },
    {
      "text": "masih hidup, atau bahkan menjadikan Shang-Chi pemimpin",
      "startSec": 617.175,
      "endSec": 620.728
    },
    {
      "text": "faksi pemberontak di bawah rezim Doom.",
      "startSec": 620.797,
      "endSec": 623.514
    },
    {
      "text": "Ditambah dengan Ten Rings yang masih menyimpan",
      "startSec": 624.211,
      "endSec": 626.823
    },
    {
      "text": "misteri beacon, artefak itu bisa menjadi satu-satunya",
      "startSec": 626.858,
      "endSec": 630.886
    },
    {
      "text": "senjata yang memungkinkan Shang-Chi bertahan atau menembus",
      "startSec": 630.944,
      "endSec": 635.043
    },
    {
      "text": "batas antar wilayah di Battleworld.",
      "startSec": 635.124,
      "endSec": 637.121
    },
    {
      "text": "Jadi, kalau kita tarik satu benang merah",
      "startSec": 637.98,
      "endSec": 640.778
    },
    {
      "text": "dari semua fakta yang ada: Shang-Chi tidak",
      "startSec": 640.871,
      "endSec": 643.831
    },
    {
      "text": "punya adegan kematian resmi di Avengers: Doomsday.",
      "startSec": 643.854,
      "endSec": 647.662
    },
    {
      "text": "Kegagalannya menahan incursion bersama Namor, Magneto, dan",
      "startSec": 648.104,
      "endSec": 652.028
    },
    {
      "text": "Sentry bukanlah akhir dari jalannya cerita--melainkan jembatan",
      "startSec": 652.109,
      "endSec": 656.66
    },
    {
      "text": "menuju Battleworld.",
      "startSec": 656.707,
      "endSec": 658.019
    },
    {
      "text": "Perubahan lokasi profil resmi menjadi Battleworld dengan",
      "startSec": 658.402,
      "endSec": 662.268
    },
    {
      "text": "slogan 'All Hail God Emperor Doom' memberi",
      "startSec": 662.349,
      "endSec": 665.31
    },
    {
      "text": "sinyal kuat bahwa ia akan kembali di",
      "startSec": 665.368,
      "endSec": 667.702
    },
    {
      "text": "Avengers: Secret Wars pada Desember 2027.",
      "startSec": 667.76,
      "endSec": 671.858
    },
    {
      "text": "Sementara itu, misteri sinyal Ten Rings dari",
      "startSec": 672.368,
      "endSec": 675.248
    },
    {
      "text": "tahun 2021 yang masih dibiarkan menggantung justru",
      "startSec": 675.329,
      "endSec": 680.275
    },
    {
      "text": "membuka peluang peran yang lebih besar, baik",
      "startSec": 680.321,
      "endSec": 683.177
    },
    {
      "text": "untuk Secret Wars maupun Shang-Chi 2.",
      "startSec": 683.247,
      "endSec": 685.755
    },
    {
      "text": "Sekarang giliran kalian: menurut kalian, di Battleworld",
      "startSec": 686.08,
      "endSec": 690.34
    },
    {
      "text": "nanti Shang-Chi bakal tampil sebagai salah satu",
      "startSec": 690.387,
      "endSec": 693.638
    },
    {
      "text": "sekutu yang dicuci otaknya oleh Doctor Doom,",
      "startSec": 693.684,
      "endSec": 696.946
    },
    {
      "text": "atau justru menjadi pemimpin pemberontakan seperti di",
      "startSec": 697.388,
      "endSec": 701.765
    },
    {
      "text": "komik Master of Kung Fu?",
      "startSec": 701.799,
      "endSec": 703.227
    },
    {
      "text": "Tulis teori paling masuk akal kalian di",
      "startSec": 703.669,
      "endSec": 705.991
    },
    {
      "text": "kolom komentar.",
      "startSec": 706.049,
      "endSec": 707.14
    },
    {
      "text": "Jangan lupa subscribe kalau kalian suka bedah",
      "startSec": 707.837,
      "endSec": 711.134
    },
    {
      "text": "lore film dan komik seperti ini--sampai jumpa",
      "startSec": 711.169,
      "endSec": 714.513
    },
    {
      "text": "di video berikutnya.",
      "startSec": 714.594,
      "endSec": 715.836
    }
  ]
};

export const SHANG_CHI_PORTRAIT_DATA = {
  "id": "ShangChiSecretWarsPortrait",
  "fps": 30,
  "audioFile": "shang-chi-secret-wars/vo-portrait.mp3",
  "audioDurationSec": 77.166,
  "totalFrames": 2339,
  "sections": [
    {
      "id": "p1_hook",
      "chapterLabel": "",
      "chapterTitle": "",
      "startSec": 0.287,
      "endSec": 16.823,
      "durationSec": 16.536
    },
    {
      "id": "p2_battleworld",
      "chapterLabel": "",
      "chapterTitle": "",
      "startSec": 17.162,
      "endSec": 45.009,
      "durationSec": 27.847
    },
    {
      "id": "p3_beacon_kunlun",
      "chapterLabel": "",
      "chapterTitle": "",
      "startSec": 45.349,
      "endSec": 65.541,
      "durationSec": 20.193
    },
    {
      "id": "p4_outro",
      "chapterLabel": "",
      "chapterTitle": "",
      "startSec": 65.881,
      "endSec": 77.427,
      "durationSec": 11.546
    }
  ],
  "segments": [
    {
      "type": "clip",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 0,
      "durationInFrames": 162,
      "panFrom": 20,
      "panTo": 80,
      "ringTransition": false
    },
    {
      "type": "infographic",
      "infoKind": "detective_status",
      "clipFile": "shang-chi-secret-wars/clip_13.mp4",
      "fromFrame": 162,
      "durationInFrames": 168,
      "ringTransition": true
    },
    {
      "type": "infographic",
      "infoKind": "kinetic_quote_tidak_ada",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 330,
      "durationInFrames": 175,
      "ringTransition": true
    },
    {
      "type": "infographic",
      "infoKind": "four_heroes_lineup",
      "clipFile": "shang-chi-secret-wars/clip_07.mp4",
      "fromFrame": 515,
      "durationInFrames": 204,
      "ringTransition": true
    },
    {
      "type": "clip",
      "clipFile": "shang-chi-secret-wars/clip_13.mp4",
      "fromFrame": 719,
      "durationInFrames": 108,
      "panFrom": 25,
      "panTo": 78,
      "ringTransition": false
    },
    {
      "type": "infographic",
      "infoKind": "battleworld_ig",
      "clipFile": "shang-chi-secret-wars/clip_14.mp4",
      "fromFrame": 827,
      "durationInFrames": 246,
      "ringTransition": true
    },
    {
      "type": "clip",
      "clipFile": "shang-chi-secret-wars/clip_11.mp4",
      "fromFrame": 1073,
      "durationInFrames": 277,
      "panFrom": 75,
      "panTo": 25,
      "ringTransition": false
    },
    {
      "type": "infographic",
      "infoKind": "freeze_beacon_detail",
      "clipFile": "shang-chi-secret-wars/clip_15.mp4",
      "fromFrame": 1360,
      "durationInFrames": 168,
      "ringTransition": true
    },
    {
      "type": "infographic",
      "infoKind": "cover_master_kung_fu_full",
      "clipFile": "shang-chi-secret-wars/clip_16.mp4",
      "fromFrame": 1528,
      "durationInFrames": 282,
      "ringTransition": true
    },
    {
      "type": "clip",
      "clipFile": "shang-chi-secret-wars/clip_01.mp4",
      "fromFrame": 1810,
      "durationInFrames": 156,
      "panFrom": 78,
      "panTo": 24,
      "ringTransition": false
    },
    {
      "type": "infographic",
      "infoKind": "outro_debate",
      "clipFile": "shang-chi-secret-wars/clip_10.mp4",
      "fromFrame": 1976,
      "durationInFrames": 363,
      "ringTransition": true
    }
  ],
  "words": [
    {
      "text": "Baru",
      "startSec": 0.357,
      "endSec": 0.542
    },
    {
      "text": "selesai",
      "startSec": 0.577,
      "endSec": 0.867
    },
    {
      "text": "nonton",
      "startSec": 0.902,
      "endSec": 1.1
    },
    {
      "text": "Avengers",
      "startSec": 1.158,
      "endSec": 1.912
    },
    {
      "text": "Doomsday",
      "startSec": 2.237,
      "endSec": 2.981
    },
    {
      "text": "dan",
      "startSec": 3.073,
      "endSec": 3.224
    },
    {
      "text": "ngira",
      "startSec": 3.282,
      "endSec": 3.526
    },
    {
      "text": "Shang-Chi",
      "startSec": 3.596,
      "endSec": 4.037
    },
    {
      "text": "ikut",
      "startSec": 4.083,
      "endSec": 4.292
    },
    {
      "text": "tamat",
      "startSec": 4.316,
      "endSec": 4.606
    },
    {
      "text": "pas",
      "startSec": 4.652,
      "endSec": 4.815
    },
    {
      "text": "dua",
      "startSec": 4.873,
      "endSec": 5.047
    },
    {
      "text": "Bumi",
      "startSec": 5.094,
      "endSec": 5.279
    },
    {
      "text": "tabrakan",
      "startSec": 5.326,
      "endSec": 6.057
    },
    {
      "text": "Tahan",
      "startSec": 6.336,
      "endSec": 6.847
    },
    {
      "text": "dulu",
      "startSec": 6.916,
      "endSec": 7.578
    },
    {
      "text": "Thor",
      "startSec": 7.961,
      "endSec": 8.414
    },
    {
      "text": "Cyclops",
      "startSec": 8.437,
      "endSec": 9.459
    },
    {
      "text": "sampai",
      "startSec": 9.552,
      "endSec": 9.97
    },
    {
      "text": "Ant-Man",
      "startSec": 10.051,
      "endSec": 10.527
    },
    {
      "text": "dapat",
      "startSec": 10.62,
      "endSec": 10.945
    },
    {
      "text": "adegan",
      "startSec": 11.003,
      "endSec": 11.328
    },
    {
      "text": "gugur",
      "startSec": 11.386,
      "endSec": 11.642
    },
    {
      "text": "yang",
      "startSec": 11.676,
      "endSec": 11.816
    },
    {
      "text": "jelas--tapi",
      "startSec": 11.874,
      "endSec": 13.081
    },
    {
      "text": "tidak",
      "startSec": 13.116,
      "endSec": 13.348
    },
    {
      "text": "ada",
      "startSec": 13.371,
      "endSec": 13.592
    },
    {
      "text": "satu",
      "startSec": 13.638,
      "endSec": 13.917
    },
    {
      "text": "frame",
      "startSec": 13.987,
      "endSec": 14.219
    },
    {
      "text": "pun",
      "startSec": 14.265,
      "endSec": 14.463
    },
    {
      "text": "yang",
      "startSec": 14.521,
      "endSec": 14.637
    },
    {
      "text": "nunjukin",
      "startSec": 14.66,
      "endSec": 15.101
    },
    {
      "text": "Shang-Chi",
      "startSec": 15.183,
      "endSec": 15.693
    },
    {
      "text": "tewas",
      "startSec": 15.81,
      "endSec": 16.529
    },
    {
      "text": "Di",
      "startSec": 17.232,
      "endSec": 17.313
    },
    {
      "text": "babak",
      "startSec": 17.359,
      "endSec": 17.615
    },
    {
      "text": "akhir",
      "startSec": 17.696,
      "endSec": 18.172
    },
    {
      "text": "Shang-Chi",
      "startSec": 18.219,
      "endSec": 18.706
    },
    {
      "text": "mengerahkan",
      "startSec": 18.799,
      "endSec": 19.345
    },
    {
      "text": "energi",
      "startSec": 19.414,
      "endSec": 19.739
    },
    {
      "text": "Ten",
      "startSec": 19.797,
      "endSec": 19.995
    },
    {
      "text": "Rings",
      "startSec": 20.088,
      "endSec": 20.378
    },
    {
      "text": "bareng",
      "startSec": 20.459,
      "endSec": 20.726
    },
    {
      "text": "Namor",
      "startSec": 20.773,
      "endSec": 21.307
    },
    {
      "text": "Magneto",
      "startSec": 21.388,
      "endSec": 22.247
    },
    {
      "text": "dan",
      "startSec": 22.282,
      "endSec": 22.445
    },
    {
      "text": "Sentry",
      "startSec": 22.514,
      "endSec": 23.06
    },
    {
      "text": "menahan",
      "startSec": 23.153,
      "endSec": 23.536
    },
    {
      "text": "incursion",
      "startSec": 23.594,
      "endSec": 24.256
    },
    {
      "text": "Earth-616",
      "startSec": 24.581,
      "endSec": 25.939
    },
    {
      "text": "dan",
      "startSec": 26.264,
      "endSec": 26.52
    },
    {
      "text": "Earth-828",
      "startSec": 26.671,
      "endSec": 28.296
    },
    {
      "text": "Lalu",
      "startSec": 28.621,
      "endSec": 28.865
    },
    {
      "text": "beberapa",
      "startSec": 28.9,
      "endSec": 29.341
    },
    {
      "text": "hari",
      "startSec": 29.376,
      "endSec": 29.561
    },
    {
      "text": "setelah",
      "startSec": 29.608,
      "endSec": 29.887
    },
    {
      "text": "tayang",
      "startSec": 29.921,
      "endSec": 30.618
    },
    {
      "text": "Marvel",
      "startSec": 31.059,
      "endSec": 31.477
    },
    {
      "text": "ubah",
      "startSec": 31.535,
      "endSec": 31.744
    },
    {
      "text": "lokasi",
      "startSec": 31.767,
      "endSec": 32.127
    },
    {
      "text": "akun",
      "startSec": 32.185,
      "endSec": 32.394
    },
    {
      "text": "Instagram",
      "startSec": 32.452,
      "endSec": 33.068
    },
    {
      "text": "resmi",
      "startSec": 33.149,
      "endSec": 33.451
    },
    {
      "text": "Shang-Chi",
      "startSec": 33.497,
      "endSec": 34.02
    },
    {
      "text": "jadi",
      "startSec": 34.194,
      "endSec": 34.426
    },
    {
      "text": "Battleworld",
      "startSec": 34.484,
      "endSec": 35.053
    },
    {
      "text": "dengan",
      "startSec": 35.122,
      "endSec": 35.436
    },
    {
      "text": "caption",
      "startSec": 35.517,
      "endSec": 36.156
    },
    {
      "text": "All",
      "startSec": 36.597,
      "endSec": 36.957
    },
    {
      "text": "Hail",
      "startSec": 37.131,
      "endSec": 37.375
    },
    {
      "text": "God",
      "startSec": 37.491,
      "endSec": 37.735
    },
    {
      "text": "Emperor",
      "startSec": 37.816,
      "endSec": 38.211
    },
    {
      "text": "Doom",
      "startSec": 38.327,
      "endSec": 38.733
    },
    {
      "text": "Artinya",
      "startSec": 39.174,
      "endSec": 39.824
    },
    {
      "text": "ia",
      "startSec": 39.941,
      "endSec": 40.126
    },
    {
      "text": "adalah",
      "startSec": 40.161,
      "endSec": 40.463
    },
    {
      "text": "penyintas",
      "startSec": 40.486,
      "endSec": 40.927
    },
    {
      "text": "menuju",
      "startSec": 41.009,
      "endSec": 41.311
    },
    {
      "text": "Avengers",
      "startSec": 41.369,
      "endSec": 42.03
    },
    {
      "text": "Secret",
      "startSec": 42.205,
      "endSec": 42.646
    },
    {
      "text": "Wars",
      "startSec": 42.762,
      "endSec": 43.064
    },
    {
      "text": "Desember",
      "startSec": 43.157,
      "endSec": 43.598
    },
    {
      "text": "2027",
      "startSec": 43.691,
      "endSec": 44.794
    },
    {
      "text": "Apalagi",
      "startSec": 45.419,
      "endSec": 45.79
    },
    {
      "text": "misteri",
      "startSec": 45.837,
      "endSec": 46.138
    },
    {
      "text": "sinyal",
      "startSec": 46.173,
      "endSec": 46.44
    },
    {
      "text": "beacon",
      "startSec": 46.498,
      "endSec": 46.789
    },
    {
      "text": "Ten",
      "startSec": 46.858,
      "endSec": 47.032
    },
    {
      "text": "Rings",
      "startSec": 47.149,
      "endSec": 47.45
    },
    {
      "text": "sejak",
      "startSec": 47.474,
      "endSec": 47.892
    },
    {
      "text": "2021",
      "startSec": 48.043,
      "endSec": 49.169
    },
    {
      "text": "belum",
      "startSec": 49.378,
      "endSec": 49.656
    },
    {
      "text": "pernah",
      "startSec": 49.726,
      "endSec": 49.935
    },
    {
      "text": "dijawab",
      "startSec": 49.97,
      "endSec": 50.678
    },
    {
      "text": "Dan",
      "startSec": 50.957,
      "endSec": 51.131
    },
    {
      "text": "di",
      "startSec": 51.189,
      "endSec": 51.27
    },
    {
      "text": "komik",
      "startSec": 51.328,
      "endSec": 51.618
    },
    {
      "text": "Secret",
      "startSec": 51.688,
      "endSec": 52.118
    },
    {
      "text": "Wars",
      "startSec": 52.269,
      "endSec": 53.035
    },
    {
      "text": "Master",
      "startSec": 53.209,
      "endSec": 53.604
    },
    {
      "text": "of",
      "startSec": 53.662,
      "endSec": 53.755
    },
    {
      "text": "Kung",
      "startSec": 53.824,
      "endSec": 53.987
    },
    {
      "text": "Fu",
      "startSec": 54.045,
      "endSec": 54.532
    },
    {
      "text": "Shang-Chi",
      "startSec": 54.858,
      "endSec": 55.299
    },
    {
      "text": "bangkit",
      "startSec": 55.368,
      "endSec": 55.868
    },
    {
      "text": "di",
      "startSec": 56.019,
      "endSec": 56.169
    },
    {
      "text": "domain",
      "startSec": 56.228,
      "endSec": 56.646
    },
    {
      "text": "K'un-Lun",
      "startSec": 56.796,
      "endSec": 57.586
    },
    {
      "text": "memimpin",
      "startSec": 57.702,
      "endSec": 58.19
    },
    {
      "text": "pemberontakan",
      "startSec": 58.236,
      "endSec": 58.886
    },
    {
      "text": "melawan",
      "startSec": 58.933,
      "endSec": 59.235
    },
    {
      "text": "rezim",
      "startSec": 59.304,
      "endSec": 59.629
    },
    {
      "text": "kaisar--cetak",
      "startSec": 59.687,
      "endSec": 60.848
    },
    {
      "text": "biru",
      "startSec": 60.906,
      "endSec": 61.092
    },
    {
      "text": "sempurna",
      "startSec": 61.15,
      "endSec": 61.545
    },
    {
      "text": "untuk",
      "startSec": 61.603,
      "endSec": 61.905
    },
    {
      "text": "konflik",
      "startSec": 61.951,
      "endSec": 62.509
    },
    {
      "text": "varian",
      "startSec": 62.625,
      "endSec": 63.124
    },
    {
      "text": "Wenwu",
      "startSec": 63.205,
      "endSec": 63.739
    },
    {
      "text": "di",
      "startSec": 64.018,
      "endSec": 64.262
    },
    {
      "text": "Battleworld",
      "startSec": 64.378,
      "endSec": 65.295
    },
    {
      "text": "Menurut",
      "startSec": 65.962,
      "endSec": 66.299
    },
    {
      "text": "kalian",
      "startSec": 66.334,
      "endSec": 66.879
    },
    {
      "text": "di",
      "startSec": 66.914,
      "endSec": 67.216
    },
    {
      "text": "Avengers",
      "startSec": 67.344,
      "endSec": 68.249
    },
    {
      "text": "Secret",
      "startSec": 68.493,
      "endSec": 68.853
    },
    {
      "text": "Wars",
      "startSec": 68.923,
      "endSec": 69.12
    },
    {
      "text": "nanti",
      "startSec": 69.19,
      "endSec": 69.677
    },
    {
      "text": "Shang-Chi",
      "startSec": 69.736,
      "endSec": 70.142
    },
    {
      "text": "bakal",
      "startSec": 70.212,
      "endSec": 70.479
    },
    {
      "text": "jadi",
      "startSec": 70.525,
      "endSec": 70.711
    },
    {
      "text": "sekutu",
      "startSec": 70.757,
      "endSec": 71.198
    },
    {
      "text": "yang",
      "startSec": 71.28,
      "endSec": 71.442
    },
    {
      "text": "dicuci",
      "startSec": 71.477,
      "endSec": 71.953
    },
    {
      "text": "otak",
      "startSec": 72.023,
      "endSec": 72.278
    },
    {
      "text": "Doctor",
      "startSec": 72.336,
      "endSec": 72.626
    },
    {
      "text": "Doom",
      "startSec": 72.684,
      "endSec": 73.079
    },
    {
      "text": "atau",
      "startSec": 73.52,
      "endSec": 73.845
    },
    {
      "text": "pemimpin",
      "startSec": 73.892,
      "endSec": 74.391
    },
    {
      "text": "pemberontak",
      "startSec": 74.438,
      "endSec": 75.03
    },
    {
      "text": "K'un-Lun",
      "startSec": 75.099,
      "endSec": 75.9
    },
    {
      "text": "Komen",
      "startSec": 76.017,
      "endSec": 76.4
    },
    {
      "text": "di",
      "startSec": 76.458,
      "endSec": 76.527
    },
    {
      "text": "bawah",
      "startSec": 76.585,
      "endSec": 77.166
    }
  ]
};
