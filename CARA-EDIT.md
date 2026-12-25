# Cara memperbarui portfolio

Semua teks dan angka ada di **content.js**. Desain ada di index.html dan tidak perlu disentuh.

## Mengubah isi
1. Buka repo ini di GitHub, klik `content.js`, lalu klik ikon pensil.
2. Ubah teksnya, klik **Commit changes**.
3. Tunggu beberapa menit, lalu muat ulang website dengan Ctrl+F5.

Teks ditulis dua bahasa: `L("teks Indonesia", "English text")`. Kalau cuma `"teks biasa"`, teks itu tampil di kedua bahasa.

Kalau website menampilkan pesan "content.js tidak terbaca", ada koma atau tanda kutip yang hilang. Buka tab **History** di file itu untuk melihat perubahan terakhir.

## Yang paling sering diubah
| Ingin | Caranya |
|---|---|
| Ganti CV | Upload file baru dengan nama yang sama: `CV-M-Fahril-Luthfi.pdf` |
| Tampilkan WhatsApp | Isi `whatsapp: "62812..."` di bagian profil |
| Tambah pengalaman kerja | Isi `pengalaman`, contohnya sudah ada. Bagian ini muncul sendiri saat terisi |
| Tambah sertifikat | Tambah satu baris di `sertifikat` |
| Tambah proyek | Salin satu blok `{ id: ... },` di `proyek`, ganti `id` dan isinya. Halaman studi kasusnya dibuat otomatis |
| Sembunyikan status magang | Kosongkan: `status: ""` |

## Jenis grafik untuk studi kasus
`batang` (perbandingan), `kolom` (per bulan), `garis` (tren), `petak` (kelompok), `tabel`. Salin dari proyek yang sudah ada, lalu ganti angkanya.

## Link yang bisa dibagikan
- Bahasa Indonesia: `https://mfahrilluthfi-create.github.io`
- Bahasa Inggris: `https://mfahrilluthfi-create.github.io/#en`
- Satu studi kasus: `.../#studi-bike` (Indonesia) atau `.../#case-bike` (Inggris)
