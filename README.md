## Rental Kendaraan

Aplikasi rental kendaraan sederhana yang dibuat dengan Laravel 11.

Applikasi antar pengguna menggunakan solidjs dengan tailwindcss

dimana sistem ini adalah sistem berarsitektur mikro service

Layanan yang digunakan adalah

- layanan authentifikasi
- layanan kendaraan
- layanan penyewaan

layanan kendaraan mempunyai tabel

- kendaraan
- jenis kendaraan
- kategori kendaraan
- pemilik kendaraan
- pabrikan kendaraan

layanan penyewaan mempunyai tabel

- penyewaan
- detail penyewaan

layanan authentifikasi mempunyai tabel

- user

gunakan UUID versi 4 sebagai primary key
dan selalu ada created_at dan updated_at, deleted_at, dan created_by, updated_by

ketika data diperbaharui atau dihapus, pastikan untuk mengisi updated_by
