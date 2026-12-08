# GITHUB FILE STRUCTURE — E-BEM FT UST

Struktur ini merupakan rancangan repository yang mudah dirawat. Nama folder dapat disesuaikan saat implementasi, tetapi pemisahan frontend, backend, aset, dan dokumentasi harus dipertahankan.

```text
ebem-ft-ust/
├── README.md
├── PROJECT_BLUEPRINT.md
├── SYSTEM_ARCHITECTURE.md
├── DATABASE_SCHEMA.md
├── GITHUB_FILE_STRUCTURE.md
├── netlify.toml
├── package.json
├── package-lock.json
├── .gitignore
├── .env.example
├── LICENSE
├── public/
│   ├── favicon.ico
│   ├── manifest.webmanifest
│   ├── robots.txt
│   └── assets/
│       ├── logos/
│       │   ├── README.md
│       │   ├── ust-logo-placeholder.svg
│       │   ├── fakultas-teknik-placeholder.svg
│       │   └── bem-ft-ust-placeholder.svg
│       ├── images/
│       └── icons/
├── src/
│   ├── app/
│   │   ├── main.*
│   │   ├── routes.*
│   │   └── app-config.*
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── forms/
│   │   ├── feedback/
│   │   └── data-display/
│   ├── pages/
│   │   ├── home/
│   │   ├── student-services/
│   │   ├── internal-hub/
│   │   ├── career/
│   │   ├── appreciation/
│   │   ├── engineering-showcase/
│   │   ├── events/
│   │   ├── student-center/
│   │   ├── information/
│   │   ├── campus-portal/
│   │   ├── digital-assistant/
│   │   └── admin/
│   ├── features/
│   │   ├── auth/
│   │   ├── permissions/
│   │   ├── tickets/
│   │   ├── events/
│   │   ├── certificates/
│   │   ├── career-finder/
│   │   ├── achievements/
│   │   ├── finance/
│   │   ├── inventory/
│   │   ├── documents/
│   │   └── notifications/
│   ├── services/
│   │   ├── api-client.*
│   │   ├── auth-client.*
│   │   └── upload-client.*
│   ├── styles/
│   ├── utils/
│   └── types/
├── netlify/
│   └── functions/
│       ├── auth/
│       ├── users/
│       ├── content/
│       ├── tickets/
│       ├── events/
│       ├── certificates/
│       ├── career/
│       ├── admin/
│       ├── notifications/
│       └── _shared/
│           ├── auth.*
│           ├── permissions.*
│           ├── validation.*
│           ├── responses.*
│           ├── rate-limit.*
│           └── audit.*
├── scripts/
│   ├── seed-development-data.*
│   ├── validate-config.*
│   └── build-check.*
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── permissions/
│   └── e2e/
└── docs/
    ├── ADMIN_GUIDE.md
    ├── USER_GUIDE.md
    ├── DEPLOYMENT.md
    ├── SECURITY.md
    ├── BACKUP_AND_RESTORE.md
    ├── PRIVACY_POLICY_DRAFT.md
    ├── API_CONTRACT.md
    └── CHANGELOG.md
```

`*` menunjukkan ekstensi mengikuti bahasa/framework yang dipilih. Struktur ini tidak memaksakan framework tertentu sebelum keputusan implementasi.

## 1. Penjelasan folder penting

### `public/assets/logos/`
Tempat aset identitas visual. Logo final harus berasal dari file asli yang diberikan atau sumber resmi yang sudah diverifikasi. Jangan mengubah bentuk, warna, proporsi, atau elemen logo tanpa izin.

File placeholder disediakan agar layout tidak rusak. Ganti file placeholder dengan aset resmi dan perbarui catatan sumber di `README.md` folder logos.

### `src/pages/`
Halaman berdasarkan menu utama. Komponen halaman tidak boleh menjadi satu file raksasa.

### `src/features/`
Logika fitur yang dapat digunakan ulang, seperti autentikasi, tiket, acara, dan karier.

