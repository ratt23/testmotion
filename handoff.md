# Handoff Summary — `test motion` Video Production Workspace

> **Terakhir diperbarui:** 25 Desember 2026  
> **Workspace:** `d:\Radit\test motion\test motion`  
> **Repository GitHub:** `https://github.com/ratt23/testmotion`

---

## 1. Arsitektur & Aturan Utama Workspace

Workspace ini adalah proyek **Remotion (`React + TypeScript`)** + skrip **Adobe After Effects 2026 (`.jsx`)** untuk produksi video pendek vertikal (`9:16` Shorts/Reels/TikTok) dan video panjang YouTube Landscape (`16:9`, 5–12 menit).

### Dual-Editor Routing (`GEMINI.md`)
- **`"edit remotion"` / `"edit di remotion"`:** Edit langsung di codebase Remotion (`src/*.tsx`, `src/data/*.ts`, `src/Root.tsx`).
  - **Windows PowerShell 5.1:** Selalu awali perintah Node dengan:
    ```powershell
    $env:PATH = "C:\Program Files\nodejs;$env:PATH"
    ```
    Gunakan `npx.cmd` / `npm.cmd` (bukan `npx`/`npm` biasa karena ExecutionPolicy PowerShell).
  - Preview: `npm.cmd run dev` (`http://localhost:3000`).
  - Render: `npx.cmd remotion render <CompositionId> "out/<Nama>.mp4" --codec=h264 --crf=18 --concurrency=4`.
- **`"edit after effect"` / `"edit di ae"`:** Buat/edit skrip ExtendScript (`.jsx`) di folder `after-effects/` dan jalankan otomatis di `C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\AfterFX.exe -r "<path>.jsx"`.

### FFmpeg & FFprobe Bawaan Remotion
- Binary siap pakai tanpa instalasi tambahan:
  - `node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe`
  - `node_modules\@remotion\compositor-win32-x64-msvc\ffprobe.exe`
- **Catatan Penting Filter FFmpeg:** Build bawaan Remotion **tidak** menyertakan filter `silenceremove`, `drawtext`, `overlay`, atau `tile`. Filter yang tersedia & teruji: `crop`, `scale`, `atempo`, `asetrate`, `aresample`, `loudnorm`, `anullsrc`, `concat`.

---

## 2. Konfigurasi Voiceover (VO) & Audio

- **API Key:** Tersimpan di `.env` (`ELEVENLABS_API_KEY`, di-ignore oleh Git — jangan pernah di-commit).
- **Model & Endpoint Standar:**
  - Model: **`eleven_multilingual_v2`**
  - Endpoint wajib: **`/v1/text-to-speech/{voice_id}/with-timestamps`** agar timing subtitle 100% sinkron per kata langsung dari alignment audio asli.
  - Normalisasi audio: `-16 LUFS` (`loudnorm=I=-16:TP=-1.5:LRA=11`) **tanpa** mengubah *speed/pitch* supaya timestamp tidak bergeser.
- **Voice ID Pilihan User:**
  - **Utama (Terbaru / Favorit User):** `jDPZlzUwqo2uBcJY7cCK` (digunakan di *Superior Iron Man Ch 1 & Ch 2*, *Naruto: Shadow Rising*).
  - **Alternatif Native Cowok Muda Indonesia:** `BxH8oMlxtmhtFrSd6Ni9` (`Tom - Casual and Energetic`), `E2CzBnSgDl6hiBxUUlZu` (`Josan`), `ydnFDIiu4e6rneP4I3EJ` (`Jay`).
- **Kebijakan BGM & Referensi:**
  - Default **tanpa BGM** (pure VO) kecuali user meminta secara eksplisit.
  - **Dilarang menyebutkan nama situs/sumber referensi** (seperti *Marvel Database*, *Wikipedia*, *CBR*, dll.) di dalam VO maupun caption.

---

## 3. Custom Skills yang Sudah Dibuat & Diperbarui

