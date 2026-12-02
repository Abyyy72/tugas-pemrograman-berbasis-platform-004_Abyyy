# Kegiatan Praktikum Pertemuan 02 â€” Routing Express.js (Jadwal & Peserta Bersarang)

Dokumentasi implementasi backend Pertemuan 2 pada folder [backend](./backend) menggunakan Express `4.21.2` dengan data array sementara (`mock.js`).

## Tujuan

1. Membuat REST API modular dengan Express.js (`app.js`, `server.js`, `routes/index.js`, `routes/jadwal.js`, `routes/peserta.js`).
2. Menerapkan routing statis, route parameter (`:id`), query parameter (`?status=`), dan route bersarang (`/:jadwalId/peserta` dengan `express.Router({ mergeParams: true })`).
3. Menangani method `GET`, `POST`, `PUT`, `DELETE`, serta fallback `404` untuk route yang tidak terdaftar.

## Cara Menjalankan

Dari folder `backend/`:

```bash
npm install
npm run dev
```

Server berjalan di `http://localhost:3000` dengan base URL API `http://localhost:3000/api/v1`.

## Struktur Kode

```text
backend/
â”œâ”€â”€ package.json
â”œâ”€â”€ package-lock.json
â””â”€â”€ src/
    â”œâ”€â”€ app.js
    â”œâ”€â”€ server.js
    â”œâ”€â”€ data/
    â”‚   â””â”€â”€ mock.js
    â””â”€â”€ routes/
        â”œâ”€â”€ index.js
        â”œâ”€â”€ jadwal.js
        â””â”€â”€ peserta.js
```

## Hasil Pengujian (8 Kasus Uji Modul)

Pengujian dijalankan langsung terhadap aplikasi Express di `backend/src/app.js`:

| No. | Request | Harapan | Hasil Aktual |
|---|---|---|---|
| 1 | `GET /api/v1` | `200`, pesan welcome | `200` â€” `{"status":true,"message":"Welcome to API v1","data":null}` |
| 2 | `GET /api/v1/jadwal?status=aktif` | `200`, hanya data aktif | `200` â€” `{"status":true,"message":"Daftar jadwal berhasil diambil","data":[{"id":1,"mataKuliah":"Pemrograman Berbasis Platform","status":"aktif"},{"id":2,"mataKuliah":"Basis Data","status":"aktif"}]}` |
| 3 | `GET /api/v1/jadwal/abc` | `400`, id harus angka | `400` â€” `{"status":false,"message":"id harus berupa angka"}` |
| 4 | `GET /api/v1/jadwal/99` | `404`, jadwal tidak ditemukan | `404` â€” `{"status":false,"message":"Jadwal tidak ditemukan"}` |
| 5 | `POST /api/v1/jadwal` (`{"mataKuliah":"Keamanan Aplikasi","status":"aktif"}`) | `201`, objek baru | `201` â€” `{"status":true,"message":"Jadwal berhasil ditambahkan","data":{"id":4,"mataKuliah":"Keamanan Aplikasi","status":"aktif"}}` |
| 6 | `GET /api/v1/jadwal/1/peserta` | `200`, peserta jadwal 1 | `200` â€” `{"status":true,"message":"Daftar peserta berhasil diambil","data":[{"id":101,"jadwalId":1,"nim":"2026001","nama":"Alya"},{"id":102,"jadwalId":1,"nim":"2026002","nama":"Bima"}]}` |
| 7 | `GET /api/v1/jadwal/1/peserta/103` | `404`, peserta berada di jadwal lain | `404` â€” `{"status":false,"message":"Peserta tidak ditemukan pada jadwal ini"}` |
| 8 | `GET /api/v1/alamat-salah` | `404`, fallback route | `404` â€” `{"status":false,"message":"Route GET /api/v1/alamat-salah tidak ditemukan"}` |

## Catatan Perbandingan ATLAS vs Latihan

- API latihan mengembalikan status `404` untuk resource atau route yang tidak ditemukan sesuai semantik HTTP yang lazim.
- Pada implementasi lama sistem ATLAS, path API yang tidak cocok mengembalikan `500 Api tidak tersedia`. Kode latihan tetap mempertahankan `404` sesuai instruksi modul.

## Bukti Screenshot (Belum Dilampirkan)

Simpan 5 screenshot wajib ke folder `screenshots/`:
- `screenshots/p2-01-welcome.png` â€” `GET /api/v1` (`200`)
- `screenshots/p2-02-filter.png` â€” `GET /api/v1/jadwal?status=aktif` (`200`)
- `screenshots/p2-05-post.png` â€” `POST /api/v1/jadwal` (`201`)
- `screenshots/p2-06-nested.png` â€” `GET /api/v1/jadwal/1/peserta` (`200`)
- `screenshots/p2-07-negatif.png` â€” salah satu kasus negatif `400`/`404`

