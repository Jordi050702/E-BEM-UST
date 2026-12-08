# PROJECT BLUEPRINT — E-BEM Fakultas Teknik UST

**Status:** Draft fondasi proyek  
**Platform utama:** GitHub + Netlify  
**Nama proyek:** E-BEM FT UST  
**Organisasi:** Badan Eksekutif Mahasiswa Fakultas Teknik, Universitas Sarjanawiyata Tamansiswa  
**Program studi:** Teknik Industri, Teknik Informatika, Teknik Sipil, Teknik Mesin

---

## 1. Visi dan tujuan

E-BEM FT UST adalah portal digital terpadu untuk pelayanan mahasiswa, pengelolaan internal organisasi, informasi karier, kegiatan, apresiasi, dan pengembangan kompetensi mahasiswa Fakultas Teknik.

Website harus menjadi sistem yang benar-benar dapat digunakan, bukan sekadar halaman informasi statis. Fitur yang membutuhkan data harus terhubung dengan backend dan penyimpanan data. Hak akses harus diperiksa di sisi server.

## 2. Prinsip utama

1. **GitHub sebagai pusat kode:** source code, dokumentasi, konfigurasi non-rahasia, aset, dan riwayat perubahan disimpan di repository.
2. **Netlify sebagai platform aplikasi:** hosting, deployment dari GitHub, Netlify Functions, Scheduled Functions bila tersedia pada paket/konfigurasi, dan layanan penyimpanan yang sesuai.
3. **Admin mengendalikan konfigurasi:** hanya admin berwenang yang dapat mengubah pengaturan sistem, menu, konten resmi, dan data master.
4. **Akses sesuai peran:** pengunjung publik hanya melihat informasi publik; pengguna login dapat melihat dan mengirim data sesuai izin; admin mengelola data sesuai kewenangannya.
5. **Aset asli:** logo UST, Fakultas Teknik, dan BEM FT UST yang belum diverifikasi menggunakan placeholder. Pemilik proyek dapat mengganti aset sendiri melalui GitHub.
6. **Privasi dan keamanan:** data pribadi tidak boleh dipublikasikan tanpa dasar dan persetujuan yang sesuai.
7. **Mobile-first:** tampilan dan alur utama harus nyaman digunakan melalui HP.
8. **Aksesibilitas:** navigasi jelas, kontras memadai, label form, dan dukungan keyboard.
9. **Auditability:** tindakan penting admin dicatat.
10. **Tidak mengunci ke layanan lain:** GitHub dan Netlify menjadi fondasi. Integrasi pihak ketiga hanya ditambahkan bila benar-benar dibutuhkan dan disetujui pemilik.

## 3. Kelompok pengguna dan peran

| Peran | Kewenangan inti |
|---|---|
| Publik | Melihat halaman, berita, agenda, informasi dan tautan publik |
| Mahasiswa | Mengakses layanan setelah login, mengirim aspirasi/pengajuan, mendaftar kegiatan, mengelola profil sendiri |
| Pengurus | Mengakses modul internal sesuai penugasan dan unit kerja |
| Admin konten | Mengelola konten yang ditugaskan |
| Admin layanan | Memproses tiket/pengajuan sesuai kewenangan |
| Admin karier | Mengelola sumber lowongan, kurasi, dan konten karier |
| Bendahara | Mengelola catatan keuangan sesuai kewenangan |
| Superadmin | Mengelola akun, peran, konfigurasi, menu, dan seluruh modul |

Peran dapat dikembangkan menjadi permission granular. Jangan mengandalkan nama peran di browser sebagai bukti otorisasi.

## 4. Peta menu yang direncanakan

### A. Beranda
- Ringkasan informasi terbaru
- Pengumuman prioritas
- Agenda terdekat
- Pintasan layanan
- Sorotan karier dan kompetisi
- Tautan Portal UST dan SIPEDAR UST

### B. Layanan Mahasiswa
- Helpdesk dan tiket pertanyaan
- Aspirasi dan saran
- Pengaduan dengan akses terbatas
- Pengajuan surat/rekomendasi (alur dan template; penerbitan resmi perlu persetujuan)
- Informasi akademik
- Informasi beasiswa
- Bantuan dan FAQ
- Survei dan jajak pendapat

