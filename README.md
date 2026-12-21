# 🏗️ Mini Platform End-to-End — CPMK-4

## 📋 Informasi Proyek

- **Mata Kuliah:** Teknologi Platform
- **Pertemuan:** 14
- **Anggota Kelompok:** Mayalina Dewita Alnabe (NIM 26110008, Kelas A)
- **Tanggal:** 21 Desember 2026

## 🎯 Ringkasan Fitur

| No | Komponen | Status |
|----|----------|--------|
| 1 | Image Hygiene (citra minimal & aman) | ✅ Selesai |
| 2 | RBAC — Kebijakan hak akses | ✅ Selesai |
| 3 | Resource Limits (CPU & Memori) | ✅ Selesai |
| 4 | Healthcheck / Probes | ✅ Selesai |
| 5 | Backup Konfigurasi & Pemulihan | ✅ Selesai |
| 6 | Observabilitas (Log & Status) | ✅ Selesai |
| 7 | Dokumentasi Lengkap | ✅ Selesai |

# 🚀 Mini Platform Catatan

> Proyek lengkap — berjalan di Docker Compose, siap dipindahkan ke cloud.

## 📋 Fitur

- ✅ Web Server Nginx
- ✅ PHP-FPM dengan dukungan PostgreSQL
- ✅ Database PostgreSQL dengan inisialisasi otomatis
- ✅ Pencadangan otomatis harian
- ✅ Rahasia terpisah & aman
- ✅ Struktur rapi & siap deploy ke cloud

## 🚀 Cara Menjalankan

### Pertama Kali

```bash
# 1. Buat folder rahasia
mkdir secrets
mkdir backup

# 2. Buat file kata sandi
# PS D:\per14>[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes("kata_sandi_kamu"))
echo "ganti_kata_sandi_anda_disini" > secrets/db_password.txt

# 3. Salin konfigurasi lingkungan
copy .env.example .env

# 4. Bangun & jalankan
docker compose up -d --build
```

### Cara Jalankan

```bash
docker compose up -d
docker compose logs web
docker compose logs php
docker compose exec -it db psql -U app_user -d app_db
docker compose ps
docker compose exec backup sh /backup.sh
```

### Buka Aplikasi

🌐 http://localhost:8080

```bash
docker compose down
```
