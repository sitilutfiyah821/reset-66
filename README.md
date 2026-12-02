# Reset 66

Petualangan 66 hari membangun kebiasaan bersama Sekar, peracik jamu desa. Setiap kebiasaan adalah satu bahan ramuan; kumpulkan semua bahan dalam sehari untuk meracik satu ramuan.

Alamat app: https://sitilutfiyah821.github.io/reset-66/

## Cara main

- **Desa**: misi hari ini. Centang setiap bahan (+10 XP). Semua bahan terkumpul = ramuan jadi (+20 XP). Tombol **Kemarin** untuk centang yang terlupa.
- **Ujian Peracik** di hari 16, 33, 50, dan 66. Lulus bila minimal 75% hari di wilayah itu tuntas: tugas naik tingkat + 100 XP. Belum lulus: tingkat diulang di wilayah berikutnya.
- **Jimat melati**: didapat tiap 7 hari beruntun (maksimal 2). Satu jimat menjaga streak bila bolos sehari.
- **Peta**: 66 hari melewati Sawah Fondasi, Hutan Bambu, Pasar Rempah, dan Taman Puncak. Ketuk sebuah hari untuk melihat rinciannya.
- **Tas**: atribut, rak ramuan, dan lencana.
- **Diari**: suasana hati dan cerita singkat, maksimal 100 kata.

## Tingkat tugas

| Bahan | Tingkat 1 | Tingkat 2 | Tingkat 3 | Tingkat 4 |
| --- | --- | --- | --- | --- |
| Daun sereh (air) | 5 gelas | 6 gelas | 7 gelas | 8 gelas (±2 liter) |
| Jahe merah (gerak) | jalan 10 menit | 15 menit | 20 menit + otot 2×/minggu | 30 menit + otot 2×/minggu |
| Daun pandan (pikiran) | hening 3 menit | 3 hal disyukuri | hening 10 menit + syukur | hening 10 menit + rencana esok |
| Kayu manis (layar) | tanpa HP 30 menit sebelum tidur | medsos maks. 2 jam | maks. 1,5 jam | maks. 1 jam |
| Kunyit (mandi) | air dingin 30 detik | 60 detik | 90 detik | 90 detik, sebelum 07.00 |

Target akhir mengikuti anjuran umum: aktivitas fisik 150–300 menit per minggu (WHO 2020) dan air minum sekitar 8 gelas per hari (Kemenkes). Sesuaikan bila punya kondisi kesehatan tertentu.

## Memasang di HP

- **Android (Chrome):** buka alamat app → menu **⋮** → **Instal aplikasi**.
- Buka **Pengaturan** (ikon gerigi) → **Nyalakan notifikasi**, lalu **Pasang di Google Calendar** supaya tetap diingatkan meski app tertutup.

## Sinkron HP & laptop

Pengaturan → **Masuk dengan Google** di HP dan laptop dengan akun yang sama. Data disimpan di Firebase proyek `one-for-all-2116f` (sama dengan One for All), di `users/{uid}/apps/reset66`. Sebelum masuk, data hanya ada di perangkat itu.

## Memperbarui app

Unggah file yang berubah, lalu naikkan `VERSI` di `sw.js` (`r66-v1` → `r66-v2`, dan seterusnya) supaya HP mengambil versi terbaru.

## Isi folder

- `index.html` — tampilan dan logika permainan
- `sync.js` — login Google dan sinkron lewat Firebase
- `firebase-config.js` — alamat proyek Firebase (boleh publik; data dijaga login dan aturan Firestore)
- `sw.js` — supaya app bisa dibuka tanpa internet dan notifikasi bisa diketuk
- `manifest.webmanifest` — nama, ikon, dan pintasan
- `icons/` — ikon botol ramuan
