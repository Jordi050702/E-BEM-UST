# SYSTEM ARCHITECTURE — E-BEM FT UST

## 1. Arsitektur tingkat tinggi

```text
Pengunjung / Mahasiswa / Pengurus / Admin
                  |
             Browser / PWA
                  |
          Netlify CDN + HTTPS
                  |
        Frontend statis (GitHub)
                  |
          Netlify Functions
       (API dan aturan bisnis)
          /       |        \
         /        |         \
 Auth & RBAC   Data layer   Integrasi eksternal
                  |         (opsional/izin)
          Persistent storage
```

GitHub menyimpan source code dan menjadi sumber deployment. Netlify membangun dan menyajikan aplikasi serta menjalankan fungsi server. Browser tidak boleh berkomunikasi langsung dengan penyimpanan sensitif menggunakan kredensial rahasia.

## 2. Komponen

### Frontend
- Aplikasi web responsif, mobile-first.
- Komponen navigasi, formulir, tabel, kartu, pencarian, dan dashboard.
- Validasi sisi klien untuk kenyamanan; validasi server tetap wajib.
- Tidak menyimpan secret/API key privat di JavaScript frontend.
- Konten publik dapat dirender statis jika sesuai.

### Backend
- Netlify Functions untuk endpoint API.
- Semua operasi tulis dan data privat melewati backend.
- Fungsi backend memvalidasi input, identitas, izin, dan aturan bisnis.
- Endpoint memiliki batas ukuran request, rate limit, dan penanganan error.
- Scheduled Functions dapat dipakai untuk tugas berkala bila didukung paket/konfigurasi akun.

### Penyimpanan
Pilihan awal:
- Netlify Blobs untuk data sederhana/key-value dan file tertentu sesuai karakteristik layanan.
- Netlify Forms untuk formulir sederhana yang cocok dengan kebutuhan dan batas layanannya.
- Database relasional eksternal hanya jika diperlukan untuk relasi kompleks, transaksi, pencarian, atau konkurensi yang lebih kuat. Penggunaan provider eksternal harus disetujui pemilik proyek.

**Catatan:** jangan menyimpan seluruh sistem relasional dalam satu file JSON di repository. Jangan menyimpan data pengguna, password, token, atau dokumen privat di GitHub.

### File dan media
- Aset publik non-sensitif dapat disimpan di repository `assets/`.
- Dokumen privat harus menggunakan penyimpanan yang memiliki kontrol akses; jangan taruh di folder publik.
- File upload harus diperiksa tipe, ukuran, nama, dan kontennya.
- URL file privat hanya diberikan setelah pemeriksaan izin.

## 3. Autentikasi dan otorisasi

### Prinsip
- Identitas pengguna diverifikasi di server.
- Password tidak pernah disimpan dalam bentuk plaintext.
- Gunakan hashing password yang kuat dan library teruji; jangan merancang algoritma sendiri.
- Cookie sesi harus `HttpOnly`, `Secure` pada HTTPS, dan `SameSite` sesuai alur aplikasi.
- Token dan secret disimpan di environment variables Netlify.
- Sediakan logout dan pencabutan sesi.
- Tambahkan rate limiting untuk login dan endpoint sensitif.

### Matriks izin awal

| Modul | Publik | Mahasiswa login | Pengurus | Admin sesuai modul | Superadmin |
|---|---:|---:|---:|---:|---:|
| Berita publik | Baca | Baca | Baca | Kelola | Kelola |
| Helpdesk | Baca FAQ | Buat/lihat tiket sendiri | Sesuai tugas | Proses | Kelola |
| Aspirasi | Tidak/terbatas | Kirim/lihat milik sendiri | Sesuai tugas | Proses | Kelola |
| Internal Hub | Tidak | Tidak | Sesuai penugasan | Kelola sesuai modul | Kelola |
| Keuangan internal | Tidak | Tidak | Sesuai izin | Bendahara | Kelola |
| Karier publik | Baca | Baca/simpan preferensi | Kurasi bila ditugaskan | Admin karier | Kelola |
| Profil karier pribadi | Tidak | Kelola milik sendiri | Tidak otomatis | Akses hanya jika sah | Akses terbatas/audit |
| Dashboard admin | Tidak | Tidak | Tidak otomatis | Sesuai modul | Kelola |

`Baca`, `buat`, `ubah`, `hapus`, `setujui`, `ekspor`, dan `kelola-konfigurasi` sebaiknya menjadi izin terpisah.

## 4. API dan pola endpoint

Contoh pola endpoint (nama final dapat berubah saat implementasi):

| Endpoint | Metode | Tujuan |
|---|---|---|
| `/api/auth/login` | POST | Login |
| `/api/auth/logout` | POST | Logout |
| `/api/me` | GET | Profil dan izin sesi |
| `/api/public/content` | GET | Konten publik |
| `/api/tickets` | GET/POST | Daftar tiket sendiri / buat tiket |
| `/api/tickets/:id` | GET/PATCH | Detail atau pembaruan sesuai izin |
| `/api/events` | GET | Daftar kegiatan |
| `/api/events/:id/register` | POST | Pendaftaran kegiatan |
| `/api/admin/users` | GET/POST/PATCH | Administrasi akun sesuai izin |
| `/api/admin/settings` | GET/PATCH | Konfigurasi admin |
| `/api/career/opportunities` | GET | Lowongan terkurasi |
| `/api/career/preferences` | GET/PUT | Preferensi karier pribadi |