Lokasi global: `C:\Users\Raditya\.gemini\config\skills\`

1. **`reviewfilmlandscape/SKILL.md`** — Panduan video review/analisis film & manga (Dual-Format: Landscape `16:9` 6–12 menit & Portrait `9:16` 55–90 detik):
   - Potongan klip pendek `2–5 detik` yang di-loop secara transformatif (**audio asli di-mute 100%**; prioritaskan klip dari trailer/official clip untuk keamanan Content ID YouTube).
   - **Infografis berganti-ganti gaya** di atas latar klip yang di-blur (*Detective Evidence Board* Polaroid + stempel karet, *Cosmic Diagram*, *Comic Ink Card*, *Claymation Card*, *Parchment Scroll*) — **Anti-AI-Slop** (dilarang kotak gelap SaaS tipis generik).
   - **Portrait Auto-Dodge Subtitle:** Subtitle 1 kata di tengah (`top: 50%`) saat klip tampil, dan otomatis turun ke `top: 80%` saat infografis tampil (`pb-[430px]`) agar tidak tumpang tindih.
   - **Pop-Up Foto Tokoh Nyata:** Setiap nama tokoh dunia nyata disebut (*Kevin Feige*, *Jonathan Hickman*, *Masashi Kishimoto*, *Destin Daniel Cretton*, dll.), tampilkan kartu foto asli + nama + peran dengan `spring()`.
   - **Cover Komik/Manga *Full-Screen*:** Setiap menyinggung judul/issue komik atau manga, unduh cover asli (diverifikasi visual) dan tampilkan sebesar layar `4–8 detik`.
   - **8 Teknik Anti-Monoton:** Split-Screen 50:50 Film vs Komik, Freeze-Frame + Lingkaran Spidol Merah, *Full-Screen Kinetic Quote*, Cutaway Foto Karakter Lintas Film (diverifikasi visual, anti-salah-foto), Kartu Berita/IG + Stabilo Animasi, *Scrolling Timeline*, Micro-SFX tipis, dan variasi *color mood* antar babak.
2. **`komik2/SKILL.md`** — Panduan video recap komik/manga vertikal (`9:16`) full-bleed dengan aturan anti-halaman-kecil (*zoom-in* ke panel aktif), *action-matched transitions*, efek font khusus (Anime Kara Fire, Sword-Slice, Doom Green Fire, Spider-Web, Ten Rings, Endo-Sym Arc Reactor), footer pill + CTA 5 detik terakhir, serta integrasi 8 teknik anti-monoton.
3. **`after-effects-remotion-style/SKILL.md`** — Panduan membuat ulang gaya motion graphics & kinetic typography Remotion di Adobe After Effects 2026 via ExtendScript (`.jsx`).
4. **`antislop`** — Aturan anti-AI-slop untuk desain UI, copywriting, dan visual craft.

---

## 4. Aturan Teknis Remotion (Bug yang Pernah Diselesaikan)

- **Anti-Rectangle Bug di Chromium:** Jangan pernah menggunakan `WebkitBackgroundClip: "text"` + `clipPath` pada elemen teks di Remotion (menghasilkan kotak solid menutupi huruf). Selalu gunakan solid `color` + `WebkitTextStroke` + `paintOrder: "stroke fill"`.
- **Polaroid Stamp Clipping:** Letakkan elemen stempel karet (`GUGUR`, `MISTERI / ?`) **di luar** div foto yang memiliki `overflow: hidden`.
- **Pemisahan Kata Timestamp:** Pisahkan karakter spasi **dan** tanda pisah `—` (`/\s|—/`) saat parsing alignment ElevenLabs agar dua kata tidak menempel pada subtitle 1 kata.
- **Teknik Viral 20k+ Views (Shorts/Reels/TikTok):**
  - Durasi *sweet-spot* `< 60 detik`.
  - **3-Second Cold Hook** di Frame 1 (tanpa intro lambat).
  - **Seamless Infinite Loop:** Trim jeda ujung audio (`0.03–0.04s`), akhiri kalimat di klausa menggantung yang menyambung ke detik `0:00`, dan buat *match-cut* 10–12 frame terakhir tepat ke koordinat Frame `0` + kembalikan footer ke kondisi awal.

---

## 5. Daftar Proyek Terbaru yang Selesai Diproduksi

| Komposisi (`src/Root.tsx`) | Format | Status & Catatan Utama |
| :--- | :--- | :--- |
| `SuperiorIronManCh2` | Portrait `9:16` (`58.8s`) | **Terbaru!** 3-Second Cold Hook + Seamless Infinite Loop (audio & visual match-cut), VO `jDPZlzUwqo2uBcJY7cCK`, caption + strategi pin komen. Siap lanjut **Chapter 3**. |
| `SuperiorIronManCh1` | Portrait `9:16` (`76.7s`) | Alur komik *Superior Iron Man #1*, tema Endo-Sym Cyan/Gold, VO `jDPZlzUwqo2uBcJY7cCK`. |
| `NarutoShadowRisingLandscape` & `Portrait` + `Thumbnail` | `16:9` (`5.75m`) & `9:16` (`58.7s`) | Bedah manga baru *Naruto: Shadow Rising (2027)*, transisi Shuriken Chakra, klip trailer resmi bisu, pop-up foto **Masashi Kishimoto** & **Destin Daniel Cretton**, cover manga full-screen. |
| `ShangChiSecretWarsLandscape` & `Portrait` + `Thumbnail` | `16:9` (`11.95m`) & `9:16` (`78s`) | 100% klip aman dari folder `shangchi 2` (nol full-movie), transisi Ten Rings, seluruh 8 teknik anti-monoton, cover *Master of Kung Fu #1*, pop-up **Jonathan Hickman**. |
| `FranklinRichardsPowerOrigin` | Portrait `9:16` (`80.2s`) | Sudah diperbarui mengarah ke *Avengers: Secret Wars*, VO ElevenLabs `Will`. |
| `MilesBeyondSecretWarsLandscape` & `Portrait` + `Thumbnail` | `16:9` & `9:16` | Review + koneksi Secret Wars, pop-up **Kevin Feige**, subtitle jaring laba-laba auto-dodge. |
| `DunePartTwoReview`, `RamayanaRiseLegendReview` | `16:9` | Video review film landscape + thumbnail. |
| Seri Komik & Claymation lainnya | `9:16` & `16:9` | *Secret Wars 2015*, *Midnight Spider-Man*, *Deadpool 2026*, *Book of Doom*, *Miles Morales Part 1–3*, *Doomsday Earth-1438*, *Hank Pym*, *Tobey Debate*, *Thor Odinforce*, *Ant-Man Sponge Cake*, dll. |

---

## 6. Rencana & Langkah Lanjutan

1. **Superior Iron Man Chapter 3+:** Jika folder halaman komik `D:\Radit\Superior Iron ma\3` sudah tersedia, lanjutkan dengan template `SuperiorIronManCh2.tsx` (3-second hook + seamless loop + VO `jDPZlzUwqo2uBcJY7cCK`).
2. **Aset Lokal (`public/` & `out/`):** Folder `public/` (~1.3 GB), `out/` (MP4 render), `renders/`, dan `.env` sengaja di-ignore dari Git agar repository tetap ringan dan aman dari kebocoran API key.