### `netlify/functions/`
Semua endpoint backend. Setiap endpoint harus memeriksa autentikasi, izin, kepemilikan data, dan validasi input sesuai kebutuhan.

### `docs/`
Panduan admin, pengguna, deployment, keamanan, privasi, dan backup.

## 2. File konfigurasi penting

### `netlify.toml`
Memuat build command, publish directory, direktori functions, redirect API, dan pengaturan header. Nilai final harus sesuai framework yang dipilih.

Contoh konsep (bukan konfigurasi final):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[functions]
  directory = "netlify/functions"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/:splat"
  status = 200
```

Redirect function di atas adalah pola konseptual. Routing final harus diuji dengan nama fungsi dan framework yang dipakai.

### `.env.example`
Berisi nama variabel tanpa nilai rahasia, misalnya:
```bash
APP_BASE_URL=
SESSION_SECRET=
DATA_STORE_CONFIG=
EMAIL_PROVIDER_API_KEY=
WHATSAPP_PROVIDER_TOKEN=
AI_PROVIDER_API_KEY=
```
Hanya variabel yang benar-benar dipakai yang dipertahankan. Jangan masukkan nilai asli ke repository.

### `.gitignore`
Minimal abaikan:
```gitignore
node_modules/
dist/
.netlify/
.env
.env.*
!.env.example
.DS_Store
*.log
coverage/
```

## 3. Aturan pengelolaan aset logo

Buat `public/assets/logos/README.md` dengan catatan:
- Nama aset.
- Pemilik/organisasi.
- URL atau pihak pemberi file.
- Tanggal diperoleh.
- Status verifikasi.
- Ketentuan penggunaan.
- Catatan versi.

Nama file final yang disarankan:
- `ust-logo-original.png` atau `.svg`
- `fakultas-teknik-original.png` atau `.svg`
- `bem-ft-ust-original.png` atau `.svg`

Jangan menimpa file asli. Simpan salinan sumber dan catat checksum bila diperlukan. Gunakan CSS yang menjaga rasio gambar (`object-fit: contain`).

## 4. Alur perubahan melalui GitHub

1. Buka repository.
2. Buat branch untuk perubahan.
3. Edit file atau unggah aset.
4. Commit dengan pesan yang menjelaskan perubahan.
5. Buat Pull Request jika menggunakan alur review.
6. Periksa preview deployment Netlify.
7. Merge setelah lolos pemeriksaan.
8. Pantau deployment production.

Untuk perubahan gambar sederhana, admin repository dapat mengganti file di `public/assets/` melalui antarmuka GitHub. Pastikan nama file dan jalur cocok dengan referensi kode.

## 5. Data yang tidak boleh masuk GitHub

Jangan commit:
- Password atau hash password pengguna.
- Session secret, API keys, access tokens.
- Database produksi atau dump data pengguna.
- Dokumen pengaduan, CV, identitas, dan dokumen privat.
- File backup berisi data pribadi.
- Kredensial email/WhatsApp/AI.

Gunakan Netlify environment variables untuk secret dan storage privat untuk data aplikasi.

## 6. Checklist sebelum repository dibuat publik

- [ ] Tidak ada `.env` atau secret dalam commit.
- [ ] Tidak ada data mahasiswa asli dalam seed.
- [ ] Tidak ada dokumen privat di `public/`.
- [ ] `.gitignore` aktif.
- [ ] License dan hak penggunaan aset jelas.
- [ ] Dependensi dan lockfile konsisten.
- [ ] Branch protection/review dipertimbangkan.
- [ ] Netlify environment variables disiapkan.
- [ ] Preview deployment diuji.
- [ ] Backup dan pemulihan direncanakan.

## 7. Catatan implementasi

Struktur ini adalah blueprint, bukan source code yang sudah berjalan. Framework frontend, strategi autentikasi, dan storage final perlu diputuskan sebelum file implementasi dibuat. Pilih solusi yang dapat dikelola dari GitHub dan Netlify serta realistis untuk kebutuhan pemeliharaan oleh pengurus berikutnya.