Semua endpoint harus:
1. Memvalidasi metode dan bentuk input.
2. Mengautentikasi pengguna jika dibutuhkan.
3. Memeriksa izin di backend.
4. Memeriksa kepemilikan data (object-level authorization).
5. Menerapkan validasi, rate limit, dan proteksi yang relevan.
6. Mengembalikan status HTTP dan pesan error yang konsisten.
7. Mencatat tindakan administratif yang penting.

## 5. Alur data inti

### Pengajuan layanan
1. Mahasiswa login.
2. Mengisi formulir.
3. Backend memvalidasi dan membuat nomor tiket.
4. Data disimpan dengan pemilik dan status.
5. Pengguna melihat status tiket miliknya.
6. Petugas berizin memproses dan menambahkan catatan.
7. Notifikasi dikirim jika provider telah dikonfigurasi.

### Pendaftaran acara
1. Pengunjung melihat detail acara.
2. Mahasiswa login atau mengisi data minimum sesuai kebijakan acara.
3. Backend memeriksa jadwal, kuota, duplikasi, dan kelayakan.
4. Sistem menyimpan pendaftaran.
5. QR token unik dibuat; token tidak boleh berisi data pribadi mentah.
6. Petugas memindai QR; backend memverifikasi token dan acara.
7. Sertifikat hanya dibuat setelah kehadiran dan persyaratan disetujui.

### Smart Internship Finder
1. Scheduler mengambil data dari API/feed resmi atau sumber yang diizinkan.
2. Data dinormalisasi dan dideduplikasi.
3. Admin melakukan kurasi bila dibutuhkan.
4. Mahasiswa memfilter berdasarkan program studi, minat, lokasi, dan tenggat.
5. Sistem memberi rekomendasi yang dapat dijelaskan.
6. Pengingat dikirim hanya jika pengguna mengaktifkannya.

## 6. Integrasi eksternal

Integrasi bukan bagian otomatis dari GitHub/Netlify dan dapat membutuhkan provider serta akun terpisah.

| Integrasi | Pendekatan aman |
|---|---|
| Email | Provider email transaksional; secret di Netlify |
| WhatsApp | API resmi/provider yang sah; persetujuan penerima dan biaya diperiksa |
| AI | API provider dengan batas biaya, privasi, dan moderasi |
| Lowongan | API/RSS/halaman resmi yang mengizinkan penggunaan |
| Kalender | Tautan kalender/ICS atau integrasi resmi |
| Login kampus | Hanya jika UST menyediakan SSO/API resmi dan memberi izin |

Jangan mengotomatisasi login ke akun mahasiswa atau mengambil data dari portal kampus tanpa izin dan dokumentasi resmi.

## 7. Keamanan minimum

- HTTPS wajib.
- Validasi dan normalisasi input server.
- Escape output untuk mencegah XSS.
- Proteksi CSRF untuk alur berbasis cookie.
- CORS dibatasi ke domain yang diperlukan.
- Rate limiting dan perlindungan brute force.
- Validasi MIME, ekstensi, ukuran, dan pemindaian file upload jika tersedia.
- SQL injection dicegah melalui parameterized queries jika memakai SQL.
- Jangan mencatat password, token, atau isi dokumen sensitif ke log.
- Audit log untuk perubahan role, pengaturan, persetujuan, dan penghapusan.
- Backup berkala dan uji pemulihan.
- Kebijakan retensi dan penghapusan data.
- Pengelolaan secret dan rotasi kredensial.
- Dependensi diperbarui dan diperiksa kerentanannya.

## 8. Operasional dan deployment

1. Developer membuat perubahan di branch fitur.
2. Pull request diperiksa.
3. Build/test dijalankan.
4. Merge ke branch utama memicu deployment Netlify.
5. Preview deployment diuji sebelum rilis produksi.
6. Perubahan database/configuration memiliki rencana rollback.
7. Error backend dan kegagalan scheduler dipantau.

Environment yang disarankan:
- Development/local
- Netlify Deploy Preview/staging
- Production

Jangan gunakan data pribadi nyata pada environment development.

## 9. Observability

Pantau:
- Keberhasilan/kegagalan build.
- Error Functions.
- Waktu respons API.
- Kegagalan scheduled jobs.
- Aktivitas login mencurigakan.
- Kegagalan pengiriman notifikasi.
- Kapasitas penyimpanan dan kuota layanan.

Sediakan halaman status admin yang tidak membocorkan secret atau detail infrastruktur sensitif.

## 10. Batasan arsitektur

- Netlify bukan otomatis database relasional lengkap.
- Netlify Blobs tidak boleh diasumsikan mendukung semua kebutuhan transaksi/relasi.
- Scheduled Functions dan kuota layanan mengikuti paket serta kebijakan Netlify yang berlaku.
- Pengiriman WhatsApp, SMS, email, dan AI memerlukan provider yang sesuai.
- SSO kampus tidak boleh diasumsikan tersedia.
- Logo yang belum diverifikasi tetap placeholder sampai aset asli diberikan.
