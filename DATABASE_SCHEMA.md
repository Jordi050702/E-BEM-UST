# DATABASE SCHEMA — E-BEM FT UST

Dokumen ini adalah rancangan logis awal. Tipe data dan sintaks final disesuaikan dengan storage yang dipilih. Untuk implementasi relasional, gunakan primary key, foreign key, unique constraints, indexes, dan transaksi. Untuk Netlify Blobs, struktur key/value perlu dirancang terpisah dan tidak boleh dianggap setara dengan database relasional.

## 1. Konvensi umum

- Primary key: UUID atau ID unik yang tidak mudah ditebak.
- Waktu: UTC dalam penyimpanan; tampilkan sesuai zona waktu pengguna (Asia/Jakarta).
- Setiap tabel penting memiliki `created_at`, `updated_at`.
- Data yang dihapus secara logis dapat memakai `deleted_at` jika sesuai kebijakan.
- Data sensitif diminimalkan dan akses dicatat.
- Jangan simpan password plaintext.
- Foreign key dan pemeriksaan kepemilikan diterapkan di backend.

## 2. Tabel identitas dan akses

### `users`
| Kolom | Tipe konseptual | Catatan |
|---|---|---|
| id | UUID | PK |
| student_number | VARCHAR nullable | NIM; unik jika diisi dan kebijakan mengizinkan |
| full_name | VARCHAR | Nama |
| email | VARCHAR | Unique |
| password_hash | TEXT | Hash kuat, bukan password asli |
| status | ENUM | pending, active, suspended |
| study_program_id | UUID nullable | FK |
| cohort_year | SMALLINT nullable | Angkatan |
| avatar_path | TEXT nullable | Referensi file |
| last_login_at | TIMESTAMP nullable | Aktivitas |
| created_at / updated_at | TIMESTAMP | Audit waktu |

### `roles`
`id`, `code` (unique), `name`, `description`, `created_at`.

### `permissions`
`id`, `code` (unique), `module`, `action`, `description`.

### `user_roles`
`user_id`, `role_id`, `assigned_by`, `assigned_at`. Unique gabungan `user_id + role_id`.

### `role_permissions`
`role_id`, `permission_id`. Unique gabungan.

### `sessions`
`id`, `user_id`, `session_token_hash`, `expires_at`, `revoked_at`, `created_at`, `last_seen_at`.

## 3. Data master organisasi

### `study_programs`
Empat data awal:
- `TI` — Teknik Industri
- `TIF` — Teknik Informatika
- `TS` — Teknik Sipil
- `TM` — Teknik Mesin

Kolom: `id`, `code`, `name`, `is_active`, `sort_order`.

### `organization_periods`
`id`, `name`, `start_date`, `end_date`, `status`, `created_at`.

### `organization_units`
`id`, `period_id`, `parent_unit_id`, `name`, `description`, `sort_order`.

### `organization_members`
`id`, `period_id`, `unit_id`, `user_id` nullable, `display_name`, `position`, `study_program_id`, `contact_visibility`, `start_date`, `end_date`.

Jangan mempublikasikan nomor pribadi atau email privat tanpa persetujuan.

## 4. Konten dan navigasi

### `pages`
`id`, `slug` unique, `title`, `body`, `visibility`, `status`, `created_by`, `updated_by`, `published_at`.

### `announcements`
`id`, `title`, `summary`, `body`, `priority`, `visibility`, `status`, `published_at`, `expires_at`, `created_by`.

### `navigation_items`
`id`, `parent_id`, `label`, `path`, `external_url`, `visibility`, `required_permission`, `sort_order`, `is_enabled`.

### `site_settings`
`id`, `setting_key` unique, `setting_value`, `value_type`, `updated_by`, `updated_at`.

Jangan menyimpan secret API di `site_settings`; secret hanya di environment variables Netlify.

### `media_assets`
`id`, `asset_key`, `file_path`, `alt_text`, `source_url`, `verification_status`, `uploaded_by`, `created_at`.

