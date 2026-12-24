# vendor-b

Layanan API **Vendor B** berbasis Node.js & Express untuk menyediakan data produk terstandar dari database Neon (terhubung dengan `vendorA` dan `banyuwangi-integrator`).

## Live Deployment
- Production: https://vendor-b-beta.vercel.app

## Endpoints
- `GET /status` — Cek status layanan (`{ "ok": true, "service": "vendor-b-api" }`)
- `GET /products/standard` — Mengambil daftar produk dari tabel `products_vendor_b` (diurutkan berdasarkan `sku`, dengan format tipe data standar: `price` sebagai Number dan `isAvailable` sebagai Boolean)

## Struktur Project
- `index.js` — Entry point Express, middleware CORS/JSON, error handler, dan definisi route
- `db.js` — Konfigurasi koneksi database Neon
- `package.json` — Daftar dependensi dan script project

## Menjalankan Secara Lokal
```bash
npm install
npm start
```