### C. Internal Hub
- Struktur organisasi dan periode kepengurusan
- Program kerja
- Manajemen tugas dan penanggung jawab
- Rapat, agenda, notulen, dan tindak lanjut
- Administrasi dan surat internal
- Keuangan dan laporan
- Inventaris
- Arsip dokumen dan serah terima antarperiode

### D. Pusat Karir
- Smart Internship Finder
- Lowongan kerja
- Informasi PKL/magang
- Beasiswa dan program pengembangan karier
- Kompetisi dan lomba
- Sertifikasi dan pelatihan
- Profil karier/CV mahasiswa (opsional dan privat)
- Alumni, mentoring, dan jejaring

### E. Sistem Apresiasi
- Pengajuan prestasi mahasiswa
- Verifikasi oleh admin
- Galeri prestasi terpublikasi dengan persetujuan
- Penghargaan/rekognisi kegiatan

### F. Etalase Teknik
- Karya dan proyek mahasiswa
- Proyek lintas program studi
- Portofolio
- Produk inovasi
- Publikasi dan dokumentasi

### G. Event Center
- Kalender kegiatan
- Pendaftaran kegiatan
- Kuota dan daftar peserta
- QR check-in/absensi
- Sertifikat elektronik setelah verifikasi
- Dokumentasi kegiatan dan evaluasi

### H. Engineering Student Center
- Materi belajar dan referensi
- Panduan software teknik
- Template laporan dan presentasi
- Informasi laboratorium/fasilitas (jika disetujui)
- Tutorial dan bank sumber belajar yang legal

### I. Pusat Informasi
- Berita dan pengumuman
- Kalender akademik (tautan/sumber resmi)
- Informasi fakultas dan program studi
- FAQ dan panduan penggunaan portal

### J. Portal Kampus
Tautan eksternal yang jelas dan mudah ditemukan:
- Portal UST: https://portal.ustjogja.ac.id/ (pastikan URL final dikonfirmasi sebelum rilis)
- SIPEDAR UST: https://sipedar.ustjogja.ac.id/
- Website resmi UST
- Website Fakultas Teknik (URL menunggu verifikasi)
- Perpustakaan dan e-learning (URL menunggu verifikasi)

### K. Asisten Digital BEM
- Pencarian informasi portal
- Panduan penggunaan layanan
- FAQ berbasis konten yang telah disetujui
- Eskalasi ke helpdesk manusia
- Tidak boleh mengarang kebijakan kampus atau memberi keputusan resmi

### L. Dashboard Admin
- Ringkasan aktivitas
- Manajemen akun, peran, dan izin
- Manajemen menu dan fitur
- Pengaturan identitas organisasi
- Pengelolaan konten
- Pengelolaan formulir dan alur persetujuan
- Log aktivitas
- Status integrasi dan kesehatan sistem

## 5. Otomatisasi yang ditargetkan

| Proses | Otomatisasi | Kontrol manusia |
|---|---|---|
| Helpdesk | Nomor tiket, status, notifikasi | Admin menentukan jawaban/penyelesaian |
| Event | Pendaftaran, kuota, QR check-in | Admin mengesahkan peserta/sertifikat |
| Sertifikat | Pembuatan PDF dari template setelah syarat terpenuhi | Persetujuan penerbitan |
| Surat | Draft dari data formulir dan template | Pemeriksaan dan tanda tangan pejabat berwenang |
| Karier | Pengumpulan dari sumber resmi/diizinkan, filter, pengingat | Kurasi dan verifikasi lowongan |
| Aspirasi | Nomor laporan dan pelacakan status | Tindak lanjut pengurus |
| Inventaris | Riwayat peminjaman dan pengembalian | Pemeriksaan fisik |
| Keuangan | Rekap dan laporan | Verifikasi bendahara/pimpinan |
| Arsip | Kategori, metadata, pencarian | Hak akses dan masa retensi |
| Pengingat | Jadwal dan notifikasi | Admin mengatur penerima dan isi |