Logo belum terverifikasi memakai `verification_status = pending` dan tidak ditampilkan sebagai logo resmi.

## 5. Layanan mahasiswa

### `service_categories`
`id`, `name`, `description`, `is_enabled`, `required_permission`.

### `service_tickets`
`id`, `ticket_number` unique, `category_id`, `requester_id`, `subject`, `description`, `visibility`, `status`, `assigned_to`, `submitted_at`, `closed_at`.

### `ticket_messages`
`id`, `ticket_id`, `sender_id`, `message`, `is_internal_note`, `created_at`.

### `ticket_attachments`
`id`, `ticket_id`, `storage_path`, `original_name`, `mime_type`, `size_bytes`, `uploaded_by`.

### `student_submissions`
Untuk aspirasi, pengaduan, survei, atau pengajuan lain bila modelnya berbeda dari tiket:
`id`, `submission_type`, `submitter_id` nullable, `anonymous_token_hash` nullable, `payload_json`, `status`, `assigned_to`, `created_at`, `resolved_at`.

Jangan menjanjikan anonimitas jika metadata teknis masih dapat mengidentifikasi pengirim. Jelaskan batas anonimitas sebelum formulir dikirim.

## 6. Event Center

### `events`
`id`, `slug`, `title`, `description`, `location`, `starts_at`, `ends_at`, `registration_opens_at`, `registration_closes_at`, `capacity`, `visibility`, `status`, `created_by`.

### `event_registrations`
`id`, `event_id`, `user_id`, `registration_data_json`, `status`, `registered_at`, `checked_in_at`. Unique gabungan sesuai aturan pendaftaran, misalnya `event_id + user_id`.

### `event_checkins`
`id`, `registration_id`, `qr_token_hash`, `checked_in_by`, `checked_in_at`, `checkin_method`.

### `certificates`
`id`, `event_id`, `registration_id`, `certificate_number`, `file_path`, `status`, `approved_by`, `issued_at`.

Nomor sertifikat unik. Sertifikat hanya diterbitkan setelah syarat kehadiran dan persetujuan dipenuhi.

## 7. Internal Hub

### `work_programs`
`id`, `period_id`, `unit_id`, `title`, `description`, `start_date`, `end_date`, `status`, `budget_plan`, `owner_id`.

### `tasks`
`id`, `work_program_id`, `title`, `description`, `assignee_id`, `created_by`, `priority`, `status`, `due_at`, `completed_at`.

### `meetings`
`id`, `title`, `meeting_at`, `location_or_link`, `created_by`, `visibility`.

### `meeting_attendees`
`meeting_id`, `user_id`, `attendance_status`.

### `meeting_minutes`
`id`, `meeting_id`, `minutes_body`, `document_path`, `approved_by`, `approved_at`.

### `finance_transactions`
`id`, `period_id`, `transaction_date`, `direction`, `category`, `description`, `amount`, `proof_path`, `created_by`, `verified_by`, `verified_at`.

Akses terbatas. Perubahan nominal dan verifikasi harus tercatat.

### `inventory_items`
`id`, `name`, `category`, `quantity`, `condition`, `storage_location`, `created_at`.

### `inventory_loans`
`id`, `item_id`, `borrower_id`, `quantity`, `borrowed_at`, `due_at`, `returned_at`, `condition_out`, `condition_in`, `approved_by`.

### `documents`
`id`, `title`, `category`, `storage_path`, `visibility`, `owner_id`, `uploaded_by`, `retention_until`, `created_at`.

## 8. Pusat Karir

### `opportunity_sources`
`id`, `name`, `source_type`, `base_url`, `terms_url`, `access_method`, `is_active`, `last_checked_at`.

### `opportunities`
`id`, `source_id`, `external_id`, `title`, `organization_name`, `description`, `opportunity_type`, `location`, `work_mode`, `application_url`, `published_at`, `deadline_at`, `study_program_tags`, `skill_tags`, `verification_status`, `last_seen_at`.

