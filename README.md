# Falcha Trans Indonesia

Website rental mobil berbasis React + Vite.

## Menjalankan

```bash
npm install
npm run dev
npm run build
```

`npm run dev` membuka server Vite. `npm run build` membuat output produksi di `dist/`.

## Deploy

- **Netlify:** `public/_redirects` mengarahkan refresh route ke `index.html`.
- **Vercel:** `vercel.json` berisi rewrite yang sama.
- **GitHub Pages:** untuk project site, set `base` di `vite.config.js` sesuai nama repository, misalnya `/nama-repository/`, lalu gunakan `public/404.html` sebagai fallback route. BrowserRouter memakai `BASE_URL` yang sama. Jika deploy dari `dist/`, pastikan `404.html` ikut tersalin.

## Hal yang diganti klien

- Nomor WhatsApp di `src/config.js` (`WA_NUMBER`)
- Nama bisnis dan teks kontak di `src/config.js`
- Foto mobil di `src/assets/cars/` sesuai daftar pada `src/assets/cars/README.md`
- Foto hero di `src/assets/hero.jpg`
- Foto bagian Tentang di `src/assets/tentang.jpg`
- Harga dan spesifikasi di `src/data/cars.js`
- Teks halaman utama di `src/pages/HomePage.jsx`

## Riwayat pencarian

Riwayat disimpan di localStorage dengan key `falcha:riwayat-pencarian`. Data berupa array `{ query, time }`, dibatasi maksimal 8 item. Duplikat dipindahkan ke atas dan urutan terbaru selalu pertama. Jika localStorage gagal, pencarian tetap berjalan tanpa riwayat.

Untuk mengubah batas, ubah konstanta `MAX_HISTORY` di `src/config.js`.
