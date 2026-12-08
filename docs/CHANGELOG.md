# Changelog — E-BEM FT UST

## [0.2.0] - Fase 2 Fondasi (GitHub + Netlify)
- Menambahkan struktur repository lengkap sesuai `GITHUB_FILE_STRUCTURE.md` tanpa mengubah 4 blueprint asli.
- Menyiapkan frontend React + Vite + Tailwind CSS responsif (mobile-first) dengan routing seluruh menu utama.
- Menyiapkan backend Netlify Functions (`/api/health`, `/api/study-programs`, `/api/auth/*`, `/api/me`, `/api/admin/*`) menggunakan penyimpanan **Netlify Blobs**.
- Menerapkan password hashing (`scrypt`), cookie sesi `HttpOnly`, dan RBAC 10 role di sisi server.
- Menambahkan seed otomatis 4 program studi wajib (Teknik Industri, Teknik Informatika, Teknik Sipil, Teknik Mesin).
