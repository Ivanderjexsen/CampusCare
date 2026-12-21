# CampusCare
### Sistem Informasi Pengaduan Mahasiswa Berbasis Microservices

## 1. Deskripsi Proyek

CampusCare merupakan sistem informasi yang digunakan untuk membantu mahasiswa menyampaikan pengaduan kepada pihak kampus. Sistem ini memungkinkan mahasiswa mengirim pengaduan, memantau status pengaduan, serta melihat tanggapan dan riwayat penyelesaian.

## 2. Fitur Utama

- Login mahasiswa dan staf berdasarkan peran.
- Pengajuan pengaduan dengan kategori dan deskripsi.
- Melihat daftar dan detail pengaduan.
- Memantau status pengaduan.
- Staf memberikan tanggapan dan memperbarui status.
- Riwayat tanggapan dan perubahan status.
- Validasi urutan status: diajukan → diproses → selesai.

## 3. Teknologi yang Digunakan

| Komponen | Teknologi |
|---|---|
| Frontend | React + Vite |
| API Gateway | Node.js + Express |
| Complaint Service | PHP + Laravel |
| Resolution Service | Python + Flask |
| Database Complaint | MySQL |
| Database Resolution | MongoDB |
| Message Broker | RabbitMQ |
| Containerization | Docker Compose |
| Authentication | JWT |

## 4. Arsitektur Sistem

Sistem menggunakan pendekatan microservices yang terdiri dari frontend, API Gateway, Complaint Service, dan Resolution Service.

Frontend berkomunikasi dengan layanan backend melalui API Gateway. Komunikasi antarlayanan menggunakan REST API dan komunikasi asinkron melalui RabbitMQ.

## 5. Struktur Proyek

```text
UAS-Sistem_Enterprise/
├── frontend/
├── gateway/
├── complaint-service/
├── resolution-service/
├── docs/
├── .env.example
├── .gitignore
├── README.md
└── docker-compose.yml
```

## 6. Konfigurasi dan Instalasi

Petunjuk konfigurasi dan instalasi akan dilengkapi setelah seluruh komponen sistem selesai dikembangkan.

## 7. Pengujian

Dokumentasi pengujian fungsional, integrasi, komunikasi asinkron, dan simulasi kegagalan layanan akan ditambahkan setelah implementasi selesai.