Jadwal otomatis dan notifikasi eksternal bergantung pada kemampuan Netlify dan/atau provider yang disetujui. Jangan mengklaim integrasi WhatsApp, email, atau push notification sudah tersedia sebelum provider dan kredensialnya dikonfigurasi.

## 6. Persyaratan Smart Internship Finder

- Mendukung filter program studi, lokasi, mode kerja, jenis posisi, jenjang, dan tenggat.
- Rekomendasi dapat mempertimbangkan minat, keterampilan, semester, lokasi, dan preferensi yang diisi sukarela.
- Setiap lowongan menampilkan sumber asli, tautan pendaftaran, tanggal ditemukan, dan tenggat bila tersedia.
- Prioritaskan sumber resmi/berizin: portal pemerintah, halaman karier perusahaan, dan platform yang menyediakan akses sah.
- Gunakan API/RSS/feeds resmi bila tersedia. Jangan melakukan scraping yang melanggar ketentuan layanan atau kontrol akses.
- Sediakan kurasi manual jika integrasi otomatis tidak tersedia.
- Notifikasi tenggat hanya dikirim kepada pengguna yang mengaktifkannya.
- Data CV/profil karier bersifat privat secara default.

## 7. Cakupan program studi

Setiap modul yang relevan harus dapat dikategorikan untuk:
- Teknik Industri
- Teknik Informatika
- Teknik Sipil
- Teknik Mesin

Contoh bidang Teknik Mesin: desain mekanik, CAD/CAM, manufaktur, maintenance, otomotif, HVAC, pengelasan, quality engineering, dan energi. Daftar bidang ini merupakan kategori awal, bukan pembatas.

## 8. Kriteria penerimaan tingkat proyek

- Seluruh menu publik memiliki halaman dan status konten yang jelas.
- Login, logout, dan pemeriksaan izin berjalan di backend.
- Pengguna tidak dapat membaca/mengubah data milik pengguna lain tanpa izin.
- Formulir menyimpan data dan menampilkan nomor/status pengajuan.
- Admin dapat mengelola konten dan konfigurasi sesuai hak akses.
- Tautan Portal UST dan SIPEDAR tersedia dan diuji.
- Empat program studi tersedia pada filter/kategori.
- Aset logo yang belum diverifikasi tampil sebagai placeholder.
- Tampilan responsif pada layar HP dan desktop.
- Ada validasi, pesan error, loading state, dan empty state.
- Ada dokumentasi deployment, backup, dan pemulihan.

## 9. Batasan dan keputusan yang belum dikunci

- Identitas visual final, logo, dan panduan merek menunggu aset asli yang diverifikasi.
- URL Portal UST harus diuji ulang sebelum dipasang; SIPEDAR menggunakan URL resmi yang telah diketahui.
- Website Fakultas Teknik, perpustakaan, dan e-learning menunggu URL resmi.
- Skema login kampus/SSO tidak diasumsikan tersedia. Versi awal dapat menggunakan akun portal sendiri dengan kebijakan akun yang jelas.
- Integrasi WhatsApp, email transaksional, AI eksternal, kalender eksternal, dan penyedia data lowongan memerlukan keputusan serta kredensial terpisah.
- Penyimpanan data persisten harus dipilih setelah model data dan kebutuhan volume ditetapkan. Netlify Blobs cocok untuk kebutuhan sederhana tertentu, tetapi bukan pengganti otomatis database relasional untuk semua skenario.

## 10. Tahapan pengembangan

1. Fondasi repository, desain responsif, autentikasi, peran, dan penyimpanan.
2. Beranda, informasi publik, Portal Kampus, dan manajemen konten.
3. Layanan Mahasiswa dan alur pengajuan.
4. Internal Hub dan administrasi organisasi.
5. Event Center, QR check-in, dan sertifikat.
6. Pusat Karir dan Smart Internship Finder.
7. Sistem Apresiasi, Etalase Teknik, dan Engineering Student Center.
8. Asisten Digital, notifikasi, analitik, hardening keamanan, dan optimasi.

**Prinsip rilis:** setiap tahap harus diuji sebelum tahap berikutnya dianggap selesai.