Deduplikasi memakai `source_id + external_id` bila tersedia; jika tidak, gunakan strategi fingerprint yang terdokumentasi.

### `career_preferences`
`id`, `user_id`, `study_program_id`, `preferred_locations`, `preferred_types`, `skills`, `interests`, `notification_enabled`, `updated_at`.

### `saved_opportunities`
`user_id`, `opportunity_id`, `saved_at`. Unique gabungan.

### `career_applications`
Opsional jika pengguna ingin melacak lamaran sendiri:
`id`, `user_id`, `opportunity_id`, `application_status`, `notes_private`, `applied_at`, `updated_at`.

Catatan lamaran bersifat privat.

### `alumni_profiles`
`id`, `display_name`, `graduation_year`, `study_program_id`, `industry`, `bio`, `contact_visibility`, `consent_status`.

Kontak alumni hanya ditampilkan sesuai persetujuan eksplisit.

## 9. Apresiasi dan Etalase Teknik

### `achievements`
`id`, `submitter_id`, `title`, `description`, `competition_name`, `level`, `achievement_date`, `study_program_id`, `evidence_path`, `verification_status`, `approved_by`, `public_consent`.

### `showcase_projects`
`id`, `owner_id`, `title`, `description`, `study_program_id`, `team_members_json`, `cover_asset_id`, `project_url`, `visibility`, `review_status`, `created_at`.

### `showcase_files`
`id`, `project_id`, `storage_path`, `file_type`, `caption`.

## 10. Notifikasi, audit, dan sistem

### `notifications`
`id`, `user_id`, `channel`, `title`, `body`, `target_url`, `status`, `scheduled_at`, `sent_at`, `created_at`.

### `notification_preferences`
`user_id`, `email_enabled`, `whatsapp_enabled`, `in_app_enabled`, `updated_at`.

Preferensi kanal hanya berlaku jika kanal tersebut benar-benar diintegrasikan dan pengguna memberi persetujuan.

### `audit_logs`
`id`, `actor_user_id`, `action`, `resource_type`, `resource_id`, `metadata_redacted`, `ip_hash` nullable, `created_at`.

Jangan memasukkan password, token, atau isi dokumen sensitif ke metadata.

### `scheduled_jobs`
`id`, `job_type`, `status`, `started_at`, `finished_at`, `result_summary`, `error_code`.

### `feedback`
`id`, `user_id` nullable, `page_path`, `rating`, `comment`, `created_at`.

## 11. Indeks dan aturan integritas yang disarankan

- Unique: `users.email`, `study_programs.code`, `pages.slug`, `announcements` sesuai kebutuhan, `events.slug`, `ticket_number`, `certificate_number`.
- Index: `service_tickets.requester_id + status`, `events.starts_at`, `opportunities.deadline_at`, `opportunities.verification_status`, `tasks.assignee_id + status`, `notifications.user_id + status`.
- Foreign key dengan aturan delete yang eksplisit.
- Transaksi untuk pendaftaran acara berkuota, penerbitan sertifikat, dan transaksi keuangan.
- Pemeriksaan izin object-level pada setiap operasi baca/tulis.
- Pagination untuk daftar besar.
- Data privat tidak boleh ikut endpoint publik.

## 12. Retensi dan privasi

- Tetapkan tujuan pengumpulan untuk setiap kolom data pribadi.
- Kumpulkan data minimum.
- Jelaskan tujuan, dasar pemrosesan, penerima, masa simpan, dan cara menghubungi pengelola.
- Sediakan prosedur koreksi dan penghapusan sesuai kewajiban hukum dan kebutuhan arsip.
- Batasi akses berdasarkan tugas.
- Buat kebijakan retensi untuk tiket, dokumen, keuangan, dan data alumni.
- Backup dienkripsi dan aksesnya dibatasi.
