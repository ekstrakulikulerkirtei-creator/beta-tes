# Keuangan Wirausaha KIR TEI

Aplikasi web untuk mencatat keuangan Divisi Wirausaha KIR TEI: uang masuk, uang keluar, foto bukti, dan laporan siap cetak. Dibuat untuk dipakai dari HP Android, bisa dipasang seperti aplikasi biasa.

**Versi saat ini:** v3.12.0 (lihat riwayat perubahan di bagian atas `index.html`)

## Fitur

- **Catat uang masuk dan keluar** dengan kategori (Setoran Harian, Belanja, Keperluan Organisasi, Lain-lain), tanggal, jam, dan **nama penanggung jawab** (nama asli sesuai ID card).
- **Foto bukti wajib** di setiap catatan, disimpan di Google Drive.
- **Untung belanja:** belanja dianggap modal, setoran sampai belanja berikutnya dianggap hasil. Untung = setoran − modal, lengkap dengan persen dan status berjalan atau selesai.
- **Riwayat dan pencarian**, termasuk mencari di 2 atau 3 bulan sekaligus. Hapus catatan memakai PIN hapus dan alasan, dan tercatat di Riwayat Hapus.
- **Laporan siap cetak:** mingguan, bulanan, atau seluruh bulan dalam satu periode, dengan catatan kendala, tanda tangan pembina, ketua wirausaha, dan penanggung jawab.
- **Periode kepengurusan:** modal awal, tutup buku (reset) saat ganti pengurus, dan arsip pengurus lama yang bisa dilihat dan dicetak tetapi tidak bisa diubah.
- **Tutorial interaktif** untuk pengguna baru, bisa dibuka lagi dari menu samping.
- **PIN login diingat di perangkat** (dihapus saat Keluar atau "Lupakan PIN").
- **Bisa dipasang (PWA):** tombol **Pasang aplikasi** ada di menu samping.

## Cara kerja

| Bagian | Isi |
|---|---|
| Tampilan | `index.html`, satu berkas berisi HTML, CSS, dan JavaScript (tanpa framework), dihosting di GitHub Pages |
| Server | Google Apps Script (`Code.gs`, tidak ada di repo ini) yang dipasang sebagai Web App |
| Database | Google Sheets: Transaksi, Pengaturan, Periode, Riwayat Hapus, Riwayat Modal |
| Foto | Folder di Google Drive |
| PWA | `manifest.webmanifest`, `sw.js`, folder `icons/` |

Perhitungan untung belanja dilakukan di sisi tampilan, jadi `Code.gs` tidak perlu diubah untuk fitur itu.

## Isi repo

```
index.html              aplikasi utama
manifest.webmanifest    data pemasangan aplikasi (nama, warna, ikon)
sw.js                   service worker (cache halaman utama; data keuangan tidak pernah disimpan)
icons/                  ikon aplikasi (logo aplikasi), berbagai ukuran
LICENSE                 lisensi
```

## PIN

Semua PIN disimpan di sheet **Pengaturan** pada Google Sheets, bukan di kode:

| Sel | Fungsi | Panjang |
|---|---|---|
| B1 | PIN login | 4 angka |
| B2 | PIN hapus catatan dan atur modal awal | 4 angka |
| B3 | PIN reset (tutup buku) | 6 angka |

Ganti PIN langsung di sheet itu. Jangan menuliskan PIN di repo.

## Menjalankan dan memasang

1. Buka alamat GitHub Pages repo ini lewat **Chrome** di Android.
2. Ketuk **☰** lalu **Pasang aplikasi** (atau menu Chrome ⋮ → *Instal aplikasi*).
3. Di iPhone: buka lewat Safari, ketuk Bagikan → *Tambah ke Layar Utama*.

Tombol pasang tidak berfungsi bila halaman dibuka dari dalam aplikasi lain seperti WhatsApp atau Instagram. Salin tautannya dan buka di Chrome.

Untuk mencoba di komputer, jalankan server lokal di folder repo, lalu buka `http://localhost:8000`:

```
python3 -m http.server 8000
```

Service worker hanya aktif lewat `https` atau `localhost`.

## Mengubah server (Apps Script)

1. Salin kode `Code.gs` ke proyek Apps Script yang terhubung dengan Google Sheets.
2. Jalankan fungsi otorisasi Drive satu kali dan setujui izinnya (diperlukan untuk menyimpan foto).
3. **Deploy → New deployment → Web app**, akses *Anyone*, lalu salin URL `/exec`.
4. Tempel URL itu pada konstanta `API_URL` di `index.html`.

Setelah mengubah `Code.gs`, buat **versi deployment baru** supaya perubahan berlaku.

## Mengembangkan

- Nomor versi: `utama.fitur.perbaikan`. Perbaikan kecil naikkan angka ke-3, fitur baru naikkan angka ke-2 dan kembalikan angka ke-3 ke 0. Ubah `VERSI_UTAMA`, `VERSI_FITUR`, `VERSI_PERBAIKAN`, `VERSI_TGL`, `VERSI_KET` dan tambahkan catatan di komentar paling atas `index.html`.
- Ubah berkas lewat cabang terpisah, lalu gabungkan lewat Pull Request. Perubahan di `main` langsung tampil di GitHub Pages.
- Setelah mengubah `index.html`, cek sintaks JavaScript-nya dan uji di HP Android sungguhan, terutama bagian keyboard, foto, dan cetak.
- Saat `sw.js` atau daftar berkas yang dicache berubah, ganti nama `CACHE` di `sw.js` supaya cache lama terhapus.

## Lisensi

Lihat berkas [LICENSE](LICENSE).
