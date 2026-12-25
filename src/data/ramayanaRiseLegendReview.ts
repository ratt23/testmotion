export interface ReviewVisualBlock {
  kind: "clip" | "infographic";
  file?: string;
  label?: string;
  card?: string;
  from: number;
  duration: number;
}

export interface ReviewChapter {
  id: string;
  label: string;
  title: string;
  audioFile: string;
  durationSec: number;
  from: number;
  duration: number;
  visuals: ReviewVisualBlock[];
}

export interface ReviewSubtitle {
  text: string;
  startSec: number;
  endSec: number;
}

export interface ReviewFilmLandscapeData {
  id: string;
  fps: number;
  totalFrames: number;
  totalDurationSec: number;
  filmTitle: string;
  chapters: ReviewChapter[];
  subtitles: ReviewSubtitle[];
}

export const RAMAYANA_REVIEW_DATA: ReviewFilmLandscapeData = {
  "id": "RamayanaRiseLegendReview",
  "fps": 30,
  "totalFrames": 13336,
  "totalDurationSec": 444.53,
  "filmTitle": "Ramayana: Rise of a Legend (2026)",
  "chapters": [
    {
      "id": "ch1_hook",
      "label": "HOOK & OPENING REVIEW",
      "title": "Kisah Agung yang Tidak Hitam-Putih",
      "audioFile": "ramayana-review/ch1_hook.mp3",
      "durationSec": 48.222,
      "from": 0,
      "duration": 1459,
      "visuals": [
        {
          "kind": "clip",
          "file": "ramayana-review/clip_01_eagle_sky.mp4",
          "label": "SKALA KOSMIK",
          "from": 0,
          "duration": 243
        },
        {
          "kind": "infographic",
          "card": "intro_overview",
          "from": 243,
          "duration": 243
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_04_ravana_mountain.mp4",
          "label": "RAVANA (YASH)",
          "from": 486,
          "duration": 243
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_08_rama_sita.mp4",
          "label": "RAMA & SITA",
          "from": 729,
          "duration": 243
        },
        {
          "kind": "infographic",
          "card": "story_roadmap",
          "from": 972,
          "duration": 243
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_03_war_palace.mp4",
          "label": "PERANG PARA DEWA",
          "from": 1215,
          "duration": 244
        }
      ]
    },
    {
      "id": "ch2_ravana",
      "label": "BABAK 1 • BANGKITNYA RAVANA",
      "title": "Celah Takdir di Balik Kesaktian",
      "audioFile": "ramayana-review/ch2_ravana.mp3",
      "durationSec": 79.151,
      "from": 1459,
      "duration": 2387,
      "visuals": [
        {
          "kind": "clip",
          "file": "ramayana-review/clip_03_war_palace.mp4",
          "label": "DEVAS VS ASURAS",
          "from": 0,
          "duration": 298
        },
        {
          "kind": "infographic",
          "card": "cosmic_conflict",
          "from": 298,
          "duration": 298
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_04_ravana_mountain.mp4",
          "label": "SOSOK RAVANA",
          "from": 596,
          "duration": 298
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_02_ravana_penance.mp4",
          "label": "PERTAPAAN EKSTREM",
          "from": 894,
          "duration": 298
        },
        {
          "kind": "infographic",
          "card": "ravana_loophole",
          "from": 1192,
          "duration": 298
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_12_ravana_closeup.mp4",
          "label": "RAJA LANKA",
          "from": 1490,
          "duration": 298
        },
        {
          "kind": "infographic",
          "card": "review_note_ravana",
          "from": 1788,
          "duration": 298
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_02_ravana_penance.mp4",
          "label": "AMBIGUITAS TAKDIR",
          "from": 2086,
          "duration": 301
        }
      ]
    },
    {
      "id": "ch3_rama",
      "label": "BABAK 2 • JALAN DHARMA RAMA",
      "title": "Pangeran yang Memilih Kesetiaan",
      "audioFile": "ramayana-review/ch3_rama.mp3",
      "durationSec": 86.518,
      "from": 3846,
      "duration": 2608,
      "visuals": [
        {
          "kind": "clip",
          "file": "ramayana-review/clip_07_rama_lakshman.mp4",
          "label": "AYODHYA",
          "from": 0,
          "duration": 372
        },
        {
          "kind": "infographic",
          "card": "rama_vs_ravana",
          "from": 372,
          "duration": 372
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_06_forest_armor.mp4",
          "label": "RAMA & LAKSHMAN",
          "from": 744,
          "duration": 372
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_08_rama_sita.mp4",
          "label": "RAMA & SITA",
          "from": 1116,
          "duration": 372
        },
        {
          "kind": "infographic",
          "card": "char_sita",
          "from": 1488,
          "duration": 372
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_09_rama_sita_night.mp4",
          "label": "IKATAN EMOSIONAL",
          "from": 1860,
          "duration": 372
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_08_rama_sita.mp4",
          "label": "HARAPAN AYODHYA",
          "from": 2232,
          "duration": 376
        }
      ]
    },
    {
      "id": "ch4_exile",
      "label": "BABAK 3 • PENGASINGAN 14 TAHUN",
      "title": "Harga Sebuah Janji Istana",
      "audioFile": "ramayana-review/ch4_exile.mp3",
      "durationSec": 77.322,
      "from": 6454,
      "duration": 2332,
      "visuals": [
        {
          "kind": "clip",
          "file": "ramayana-review/clip_05_dasharatha.mp4",
          "label": "RAJA DASHARATHA",
          "from": 0,
          "duration": 333
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_10_exile_decree.mp4",
          "label": "JANJI MASA LALU",
          "from": 333,
          "duration": 333
        },
        {
          "kind": "infographic",
          "card": "exile_timeline",
          "from": 666,
          "duration": 333
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_11_exile_farewell.mp4",
          "label": "PENGASINGAN 14 TAHUN",
          "from": 999,
          "duration": 333
        },
        {
          "kind": "infographic",
          "card": "review_note_rama",
          "from": 1332,
          "duration": 333
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_13_exile_forest.mp4",
          "label": "MASUK HUTAN LIAR",
          "from": 1665,
          "duration": 333
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_11_exile_farewell.mp4",
          "label": "KESETIAAN SITA",
          "from": 1998,
          "duration": 334
        }
      ]
    },
    {
      "id": "ch5_climax",
      "label": "BABAK 4 • BAYANGAN DI HUTAN",
      "title": "Benturan Takdir yang Tak Terhindarkan",
      "audioFile": "ramayana-review/ch5_climax.mp3",
      "durationSec": 74.998,
      "from": 8786,
      "duration": 2262,
      "visuals": [
        {
          "kind": "clip",
          "file": "ramayana-review/clip_13_exile_forest.mp4",
          "label": "HUTAN PENGASINGAN",
          "from": 0,
          "duration": 323
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_15_ravana_forest.mp4",
          "label": "ANCAMAN LANKA",
          "from": 323,
          "duration": 323
        },
        {
          "kind": "infographic",
          "card": "tension_meter",
          "from": 646,
          "duration": 323
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_12_ravana_closeup.mp4",
          "label": "DUA KUTUB BERTEMU",
          "from": 969,
          "duration": 323
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_14_jatayu_fall.mp4",
          "label": "AKSI JATAYU",
          "from": 1292,
          "duration": 323
        },
        {
          "kind": "infographic",
          "card": "review_note_pacing",
          "from": 1615,
          "duration": 323
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_16_title_end.mp4",
          "label": "AKHIR BAGIAN 1",
          "from": 1938,
          "duration": 324
        }
      ]
    },
    {
      "id": "ch6_verdict",
      "label": "REVIEW & PESAN MORAL",
      "title": "Kesimpulan & Penilaian Akhir",
      "audioFile": "ramayana-review/ch6_verdict.mp3",
      "durationSec": 74.371,
      "from": 11048,
      "duration": 2243,
      "visuals": [
        {
          "kind": "clip",
          "file": "ramayana-review/clip_01_eagle_sky.mp4",
          "label": "AUDIO & VISUAL",
          "from": 0,
          "duration": 320
        },
        {
          "kind": "infographic",
          "card": "pros_cons",
          "from": 320,
          "duration": 320
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_04_ravana_mountain.mp4",
          "label": "MAGNET FILM",
          "from": 640,
          "duration": 320
        },
        {
          "kind": "infographic",
          "card": "final_score",
          "from": 960,
          "duration": 320
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_09_rama_sita_night.mp4",
          "label": "PESAN MORAL",
          "from": 1280,
          "duration": 320
        },
        {
          "kind": "infographic",
          "card": "moral_outro",
          "from": 1600,
          "duration": 320
        },
        {
          "kind": "clip",
          "file": "ramayana-review/clip_16_title_end.mp4",
          "label": "PART 2 MENUNGGU",
          "from": 1920,
          "duration": 323
        }
      ]
    }
  ],
  "subtitles": [
    {
      "text": "Kalau biasanya film epik mitologi langsung memisahkan mana",
      "startSec": 0.15,
      "endSec": 3.643
    },
    {
      "text": "pahlawan suci dan mana penjahat murni sejak menit",
      "startSec": 3.643,
      "endSec": 6.519
    },
    {
      "text": "pertama, Ramayana: Rise of a Legend justru berani",
      "startSec": 6.519,
      "endSec": 9.259
    },
    {
      "text": "mengambil jalur yang jauh lebih berani dan emosional.",
      "startSec": 9.259,
      "endSec": 13.025
    },
    {
      "text": "Film berdurasi lebih dari tiga jam ini bukan",
      "startSec": 13.025,
      "endSec": 15.559
    },
    {
      "text": "cuma memamerkan skala visual megah, kostum emas,",
      "startSec": 15.559,
      "endSec": 18.641
    },
    {
      "text": "atau pertempuran para dewa.",
      "startSec": 18.641,
      "endSec": 20.901
    },
    {
      "text": "Jujur, yang bikin film ini terasa beda banget",
      "startSec": 20.901,
      "endSec": 23.435
    },
    {
      "text": "adalah cara sutradaranya memperlakukan antagonis utamanya,",
      "startSec": 23.435,
      "endSec": 27.339
    },
    {
      "text": "Ravana, sebagai sosok yang lahir dari luka,",
      "startSec": 27.339,
      "endSec": 30.079
    },
    {
      "text": "ambisi, dan rasa tidak adil.",
      "startSec": 30.079,
      "endSec": 32.27
    },
    {
      "text": "Hari ini kita bakal mengulas sekaligus menceritakan alur",
      "startSec": 32.27,
      "endSec": 35.626
    },
    {
      "text": "lengkap bagian pertamanya, dari pertapaan mengerikan di puncak",
      "startSec": 35.626,
      "endSec": 39.324
    },
    {
      "text": "gunung, pengasingan empat belas tahun yang menyayat hati,",
      "startSec": 39.324,
      "endSec": 42.954
    },
    {
      "text": "sampai detik-detik yang memicu perang terbesar sepanjang sejarah",
      "startSec": 42.954,
      "endSec": 46.789
    },
    {
      "text": "mitologi.",
      "startSec": 46.789,
      "endSec": 48.022
    },
    {
      "text": "Cerita dibuka dengan konflik kosmik panjang antara bangsa",
      "startSec": 48.783,
      "endSec": 52.12
    },
    {
      "text": "Deva dan kaum Asura.",
      "startSec": 52.12,
      "endSec": 53.854
    },
    {
      "text": "Di tengah penindasan dan ketimpangan kekuasaan langit,",
      "startSec": 53.854,
      "endSec": 57.324
    },
    {
      "text": "lahirlah sosok Ravana yang diperankan dengan kharisma luar",
      "startSec": 57.324,
      "endSec": 60.727
    },
    {
      "text": "biasa oleh Yash.",
      "startSec": 60.727,
      "endSec": 62.262
    },
    {
      "text": "Alih-alih langsung digambarkan sebagai raja iblis yang haus",
      "startSec": 62.262,
      "endSec": 65.665
    },
    {
      "text": "darah tanpa alasan, Ravana di awal cerita justru",
      "startSec": 65.665,
      "endSec": 68.333
    },
    {
      "text": "tampak seperti pemimpin yang bertekad membebaskan kaumnya dari",
      "startSec": 68.333,
      "endSec": 72.003
    },
    {
      "text": "rasa hina. Demi mendapatkan kekuatan untuk melawan ketidakadilan",
      "startSec": 72.003,
      "endSec": 75.74
    },
    {
      "text": "itu, Ravana menjalani pertapaan luar biasa brutal di",
      "startSec": 75.74,
      "endSec": 78.676
    },
    {
      "text": "puncak tebing beku yang diterpa badai.",
      "startSec": 78.676,
      "endSec": 81.478
    },
    {
      "text": "Ia rela mendorong batas tubuh dan jiwanya sampai",
      "startSec": 81.478,
      "endSec": 84.214
    },
    {
      "text": "mengguncang alam semesta.",
      "startSec": 84.214,
      "endSec": 86.349
    },
    {
      "text": "Kesungguhan itulah yang akhirnya membuat Dewa Brahma turun",
      "startSec": 86.349,
      "endSec": 89.752
    },
    {
      "text": "dan mengabulkan satu anugerah besar.",
      "startSec": 89.752,
      "endSec": 92.488
    },
    {
      "text": "Ravana memang tidak diizinkan menjadi makhluk abadi sepenuhnya,",
      "startSec": 92.488,
      "endSec": 96.491
    },
    {
      "text": "namun dengan kecerdikannya, ia memilih celah takdir yang",
      "startSec": 96.491,
      "endSec": 99.694
    },
    {
      "text": "sangat licik: tidak ada satu pun dewa,",
      "startSec": 99.694,
      "endSec": 102.029
    },
    {
      "text": "iblis, atau makhluk langit yang sanggup membunuhnya.",
      "startSec": 102.029,
      "endSec": 105.632
    },
    {
      "text": "Ia merasa hanya satu jenis makhluk yang terlalu",
      "startSec": 105.632,
      "endSec": 108.301
    },
    {
      "text": "lemah untuk perlu ditakuti, yaitu manusia biasa.",
      "startSec": 108.301,
      "endSec": 111.637
    },
    {
      "text": "Nah, di titik inilah menurut gue penulisan filmnya",
      "startSec": 111.637,
      "endSec": 114.44
    },
    {
      "text": "terasa cerdas. Kesombongan Ravana yang meremehkan manusia justru",
      "startSec": 114.44,
      "endSec": 118.176
    },
    {
      "text": "menjadi benih kehancurannya sendiri.",
      "startSec": 118.176,
      "endSec": 120.979
    },
    {
      "text": "Setelah anugerah itu turun, Ravana mendirikan kerajaan megah",
      "startSec": 120.979,
      "endSec": 124.448
    },
    {
      "text": "Lanka dan menantang langit tanpa rasa takut.",
      "startSec": 124.448,
      "endSec": 127.584
    },
    {
      "text": "Sementara kekuasaan Ravana menjulang tinggi di Lanka,",
      "startSec": 128.35,
      "endSec": 132.654
    },
    {
      "text": "di belahan dunia lain tumbuhlah Pangeran Rama dari",
      "startSec": 132.654,
      "endSec": 136.283
    },
    {
      "text": "Ayodhya, yang diperankan oleh Ranbir Kapoor.",
      "startSec": 136.283,
      "endSec": 140.25
    },
    {
      "text": "Kontras antara kedua tokoh utama ini terasa sangat",
      "startSec": 140.25,
      "endSec": 143.879
    },
    {
      "text": "kuat. Jika Ravana dibangun lewat amarah,",
      "startSec": 143.879,
      "endSec": 147.086
    },
    {
      "text": "ambisi, dan rasa terpinggirkan, maka Rama dibentuk oleh",
      "startSec": 147.086,
      "endSec": 150.968
    },
    {
      "text": "ketenangan, kehormatan, dan ketaatan penuh terhadap dharma atau",
      "startSec": 150.968,
      "endSec": 155.525
    },
    {
      "text": "jalan kebenaran. Film ini meluangkan waktu cukup panjang",
      "startSec": 155.525,
      "endSec": 159.576
    },
    {
      "text": "untuk memperlihatkan perjalanan masa muda Rama bersama saudaranya",
      "startSec": 159.576,
      "endSec": 164.471
    },
    {
      "text": "yang setia, Lakshman.",
      "startSec": 164.471,
      "endSec": 166.75
    },
    {
      "text": "Kita melihat bagaimana mereka menghadapi ancaman iblis di",
      "startSec": 166.75,
      "endSec": 170.97
    },
    {
      "text": "hutan gelap dan mulai memahami beban menjadi pelindung",
      "startSec": 170.97,
      "endSec": 174.936
    },
    {
      "text": "rakyat. Lalu masuklah momen yang paling hangat secara",
      "startSec": 174.936,
      "endSec": 178.734
    },
    {
      "text": "emosional dalam film ini, yaitu pertemuan dan pernikahan",
      "startSec": 178.734,
      "endSec": 182.785
    },
    {
      "text": "Rama dengan Sita, yang diperankan dengan sangat lembut",
      "startSec": 182.785,
      "endSec": 186.667
    },
    {
      "text": "dan memikat oleh Sai Pallavi.",
      "startSec": 186.667,
      "endSec": 189.537
    },
    {
      "text": "Jujur, chemistry antara Rama dan Sita terasa seperti",
      "startSec": 189.537,
      "endSec": 193.25
    },
    {
      "text": "oase di tengah nuansa film yang berat dan",
      "startSec": 193.25,
      "endSec": 196.119
    },
    {
      "text": "megah. Tatapan hangat, dialog sederhana, dan pencahayaan malam",
      "startSec": 196.119,
      "endSec": 200.508
    },
    {
      "text": "yang intim membuat penonton benar-benar peduli pada kebahagiaan",
      "startSec": 200.508,
      "endSec": 205.15
    },
    {
      "text": "mereka. Karena tanpa rasa peduli itu,",
      "startSec": 205.15,
      "endSec": 208.104
    },
    {
      "text": "tragedi yang menanti mereka di babak berikutnya tidak",
      "startSec": 208.104,
      "endSec": 211.986
    },
    {
      "text": "akan terasa sepedih ini.",
      "startSec": 211.986,
      "endSec": 214.518
    },
    {
      "text": "Tepat ketika rakyat Ayodhya bersiap merayakan penobatan Rama",
      "startSec": 215.283,
      "endSec": 219.057
    },
    {
      "text": "sebagai raja baru, intrik istana menghancurkan segalanya dalam",
      "startSec": 219.057,
      "endSec": 222.902
    },
    {
      "text": "satu malam. Raja Dasharatha terjebak oleh janji masa",
      "startSec": 222.902,
      "endSec": 226.035
    },
    {
      "text": "lalu yang tidak mungkin ia ingkari,",
      "startSec": 226.035,
      "endSec": 228.456
    },
    {
      "text": "dan dengan hati hancur ia harus mengumumkan bahwa",
      "startSec": 228.456,
      "endSec": 231.447
    },
    {
      "text": "Rama tidak bisa naik takhta.",
      "startSec": 231.447,
      "endSec": 233.797
    },
    {
      "text": "Lebih menyakitkan lagi, Rama diperintahkan meninggalkan kemewahan istana",
      "startSec": 233.797,
      "endSec": 238.354
    },
    {
      "text": "dan menjalani pengasingan di hutan liar selama empat",
      "startSec": 238.354,
      "endSec": 241.558
    },
    {
      "text": "belas tahun penuh.",
      "startSec": 241.558,
      "endSec": 243.338
    },
    {
      "text": "Yang bikin adegan ini ngena banget bukan cuma",
      "startSec": 243.338,
      "endSec": 246.044
    },
    {
      "text": "tangisan rakyat Ayodhya, melainkan sikap Rama sendiri.",
      "startSec": 246.044,
      "endSec": 250.031
    },
    {
      "text": "Ia tidak memberontak, tidak memprotes, dan tidak menyimpan",
      "startSec": 250.031,
      "endSec": 253.52
    },
    {
      "text": "dendam pada ayahnya.",
      "startSec": 253.52,
      "endSec": 255.443
    },
    {
      "text": "Bagi Rama, menepati kehormatan sang ayah jauh lebih",
      "startSec": 255.443,
      "endSec": 258.505
    },
    {
      "text": "berharga daripada mahkota kerajaan.",
      "startSec": 258.505,
      "endSec": 261.424
    },
    {
      "text": "Melihat betapa tenangnya Ranbir Kapoor di momen ini,",
      "startSec": 261.424,
      "endSec": 264.913
    },
    {
      "text": "di satu sisi terasa sangat anggun dan sesuai",
      "startSec": 264.913,
      "endSec": 267.548
    },
    {
      "text": "legenda. Namun sebagai catatan review yang jujur,",
      "startSec": 267.548,
      "endSec": 270.823
    },
    {
      "text": "kesempurnaan sikap Rama sesekali membuat konflik batinnya terasa",
      "startSec": 270.823,
      "endSec": 274.882
    },
    {
      "text": "lebih datar dibanding gejolak emosi Ravana yang jauh",
      "startSec": 274.882,
      "endSec": 278.086
    },
    {
      "text": "lebih meledak-ledak. Meski begitu, keputusan Sita dan Lakshman",
      "startSec": 278.086,
      "endSec": 281.789
    },
    {
      "text": "untuk ikut menanggalkan jubah kerajaan demi menemani Rama",
      "startSec": 281.789,
      "endSec": 285.349
    },
    {
      "text": "masuk ke hutan belantara berhasil mengangkat kembali emosi",
      "startSec": 285.349,
      "endSec": 288.98
    },
    {
      "text": "penonton sampai titik paling mengharukan.",
      "startSec": 288.98,
      "endSec": 292.256
    },
    {
      "text": "Di tengah lebatnya hutan pengasingan, kehidupan sederhana Rama,",
      "startSec": 293.017,
      "endSec": 297.091
    },
    {
      "text": "Sita, dan Lakshman mulai menarik perhatian kekuatan gelap.",
      "startSec": 297.091,
      "endSec": 301.165
    },
    {
      "text": "Rama tetap menjaga kedamaian di wilayah hutan,",
      "startSec": 301.165,
      "endSec": 304.203
    },
    {
      "text": "sementara di sisi lain kekuasaan Lanka semakin tidak",
      "startSec": 304.203,
      "endSec": 307.311
    },
    {
      "text": "terkendali. Ketegangan perlahan meningkat saat takdir dua kutub",
      "startSec": 307.311,
      "endSec": 311.109
    },
    {
      "text": "besar ini akhirnya mulai bersinggungan.",
      "startSec": 311.109,
      "endSec": 314.147
    },
    {
      "text": "Ravana yang selama ini tidak pernah gentar terhadap",
      "startSec": 314.147,
      "endSec": 317.186
    },
    {
      "text": "para dewa akhirnya mendengar kabar tentang pangeran manusia",
      "startSec": 317.186,
      "endSec": 320.776
    },
    {
      "text": "yang tidak tunduk pada rasa takut.",
      "startSec": 320.776,
      "endSec": 323.4
    },
    {
      "text": "Di bagian menuju akhir film, kita disuguhkan atmosfer",
      "startSec": 323.4,
      "endSec": 326.508
    },
    {
      "text": "hutan yang berubah mencekam, peringatan misterius,",
      "startSec": 326.508,
      "endSec": 329.823
    },
    {
      "text": "dan adegan udara dramatis burung raksasa Jatayu yang",
      "startSec": 329.823,
      "endSec": 332.93
    },
    {
      "text": "berusaha mati-matian menghalangi kekuatan besar di tengah kepulan",
      "startSec": 332.93,
      "endSec": 336.866
    },
    {
      "text": "debu. Sebagai film pembuka trilogi, Nitesh Tiwari sengaja",
      "startSec": 336.866,
      "endSec": 340.181
    },
    {
      "text": "menahan klimaks perang besarnya dan memilih menutup bagian",
      "startSec": 340.181,
      "endSec": 343.702
    },
    {
      "text": "pertama ini tepat di tepi jurang tragedi.",
      "startSec": 343.702,
      "endSec": 346.741
    },
    {
      "text": "Menurut gue, keputusan ini punya dua sisi.",
      "startSec": 346.741,
      "endSec": 349.779
    },
    {
      "text": "Di satu sisi, rasa penasaran penonton langsung meroket",
      "startSec": 349.779,
      "endSec": 352.956
    },
    {
      "text": "menuju bagian kedua.",
      "startSec": 352.956,
      "endSec": 354.82
    },
    {
      "text": "Di sisi lain, setelah duduk selama lebih dari",
      "startSec": 354.82,
      "endSec": 357.375
    },
    {
      "text": "tiga jam, sebagian penonton mungkin merasa tempo cerita",
      "startSec": 357.375,
      "endSec": 360.621
    },
    {
      "text": "di paruh tengah agak lambat karena terlalu banyak",
      "startSec": 360.621,
      "endSec": 363.521
    },
    {
      "text": "waktu dihabiskan untuk membangun dunia dan latar belakang.",
      "startSec": 363.521,
      "endSec": 367.664
    },
    {
      "text": "Jadi, apakah Ramayana: Rise of a Legend layak",
      "startSec": 368.417,
      "endSec": 370.866
    },
    {
      "text": "ditonton? Kalau kalian menyukai film epik berskala besar",
      "startSec": 370.866,
      "endSec": 374.131
    },
    {
      "text": "dengan tata visual kelas dunia, desain dunia yang",
      "startSec": 374.131,
      "endSec": 376.921
    },
    {
      "text": "mewah, serta musik latar kolosal perpaduan A.R.",
      "startSec": 376.921,
      "endSec": 380.186
    },
    {
      "text": "Rahman dan Hans Zimmer yang bikin bulu kuduk",
      "startSec": 380.186,
      "endSec": 382.704
    },
    {
      "text": "berdiri, jawabannya jelas layak.",
      "startSec": 382.704,
      "endSec": 385.221
    },
    {
      "text": "Akting Yash sebagai Ravana adalah magnet terkuat di",
      "startSec": 385.221,
      "endSec": 388.214
    },
    {
      "text": "sepanjang film ini.",
      "startSec": 388.214,
      "endSec": 389.983
    },
    {
      "text": "Kehadirannya di layar membuat setiap adegan terasa penuh",
      "startSec": 389.983,
      "endSec": 393.317
    },
    {
      "text": "bobot dan bahaya.",
      "startSec": 393.317,
      "endSec": 394.95
    },
    {
      "text": "Kekurangannya terutama ada pada durasi yang sangat panjang",
      "startSec": 394.95,
      "endSec": 398.42
    },
    {
      "text": "dan pacing yang sesekali mengendur di babak persiapan.",
      "startSec": 398.42,
      "endSec": 402.229
    },
    {
      "text": "Secara keseluruhan, gue memberi skor delapan koma lima",
      "startSec": 402.229,
      "endSec": 405.359
    },
    {
      "text": "dari sepuluh untuk ambisi, visual, dan keberanian naskahnya",
      "startSec": 405.359,
      "endSec": 408.761
    },
    {
      "text": "membangun karakter antagonis yang berlapis.",
      "startSec": 408.761,
      "endSec": 412.026
    },
    {
      "text": "Pesan moral terkuat yang bisa kita bawa pulang",
      "startSec": 412.026,
      "endSec": 414.68
    },
    {
      "text": "dari kisah ini sangat sederhana tapi dalam:",
      "startSec": 414.68,
      "endSec": 417.469
    },
    {
      "text": "kesombongan membuat yang terkuat sekalipun buta terhadap kelemahannya,",
      "startSec": 417.469,
      "endSec": 422.027
    },
    {
      "text": "sementara keteguhan hati dan kesetiaan sering kali lahir",
      "startSec": 422.027,
      "endSec": 425.361
    },
    {
      "text": "justru saat seseorang kehilangan segalanya.",
      "startSec": 425.361,
      "endSec": 428.626
    },
    {
      "text": "Kalau menurut kalian, di film ini kalian lebih",
      "startSec": 428.626,
      "endSec": 431.212
    },
    {
      "text": "terkesan sama kharisma Ravana atau ketenangan Rama?",
      "startSec": 431.212,
      "endSec": 434.886
    },
    {
      "text": "Tulis pendapat kalian di kolom komentar,",
      "startSec": 434.886,
      "endSec": 437.539
    },
    {
      "text": "dan jangan lupa subscribe biar nggak ketinggalan ulasan",
      "startSec": 437.539,
      "endSec": 440.804
    },
    {
      "text": "bagian keduanya!",
      "startSec": 440.804,
      "endSec": 442.437
    }
  ]
};
