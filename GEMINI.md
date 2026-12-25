---
description: Dual-mode video editing workflow routing between Remotion and Adobe After Effects 2026
trigger: always_on
---

# Video Editor Routing Rule (Remotion vs. Adobe After Effects)

User menggunakan **2 opsi editor video** di workspace ini. Selalu ikuti routing berikut setiap kali user meminta membuat atau mengedit video:

## 1. Mode Remotion — Trigger: `"edit remotion"` (atau `"edit di remotion"`, `"buka remotion"`)
- Lakukan seluruh perubahan langsung di codebase Remotion (`src/*.tsx`, `src/data/*.ts`, `src/Root.tsx`).
- Gunakan Node.js dari `C:\Program Files\nodejs` (`$env:PATH = "C:\Program Files\nodejs;$env:PATH"`) dan `npx.cmd` / `npm.cmd` (jangan `npx`/`npm` biasa karena PowerShell ExecutionPolicy).
- Jalankan/pastikan Remotion Studio aktif (`npm.cmd run dev` di `http://localhost:3000`) untuk preview langsung, dan render ke `out/<NamaKomposisi>.mp4` via `npx.cmd remotion render` bila diminta.

## 2. Mode After Effects — Trigger: `"edit after effect"` (atau `"edit after effects"`, `"buka after effect"`, `"edit di ae"`)
- **Buka dan edit langsung di Adobe After Effects 2026**, bukan di Remotion.
- Executable terverifikasi:
  `C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\AfterFX.exe`
- **Alur kerja After Effects:**
  1. Buat atau perbarui skrip ExtendScript (`.jsx`) di folder `after-effects/` di dalam workspace.
  2. Jika proyek `.aep` belum ada (`after-effects/<NamaKomposisi>.aep`), buat komposisi baru dengan resolusi/fps yang sesuai (mis. `1080×1920` 30fps atau `1920×1080` 30fps), import aset visual & VO dari `public/` (serta timing subtitle/stiker dari `src/data/*.ts` bila tersedia), terapkan efek/animasi/layer yang diminta, lalu simpan proyek ke `after-effects/<NamaKomposisi>.aep`.
  3. Jika proyek `.aep` sudah ada, buka proyek tersebut di skrip `.jsx`, terapkan editan yang diminta langsung pada comp/layer terkait, lalu simpan kembali.
  4. Luncurkan After Effects dan jalankan skripnya otomatis dengan:
     `& "C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\AfterFX.exe" -r "<absolute-path-to-script.jsx>"`
     (gunakan `Start-Process` agar After Effects terbuka di UI dan tetap berjalan untuk user).
  5. Beri tahu user lokasi file `.aep` dan `.jsx` yang sudah dijalankan di After Effects.

## 3. Default / Klarifikasi
- Jika user meminta edit tanpa menyebut `"remotion"` atau `"after effect"`, ikuti editor terakhir yang sedang aktif di sesi berjalan; jika masih ambigu, tanyakan singkat apakah ingin edit di **Remotion** atau **After Effects**.
