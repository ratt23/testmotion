export interface MilesVisualBlock {
  kind: "clip" | "infographic";
  file?: string;
  bgClip?: string;
  label?: string;
  card?: string;
  transition?: "glitch" | "wipe" | "fade";
  from: number;
  duration: number;
}

export interface MilesChapter {
  id: string;
  label: string;
  title: string;
  audioFile: string;
  durationSec: number;
  from: number;
  duration: number;
  visuals: MilesVisualBlock[];
}

export interface MilesSubtitle {
  text: string;
  startSec: number;
  endSec: number;
}

export const MILES_BEYOND_DATA: {
  landscape: {
    id: string;
    fps: number;
    totalFrames: number;
    totalDurationSec: number;
    filmTitle: string;
    chapters: MilesChapter[];
    subtitles: MilesSubtitle[];
  };
  portrait: {
    id: string;
    fps: number;
    totalFrames: number;
    audioFile: string;
    audioDurationSec: number;
    visuals: MilesVisualBlock[];
    subtitles: MilesSubtitle[];
  };
} = {
  "landscape": {
    "id": "MilesBeyondSecretWarsLandscape",
    "fps": 30,
    "totalFrames": 14766,
    "totalDurationSec": 492.2,
    "filmTitle": "Menuju Spider-Man: Beyond the Spider-Verse & Avengers: Secret Wars",
    "chapters": [
      {
        "id": "ch1_hook",
        "label": "HOOK • MENUJU BEYOND",
        "title": "Penantian Terbesar Fans Spider-Man",
        "audioFile": "miles-beyond/ch1_hook.mp3",
        "durationSec": 56.085,
        "from": 0,
        "duration": 1695,
        "visuals": [
          {
            "kind": "clip",
            "file": "miles-beyond/clip_12_skyline_leap.mp4",
            "label": "BROOKLYN • EARTH-1610",
            "transition": "glitch",
            "from": 0,
            "duration": 339
          },
          {
            "kind": "infographic",
            "card": "detective_miles_board",
            "bgClip": "miles-beyond/clip_01_brooklyn.mp4",
            "transition": "wipe",
            "from": 339,
            "duration": 339
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_13_multiverse.mp4",
            "label": "SPIDER-VERSE",
            "transition": "glitch",
            "from": 678,
            "duration": 339
          },
          {
            "kind": "infographic",
            "card": "comic_2027_clash",
            "bgClip": "miles-beyond/clip_14_train_glitch.mp4",
            "transition": "wipe",
            "from": 1017,
            "duration": 339
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_03_visions.mp4",
            "label": "BABAK TERAKHIR",
            "transition": "fade",
            "from": 1356,
            "duration": 339
          }
        ]
      },
      {
        "id": "ch2_facts",
        "label": "BABAK 1 • FAKTA TERBARU",
        "title": "Jadwal Resmi & Rekor IMAX Pertama",
        "audioFile": "miles-beyond/ch2_facts.mp3",
        "durationSec": 74.24,
        "from": 1695,
        "duration": 2239,
        "visuals": [
          {
            "kind": "clip",
            "file": "miles-beyond/clip_05_collider.mp4",
            "label": "SKALA ANIMASI",
            "transition": "glitch",
            "from": 0,
            "duration": 447
          },
          {
            "kind": "infographic",
            "card": "clay_release_facts",
            "bgClip": "miles-beyond/clip_02_window.mp4",
            "transition": "wipe",
            "from": 447,
            "duration": 447
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_09_spider_lair.mp4",
            "label": "PRODUKSI 4 TAHUN",
            "transition": "fade",
            "from": 894,
            "duration": 447
          },
          {
            "kind": "infographic",
            "card": "comic_imax_record",
            "bgClip": "miles-beyond/clip_12_skyline_leap.mp4",
            "transition": "glitch",
            "from": 1341,
            "duration": 447
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_08_forest_web.mp4",
            "label": "STANDAR BARU",
            "transition": "wipe",
            "from": 1788,
            "duration": 451
          }
        ]
      },
      {
        "id": "ch3_earth42",
        "label": "BABAK 2 • JEBAKAN EARTH-42",
        "title": "Berhadapan dengan Prowler Miles",
        "audioFile": "miles-beyond/ch3_earth42.mp3",
        "durationSec": 71.001,
        "from": 3934,
        "duration": 2142,
        "visuals": [
          {
            "kind": "clip",
            "file": "miles-beyond/clip_06_override.mp4",
            "label": "LABA-LABA #42",
            "transition": "glitch",
            "from": 0,
            "duration": 428
          },
          {
            "kind": "infographic",
            "card": "detective_earth42_stamps",
            "bgClip": "miles-beyond/clip_10_aaron_note.mp4",
            "transition": "wipe",
            "from": 428,
            "duration": 428
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_10_aaron_note.mp4",
            "label": "PAMAN AARON",
            "transition": "fade",
            "from": 856,
            "duration": 428
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_11_ceiling.mp4",
            "label": "EARTH-42",
            "transition": "glitch",
            "from": 1284,
            "duration": 428
          },
          {
            "kind": "infographic",
            "card": "comic_miles_vs_prowler",
            "bgClip": "miles-beyond/clip_14_train_glitch.mp4",
            "transition": "wipe",
            "from": 1712,
            "duration": 430
          }
        ]
      },
      {
        "id": "ch4_canon",
        "label": "BABAK 3 • MELAWAN CANON EVENTS",
        "title": "Berpacu dengan Waktu Menyelamatkan Ayah",
        "audioFile": "miles-beyond/ch4_canon.mp3",
        "durationSec": 68.493,
        "from": 6076,
        "duration": 2067,
        "visuals": [
          {
            "kind": "clip",
            "file": "miles-beyond/clip_04_dad_call.mp4",
            "label": "JEFFERSON DAVIS",
            "transition": "fade",
            "from": 0,
            "duration": 413
          },
          {
            "kind": "infographic",
            "card": "clay_three_threats",
            "bgClip": "miles-beyond/clip_05_collider.mp4",
            "transition": "wipe",
            "from": 413,
            "duration": 413
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_07_spidey_desk.mp4",
            "label": "SPIDER SOCIETY",
            "transition": "glitch",
            "from": 826,
            "duration": 413
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_08_forest_web.mp4",
            "label": "TIM GWEN STACY",
            "transition": "wipe",
            "from": 1239,
            "duration": 413
          },
          {
            "kind": "infographic",
            "card": "detective_gwen_team",
            "bgClip": "miles-beyond/clip_09_spider_lair.mp4",
            "transition": "fade",
            "from": 1652,
            "duration": 415
          }
        ]
      },
      {
        "id": "ch5_secretwars_comic",
        "label": "BABAK 4 • JEJAK KOMIK SECRET WARS",
        "title": "Kenapa Fans Menghubungkannya ke MCU?",
        "audioFile": "miles-beyond/ch5_secretwars_comic.mp3",
        "durationSec": 75.363,
        "from": 8143,
        "duration": 2273,
        "visuals": [
          {
            "kind": "clip",
            "file": "miles-beyond/clip_13_multiverse.mp4",
            "label": "INCURSION",
            "transition": "glitch",
            "from": 0,
            "duration": 454
          },
          {
            "kind": "infographic",
            "card": "cosmic_multiverse_bridge",
            "bgClip": "miles-beyond/clip_13_multiverse.mp4",
            "transition": "wipe",
            "from": 454,
            "duration": 454
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_14_train_glitch.mp4",
            "label": "SECRET WARS 2015",
            "transition": "glitch",
            "from": 908,
            "duration": 454
          },
          {
            "kind": "infographic",
            "card": "comic_burger_616",
            "bgClip": "miles-beyond/clip_01_brooklyn.mp4",
            "transition": "wipe",
            "from": 1362,
            "duration": 454
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_12_skyline_leap.mp4",
            "label": "PINDAH KE EARTH-616",
            "transition": "fade",
            "from": 1816,
            "duration": 457
          }
        ]
      },
      {
        "id": "ch6_mcu_reality",
        "label": "BABAK 5 • FAKTA RESMI MARVEL & SONY",
        "title": "Apakah Miles Akan Muncul di Secret Wars?",
        "audioFile": "miles-beyond/ch6_mcu_reality.mp3",
        "durationSec": 73.3,
        "from": 10416,
        "duration": 2211,
        "visuals": [
          {
            "kind": "clip",
            "file": "miles-beyond/clip_03_visions.mp4",
            "label": "JADWAL 2027",
            "transition": "wipe",
            "from": 0,
            "duration": 442
          },
          {
            "kind": "infographic",
            "card": "detective_2027_timeline",
            "bgClip": "miles-beyond/clip_02_window.mp4",
            "transition": "fade",
            "from": 442,
            "duration": 442
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_09_spider_lair.mp4",
            "label": "SONY VS MARVEL",
            "transition": "glitch",
            "from": 884,
            "duration": 442
          },
          {
            "kind": "infographic",
            "card": "clay_feige_fact",
            "bgClip": "miles-beyond/clip_05_collider.mp4",
            "transition": "wipe",
            "from": 1326,
            "duration": 442
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_11_ceiling.mp4",
            "label": "ERA BARU MCU",
            "transition": "fade",
            "from": 1768,
            "duration": 443
          }
        ]
      },
      {
        "id": "ch7_verdict",
        "label": "PENUTUP • PREDIKSI & DISKUSI",
        "title": "Era Baru Sang Spider-Man",
        "audioFile": "miles-beyond/ch7_verdict.mp3",
        "durationSec": 69.407,
        "from": 12627,
        "duration": 2094,
        "visuals": [
          {
            "kind": "clip",
            "file": "miles-beyond/clip_12_skyline_leap.mp4",
            "label": "TAHUN BERSEJARAH",
            "transition": "glitch",
            "from": 0,
            "duration": 523
          },
          {
            "kind": "infographic",
            "card": "cinematic_hype_score",
            "bgClip": "miles-beyond/clip_13_multiverse.mp4",
            "transition": "wipe",
            "from": 523,
            "duration": 523
          },
          {
            "kind": "clip",
            "file": "miles-beyond/clip_01_brooklyn.mp4",
            "label": "MASA DEPAN MILES",
            "transition": "fade",
            "from": 1046,
            "duration": 523
          },
          {
            "kind": "infographic",
            "card": "cinematic_debate_outro",
            "bgClip": "miles-beyond/clip_03_visions.mp4",
            "transition": "wipe",
            "from": 1569,
            "duration": 525
          }
        ]
      }
    ],
    "subtitles": [
      {
        "text": "Setelah bikin jutaan penonton menggantung di akhir Across",
        "startSec": 0.12,
        "endSec": 3.757
      },
      {
        "text": "the Spider-Verse, perjalanan Miles Morales akhirnya semakin dekat",
        "startSec": 3.757,
        "endSec": 7.83
      },
      {
        "text": "menuju garis finis lewat Spider-Man: Beyond the Spider-Verse.",
        "startSec": 7.83,
        "endSec": 12.193
      },
      {
        "text": "Tapi tunggu dulu—ini bukan cuma soal bagaimana Miles",
        "startSec": 12.193,
        "endSec": 15.394
      },
      {
        "text": "pulang ke Brooklyn atau menyelamatkan ayahnya.",
        "startSec": 15.394,
        "endSec": 19.03
      },
      {
        "text": "Karena jadwal tayangnya yang jatuh tepat di tahun",
        "startSec": 19.03,
        "endSec": 22.085
      },
      {
        "text": "dua ribu dua puluh tujuh, tahun yang sama",
        "startSec": 22.085,
        "endSec": 24.485
      },
      {
        "text": "dengan puncak Multiverse Saga yaitu Avengers:",
        "startSec": 24.485,
        "endSec": 27.685
      },
      {
        "text": "Secret Wars, teori besar langsung meledak di kalangan",
        "startSec": 27.685,
        "endSec": 30.958
      },
      {
        "text": "penggemar komik maupun penonton film: mungkinkah semesta animasi",
        "startSec": 30.958,
        "endSec": 35.031
      },
      {
        "text": "Miles Morales akhirnya bersinggungan dengan dunia live-action MCU?",
        "startSec": 35.031,
        "endSec": 39.904
      },
      {
        "text": "Di video kali ini, kita bakal bedah tuntas",
        "startSec": 39.904,
        "endSec": 42.377
      },
      {
        "text": "semua fakta terbaru menuju Beyond the Spider-Verse,",
        "startSec": 42.377,
        "endSec": 45.868
      },
      {
        "text": "kilas balik titik penting perjalanan Miles,",
        "startSec": 45.868,
        "endSec": 48.923
      },
      {
        "text": "sampai fakta jujur di balik hubungannya dengan Avengers:",
        "startSec": 48.923,
        "endSec": 52.777
      },
      {
        "text": "Secret Wars. Yuk kita kupas satu per satu!",
        "startSec": 52.777,
        "endSec": 55.905
      },
      {
        "text": "Pertama, mari kita luruskan dulu fakta produksi terbarunya",
        "startSec": 56.62,
        "endSec": 60.199
      },
      {
        "text": "yang sempat bikin fans harap-harap cemas.",
        "startSec": 60.199,
        "endSec": 63.348
      },
      {
        "text": "Setelah mengalami penundaan panjang akibat mogok kerja Hollywood",
        "startSec": 63.348,
        "endSec": 67.428
      },
      {
        "text": "dan kompleksitas animasi yang luar biasa tinggi,",
        "startSec": 67.428,
        "endSec": 70.721
      },
      {
        "text": "Sony akhirnya mengunci tanggal tayang resmi Spider-Man:",
        "startSec": 70.721,
        "endSec": 74.443
      },
      {
        "text": "Beyond the Spider-Verse pada delapan belas Juni dua",
        "startSec": 74.443,
        "endSec": 77.521
      },
      {
        "text": "ribu dua puluh tujuh.",
        "startSec": 77.521,
        "endSec": 79.453
      },
      {
        "text": "Kenapa proses pengerjaannya bisa memakan waktu sampai empat",
        "startSec": 79.453,
        "endSec": 83.175
      },
      {
        "text": "tahun sejak film keduanya?",
        "startSec": 83.175,
        "endSec": 85.466
      },
      {
        "text": "Menurut tim kreatif di balik layar,",
        "startSec": 85.466,
        "endSec": 87.9
      },
      {
        "text": "mereka menolak keras membuat animasi secara terburu-buru.",
        "startSec": 87.9,
        "endSec": 92.123
      },
      {
        "text": "Setiap dimensi baru di film ketiga ini dirancang",
        "startSec": 92.123,
        "endSec": 95.057
      },
      {
        "text": "punya gaya visual, tekstur sapuan kuas,",
        "startSec": 95.057,
        "endSec": 97.706
      },
      {
        "text": "dan ritme frame yang sama sekali berbeda dari",
        "startSec": 97.706,
        "endSec": 100.426
      },
      {
        "text": "sebelumnya. Yang paling gila, Sony mengonfirmasi bahwa Beyond",
        "startSec": 100.426,
        "endSec": 104.148
      },
      {
        "text": "the Spider-Verse akan mencetak sejarah sebagai film animasi",
        "startSec": 104.148,
        "endSec": 107.798
      },
      {
        "text": "layar lebar pertama di dunia yang difilmkan dan",
        "startSec": 107.798,
        "endSec": 110.661
      },
      {
        "text": "dirancang penuh secara khusus untuk format IMAX.",
        "startSec": 110.661,
        "endSec": 114.312
      },
      {
        "text": "Dengan duet sutradara Bob Persichetti dan Justin K.",
        "startSec": 114.312,
        "endSec": 118.105
      },
      {
        "text": "Thompson, serta naskah dari Phil Lord,",
        "startSec": 118.105,
        "endSec": 120.682
      },
      {
        "text": "Christopher Miller, dan David Callaham, film ini jelas",
        "startSec": 120.682,
        "endSec": 123.903
      },
      {
        "text": "disiapkan bukan sekadar penutup trilogi, melainkan standar baru",
        "startSec": 123.903,
        "endSec": 127.84
      },
      {
        "text": "bagi sejarah film animasi modern.",
        "startSec": 127.84,
        "endSec": 130.56
      },
      {
        "text": "Sekarang kita masuk ke inti ceritanya.",
        "startSec": 131.253,
        "endSec": 134.366
      },
      {
        "text": "Kalau kalian ingat awal mula perjalanan Miles di",
        "startSec": 134.366,
        "endSec": 137.404
      },
      {
        "text": "Into the Spider-Verse, semuanya bermula dari satu gigitan",
        "startSec": 137.404,
        "endSec": 140.962
      },
      {
        "text": "laba-laba bernomor empat puluh dua yang ternyata bukan",
        "startSec": 140.962,
        "endSec": 144.371
      },
      {
        "text": "berasal dari semestanya sendiri.",
        "startSec": 144.371,
        "endSec": 147.187
      },
      {
        "text": "Laba-laba itu tertarik lewat mesin collider dari semesta",
        "startSec": 147.187,
        "endSec": 150.744
      },
      {
        "text": "lain bernama Earth-42.",
        "startSec": 150.744,
        "endSec": 152.819
      },
      {
        "text": "Nah, di akhir film kedua, saat Miles mencoba",
        "startSec": 152.819,
        "endSec": 155.413
      },
      {
        "text": "pulang memakai mesin Go-Home, mesin itu justru membaca",
        "startSec": 155.413,
        "endSec": 158.748
      },
      {
        "text": "DNA laba-laba di tubuhnya dan melempar Miles ke",
        "startSec": 158.748,
        "endSec": 161.638
      },
      {
        "text": "Earth-42, sebuah dunia gelap tanpa Spider-Man yang dikuasai",
        "startSec": 161.638,
        "endSec": 165.27
      },
      {
        "text": "para penjahat. Di sana, ayahnya, Jefferson Davis,",
        "startSec": 165.27,
        "endSec": 168.531
      },
      {
        "text": "sudah meninggal dunia, sementara Paman Aaron justru masih",
        "startSec": 168.531,
        "endSec": 172.162
      },
      {
        "text": "hidup. Puncak kengeriannya adalah saat Miles berhadapan langsung",
        "startSec": 172.162,
        "endSec": 176.312
      },
      {
        "text": "dengan versi alternatif dirinya sendiri yang tidak pernah",
        "startSec": 176.312,
        "endSec": 180.018
      },
      {
        "text": "digigit laba-laba, melainkan tumbuh menjadi sosok dingin dan",
        "startSec": 180.018,
        "endSec": 183.797
      },
      {
        "text": "berbahaya: Prowler Miles.",
        "startSec": 183.797,
        "endSec": 186.095
      },
      {
        "text": "Konflik ini bakal jadi cermin emosional paling tajam",
        "startSec": 186.095,
        "endSec": 189.43
      },
      {
        "text": "di Beyond the Spider-Verse—Miles harus melihat langsung seperti",
        "startSec": 189.43,
        "endSec": 193.432
      },
      {
        "text": "apa hidupnya jika dulu takdir sedikit saja meleset,",
        "startSec": 193.432,
        "endSec": 196.989
      },
      {
        "text": "sekaligus mencari cara melarikan diri sebelum semuanya terlambat.",
        "startSec": 196.989,
        "endSec": 201.954
      },
      {
        "text": "Masalah Miles di film ketiga ini berlapis-lapis dan",
        "startSec": 202.653,
        "endSec": 205.862
      },
      {
        "text": "terasa mustahil. Di satu sisi, ia sedang diburu",
        "startSec": 205.862,
        "endSec": 208.697
      },
      {
        "text": "habis-habisan oleh Miguel O'Hara bersama ribuan anggota Spider",
        "startSec": 208.697,
        "endSec": 212.651
      },
      {
        "text": "Society yang yakin bahwa menyelamatkan Jefferson Davis akan",
        "startSec": 212.651,
        "endSec": 216.531
      },
      {
        "text": "merusak Canon Event dan menghancurkan seluruh realitas.",
        "startSec": 216.531,
        "endSec": 220.858
      },
      {
        "text": "Di sisi lain, The Spot kini sudah berevolusi",
        "startSec": 220.858,
        "endSec": 223.544
      },
      {
        "text": "dari penjahat receh menjadi ancaman kosmik yang sanggup",
        "startSec": 223.544,
        "endSec": 227.125
      },
      {
        "text": "merobek batas dimensi dan mengincar keluarga Miles di",
        "startSec": 227.125,
        "endSec": 230.557
      },
      {
        "text": "Brooklyn. Untungnya, Miles tidak benar-benar sendirian.",
        "startSec": 230.557,
        "endSec": 234.735
      },
      {
        "text": "Gwen Stacy telah mengumpulkan geng pemberontaknya sendiri—mulai dari",
        "startSec": 234.735,
        "endSec": 239.212
      },
      {
        "text": "Peter B. Parker, Hobie Brown alias Spider-Punk,",
        "startSec": 239.212,
        "endSec": 242.346
      },
      {
        "text": "Pavitr Prabhakar, sampai Spider-Man Noir—untuk menerobos batas semesta",
        "startSec": 242.346,
        "endSec": 246.822
      },
      {
        "text": "dan menebus kesalahan mereka kepada Miles.",
        "startSec": 246.822,
        "endSec": 250.254
      },
      {
        "text": "Jujur, dinamika kepercayaan yang sempat retak antara Miles",
        "startSec": 250.254,
        "endSec": 253.985
      },
      {
        "text": "dan Gwen ini bakal jadi jantung emosional paling",
        "startSec": 253.985,
        "endSec": 257.044
      },
      {
        "text": "kuat. Penonton tidak cuma menunggu pertarungan visual yang",
        "startSec": 257.044,
        "endSec": 260.774
      },
      {
        "text": "memanjakan mata, tapi juga pembuktian apakah Miles benar-benar",
        "startSec": 260.774,
        "endSec": 264.728
      },
      {
        "text": "bisa menulis takdirnya sendiri tanpa harus mengorbankan orang",
        "startSec": 264.728,
        "endSec": 268.757
      },
      {
        "text": "yang paling ia cintai.",
        "startSec": 268.757,
        "endSec": 270.846
      },
      {
        "text": "Nah, sekarang kita masuk ke bagian yang paling",
        "startSec": 271.553,
        "endSec": 274.426
      },
      {
        "text": "sering jadi bahan perdebatan panas di internet:",
        "startSec": 274.426,
        "endSec": 277.828
      },
      {
        "text": "apa hubungannya perjalanan Miles Morales di Beyond the",
        "startSec": 277.828,
        "endSec": 281.38
      },
      {
        "text": "Spider-Verse dengan Avengers: Secret Wars?",
        "startSec": 281.38,
        "endSec": 284.782
      },
      {
        "text": "Kalau kita menarik benang merah ke komik Marvel",
        "startSec": 284.782,
        "endSec": 287.806
      },
      {
        "text": "tahun dua ribu lima belas, peran Miles Morales",
        "startSec": 287.806,
        "endSec": 290.678
      },
      {
        "text": "di event Secret Wars sebenarnya sangat krusial.",
        "startSec": 290.678,
        "endSec": 294.458
      },
      {
        "text": "Saat tabrakan antar-semesta atau Incursion menghancurkan hampir seluruh",
        "startSec": 294.458,
        "endSec": 299.22
      },
      {
        "text": "multiverse, Miles adalah salah satu penyintas dari semesta",
        "startSec": 299.22,
        "endSec": 303
      },
      {
        "text": "Ultimate yang berhasil masuk ke Battleworld ciptaan Doctor",
        "startSec": 303,
        "endSec": 306.855
      },
      {
        "text": "Doom. Bahkan, lewat satu tindakan sederhana yang manusiawi—memberikan",
        "startSec": 306.855,
        "endSec": 311.315
      },
      {
        "text": "burger kepada Molecule Man yang kelaparan—Miles mendapat balasan",
        "startSec": 311.315,
        "endSec": 315.548
      },
      {
        "text": "luar biasa: ketika semesta utama Earth-616 dibangun ulang",
        "startSec": 315.548,
        "endSec": 319.177
      },
      {
        "text": "setelah Secret Wars berakhir, Miles beserta seluruh keluarganya",
        "startSec": 319.177,
        "endSec": 323.334
      },
      {
        "text": "ikut dipindahkan secara permanen ke semesta utama Marvel",
        "startSec": 323.334,
        "endSec": 327.038
      },
      {
        "text": "dan hidup berdampingan dengan para Avengers!",
        "startSec": 327.038,
        "endSec": 330.667
      },
      {
        "text": "Sejarah komik inilah yang membuat banyak penggemar langsung",
        "startSec": 330.667,
        "endSec": 334.597
      },
      {
        "text": "melihat pola kemiripan: Beyond the Spider-Verse tayang Juni",
        "startSec": 334.597,
        "endSec": 338.377
      },
      {
        "text": "dua ribu dua puluh tujuh, hanya enam bulan",
        "startSec": 338.377,
        "endSec": 340.947
      },
      {
        "text": "sebelum Avengers: Secret Wars meluncur pada Desember dua",
        "startSec": 340.947,
        "endSec": 344.576
      },
      {
        "text": "ribu dua puluh tujuh.",
        "startSec": 344.576,
        "endSec": 346.617
      },
      {
        "text": "Tapi sebagai pengulas yang objektif, kita harus memisahkan",
        "startSec": 347.32,
        "endSec": 350.963
      },
      {
        "text": "antara teori seru penggemar dan fakta resmi di",
        "startSec": 350.963,
        "endSec": 353.804
      },
      {
        "text": "balik meja studio.",
        "startSec": 353.804,
        "endSec": 355.625
      },
      {
        "text": "Meski banyak promo dan easter egg glitch yang",
        "startSec": 355.625,
        "endSec": 358.394
      },
      {
        "text": "sempat bikin fans berharap ada jembatan langsung menuju",
        "startSec": 358.394,
        "endSec": 361.891
      },
      {
        "text": "dunia live-action, Presiden Marvel Studios, Kevin Feige,",
        "startSec": 361.891,
        "endSec": 365.606
      },
      {
        "text": "sudah memberikan pernyataan yang sangat jelas mengenai posisi",
        "startSec": 365.606,
        "endSec": 369.54
      },
      {
        "text": "Miles Morales. Feige menegaskan bahwa karakter Miles Morales",
        "startSec": 369.54,
        "endSec": 373.329
      },
      {
        "text": "saat ini masih berada sepenuhnya di bawah kendali",
        "startSec": 373.329,
        "endSec": 376.389
      },
      {
        "text": "kreatif Sony bersama Amy Pascal, Phil Lord,",
        "startSec": 376.389,
        "endSec": 379.303
      },
      {
        "text": "dan Christopher Miller.",
        "startSec": 379.303,
        "endSec": 381.488
      },
      {
        "text": "Karena itu, Marvel Studios memastikan Miles Morales tidak",
        "startSec": 381.488,
        "endSec": 385.058
      },
      {
        "text": "termasuk dalam jajaran karakter live-action untuk Avengers:",
        "startSec": 385.058,
        "endSec": 389.138
      },
      {
        "text": "Secret Wars. Namun bukan berarti pintunya tertutup selamanya!",
        "startSec": 389.138,
        "endSec": 393.655
      },
      {
        "text": "Secara strategis, justru sangat masuk akal bagi Sony",
        "startSec": 393.655,
        "endSec": 396.861
      },
      {
        "text": "dan Marvel untuk membiarkan trilogi animasi Spider-Verse tamat",
        "startSec": 396.861,
        "endSec": 400.795
      },
      {
        "text": "dengan sempurna pada Juni dua ribu dua puluh",
        "startSec": 400.795,
        "endSec": 403.49
      },
      {
        "text": "tujuh terlebih dahulu.",
        "startSec": 403.49,
        "endSec": 405.603
      },
      {
        "text": "Setelah kisah animasinya resmi selesai dan multiverse MCU",
        "startSec": 405.603,
        "endSec": 409.246
      },
      {
        "text": "di-reset pasca-Secret Wars, barulah momen paling bersih dan",
        "startSec": 409.246,
        "endSec": 412.816
      },
      {
        "text": "paling aman untuk memperkenalkan Miles Morales versi live-action",
        "startSec": 412.816,
        "endSec": 416.895
      },
      {
        "text": "sebagai penerus Peter Parker di era baru MCU.",
        "startSec": 416.895,
        "endSec": 420.32
      },
      {
        "text": "Jadi kalau kita tarik kesimpulan besarnya,",
        "startSec": 421.02,
        "endSec": 423.968
      },
      {
        "text": "tahun dua ribu dua puluh tujuh bakal menjadi",
        "startSec": 423.968,
        "endSec": 426.629
      },
      {
        "text": "tahun paling bersejarah bagi penggemar multiverse Marvel dan",
        "startSec": 426.629,
        "endSec": 430.44
      },
      {
        "text": "Spider-Man. Di bulan Juni, kita akan menyaksikan puncak",
        "startSec": 430.44,
        "endSec": 433.676
      },
      {
        "text": "emosional perjalanan Miles Morales menghadapi Prowler,",
        "startSec": 433.676,
        "endSec": 437.488
      },
      {
        "text": "The Spot, dan Spider Society dalam skala IMAX",
        "startSec": 437.488,
        "endSec": 440.149
      },
      {
        "text": "yang belum pernah ada sebelumnya di dunia animasi.",
        "startSec": 440.149,
        "endSec": 443.888
      },
      {
        "text": "Lalu di bulan Desember, kita akan melihat kehancuran",
        "startSec": 443.888,
        "endSec": 447.052
      },
      {
        "text": "dan kelahiran ulang multiverse lewat Avengers:",
        "startSec": 447.052,
        "endSec": 450.288
      },
      {
        "text": "Secret Wars. Meskipun keduanya berjalan di jalurnya masing-masing",
        "startSec": 450.288,
        "endSec": 454.315
      },
      {
        "text": "tanpa crossover paksaan, selesainya trilogi Beyond the Spider-Verse",
        "startSec": 454.315,
        "endSec": 458.486
      },
      {
        "text": "adalah langkah terakhir yang paling dinanti sebelum akhirnya",
        "startSec": 458.486,
        "endSec": 462.297
      },
      {
        "text": "kita bisa melihat Miles Morales melompat ke layar",
        "startSec": 462.297,
        "endSec": 465.318
      },
      {
        "text": "live-action suatu hari nanti.",
        "startSec": 465.318,
        "endSec": 467.763
      },
      {
        "text": "Kalau menurut kalian sendiri gimana: lebih keren kalau",
        "startSec": 467.763,
        "endSec": 471.071
      },
      {
        "text": "Miles Morales tetap fokus menamatkan kisah epiknya di",
        "startSec": 471.071,
        "endSec": 474.379
      },
      {
        "text": "Spider-Verse dulu, atau kalian tetap berharap ada kejutan",
        "startSec": 474.379,
        "endSec": 477.83
      },
      {
        "text": "cameo lintas dimensi di Avengers: Secret Wars?",
        "startSec": 477.83,
        "endSec": 481.282
      },
      {
        "text": "Tulis teori dan prediksi kalian di kolom komentar,",
        "startSec": 481.282,
        "endSec": 484.662
      },
      {
        "text": "dan jangan lupa subscribe biar nggak ketinggalan pembahasan",
        "startSec": 484.662,
        "endSec": 488.401
      },
      {
        "text": "film berikutnya!",
        "startSec": 488.401,
        "endSec": 490.127
      }
    ]
  },
  "portrait": {
    "id": "MilesBeyondSecretWarsPortrait",
    "fps": 30,
    "totalFrames": 1997,
    "audioFile": "miles-beyond/portrait_vo.mp3",
    "audioDurationSec": 65.776,
    "visuals": [
      {
        "kind": "clip",
        "file": "miles-beyond/clip_12_skyline_leap.mp4",
        "label": "18 JUNI 2027",
        "transition": "glitch",
        "from": 0,
        "duration": 285
      },
      {
        "kind": "infographic",
        "card": "clay_release_facts",
        "bgClip": "miles-beyond/clip_05_collider.mp4",
        "transition": "wipe",
        "from": 285,
        "duration": 285
      },
      {
        "kind": "clip",
        "file": "miles-beyond/clip_10_aaron_note.mp4",
        "label": "EARTH-42",
        "transition": "glitch",
        "from": 570,
        "duration": 285
      },
      {
        "kind": "infographic",
        "card": "detective_earth42_stamps",
        "bgClip": "miles-beyond/clip_11_ceiling.mp4",
        "transition": "wipe",
        "from": 855,
        "duration": 285
      },
      {
        "kind": "clip",
        "file": "miles-beyond/clip_13_multiverse.mp4",
        "label": "SECRET WARS 2027",
        "transition": "glitch",
        "from": 1140,
        "duration": 285
      },
      {
        "kind": "infographic",
        "card": "detective_2027_timeline",
        "bgClip": "miles-beyond/clip_14_train_glitch.mp4",
        "transition": "wipe",
        "from": 1425,
        "duration": 285
      },
      {
        "kind": "infographic",
        "card": "cinematic_debate_outro",
        "bgClip": "miles-beyond/clip_03_visions.mp4",
        "transition": "fade",
        "from": 1710,
        "duration": 287
      }
    ],
    "subtitles": [
      {
        "text": "Tahun dua ribu dua",
        "startSec": 0.12,
        "endSec": 1.189
      },
      {
        "text": "puluh tujuh bakal jadi",
        "startSec": 1.189,
        "endSec": 2.542
      },
      {
        "text": "tahun paling gila buat",
        "startSec": 2.542,
        "endSec": 3.896
      },
      {
        "text": "fans Spider-Man! Spider-Man: Beyond",
        "startSec": 3.896,
        "endSec": 5.891
      },
      {
        "text": "the Spider-Verse resmi tayang",
        "startSec": 5.891,
        "endSec": 7.672
      },
      {
        "text": "delapan belas Juni dua",
        "startSec": 7.672,
        "endSec": 9.026
      },
      {
        "text": "ribu dua puluh tujuh,",
        "startSec": 9.026,
        "endSec": 10.593
      },
      {
        "text": "dan mencetak sejarah sebagai",
        "startSec": 10.593,
        "endSec": 12.375
      },
      {
        "text": "film animasi pertama yang",
        "startSec": 12.375,
        "endSec": 13.942
      },
      {
        "text": "difilmkan penuh untuk IMAX!",
        "startSec": 13.942,
        "endSec": 16.293
      },
      {
        "text": "Di babak terakhir ini,",
        "startSec": 16.293,
        "endSec": 17.932
      },
      {
        "text": "Miles Morales terjebak di",
        "startSec": 17.932,
        "endSec": 19.499
      },
      {
        "text": "Earth-42 dan harus berhadapan",
        "startSec": 19.499,
        "endSec": 21.28
      },
      {
        "text": "langsung dengan versi jahat",
        "startSec": 21.28,
        "endSec": 22.99
      },
      {
        "text": "dirinya sendiri sebagai Prowler,",
        "startSec": 22.99,
        "endSec": 25.342
      },
      {
        "text": "sambil diburu Spider Society",
        "startSec": 25.342,
        "endSec": 27.123
      },
      {
        "text": "dan berpacu menyelamatkan ayahnya",
        "startSec": 27.123,
        "endSec": 29.26
      },
      {
        "text": "dari ancaman The Spot.",
        "startSec": 29.26,
        "endSec": 31.255
      },
      {
        "text": "Nah, karena tayangnya cuma",
        "startSec": 31.255,
        "endSec": 32.823
      },
      {
        "text": "enam bulan sebelum Avengers:",
        "startSec": 32.823,
        "endSec": 34.889
      },
      {
        "text": "Secret Wars, banyak fans",
        "startSec": 34.889,
        "endSec": 36.314
      },
      {
        "text": "berharap Miles bakal ikut",
        "startSec": 36.314,
        "endSec": 37.881
      },
      {
        "text": "masuk ke semesta utama",
        "startSec": 37.881,
        "endSec": 39.235
      },
      {
        "text": "MCU seperti di komik",
        "startSec": 39.235,
        "endSec": 40.446
      },
      {
        "text": "Secret Wars dua ribu",
        "startSec": 40.446,
        "endSec": 41.657
      },
      {
        "text": "lima belas. Faktanya, Kevin",
        "startSec": 41.657,
        "endSec": 43.225
      },
      {
        "text": "Feige menegaskan Miles belum",
        "startSec": 43.225,
        "endSec": 45.006
      },
      {
        "text": "akan muncul di Secret",
        "startSec": 45.006,
        "endSec": 46.288
      },
      {
        "text": "Wars karena masih sepenuhnya",
        "startSec": 46.288,
        "endSec": 48.069
      },
      {
        "text": "dipegang Sony—tapi justru setelah",
        "startSec": 48.069,
        "endSec": 50.136
      },
      {
        "text": "trilogi animasinya tamat dan",
        "startSec": 50.136,
        "endSec": 51.917
      },
      {
        "text": "multiverse di-reset, pintu live-action",
        "startSec": 51.917,
        "endSec": 54.197
      },
      {
        "text": "Miles Morales di MCU",
        "startSec": 54.197,
        "endSec": 55.408
      },
      {
        "text": "bakal terbuka lebar!",
        "startSec": 55.408,
        "endSec": 57.332
      },
      {
        "text": "Menurut kalian, lebih setuju",
        "startSec": 57.332,
        "endSec": 59.042
      },
      {
        "text": "Miles fokus tamat di",
        "startSec": 59.042,
        "endSec": 60.253
      },
      {
        "text": "Spider-Verse dulu atau kejutan",
        "startSec": 60.253,
        "endSec": 62.105
      },
      {
        "text": "cameo di Secret Wars?",
        "startSec": 62.105,
        "endSec": 64.029
      },
      {
        "text": "Komen di bawah!",
        "startSec": 64.029,
        "endSec": 65.596
      }
    ]
  }
};
