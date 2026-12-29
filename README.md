<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/splash_mark_dark.png">
  <img src="./assets/splash_mark.png" alt="Logo Artha" width="80">
</picture>

# Artha

Artha adalah aplikasi pencatat arus kas dan budgeting harian untuk Android. Aplikasi ini berjalan 100% offline di perangkat Anda, tanpa perlu membuat akun dan tanpa iklan.

## Unduh APK

Unduh **Artha v1.4.0+9 (DB v5)** (`artha-android-v1.4.0+9.apk`) langsung dari [Unduhan Langsung v1.4.0](https://github.com/hahahagi/artha-releases/releases/download/v1.4.0/artha-android-v1.4.0+9.apk) atau lihat seluruh rilis di halaman [GitHub Releases Artha](https://github.com/hahahagi/artha-releases/releases/latest).

Gratis untuk Android dan bisa langsung dipakai tanpa perlu membuat akun atau login.

## Pembaruan Utama v1.4.0+9 (DB v5)

- **Insight Keuangan Offline:** Pantau status keuangan bulanan (`Hemat`, `Mepet`, `Boros`, `Belum Ada Catatan`), perbandingan bulan lalu (MoM), rata-rata pengeluaran harian (burn rate), dan top 3 kategori, serta cetak otomatis blok insight dan catatan AI ke laporan PDF dan Excel (.xlsx).
- **Asisten AI Agentic (BYOK, Opsional):** Mendukung Google Gemini dan OpenAI-compatible dengan penyimpanan API key terenkripsi lewat Android Keystore. Bisa baca data keuangan otomatis dan menjalankan aksi di 5 domain (Transaksi, Budget, Dompet, Utang/Piutang, Transaksi Rutin) lewat kartu konfirmasi 1 ketuk.
- **Animasi Mikro & Bahasa Lebih Natural:** Tambahan animasi ringan pada angka saldo, kartu insight, dan chat AI, serta gaya bahasa aplikasi yang lebih santai dan mudah dibaca.
- **Notifikasi Lebih Ramah (termasuk patch v1.3.1+8):** Ringkasan notifikasi transaksi lebih jelas dengan tombol aksi cepat `Tinjau` dan `Abaikan`.
- **Migrasi DB v5 & Backup JSON v5:** Migrasi otomatis tanpa menghapus data lama dari DB v4. Backup JSON v5 kompatibel memulihkan file backup v2, v3, dan v4, serta tidak pernah menyertakan API key maupun konfigurasi AI pribadi kamu.

## Tampilan Aplikasi

<p align="center">
  <img src="./screenshots/01-dashboard-light.jpg" alt="Beranda Artha mode terang" width="15%">
  <img src="./screenshots/02-transactions-light.jpg" alt="Daftar transaksi Artha mode terang" width="15%">
  <img src="./screenshots/03-budget-light.jpg" alt="Budgeting bulanan Artha mode terang" width="15%">
  <img src="./screenshots/04-wallets-light.jpg" alt="Daftar dompet Artha mode terang" width="15%">
  <img src="./screenshots/05-input-light.jpg" alt="Catat transaksi Artha mode terang" width="15%">
  <img src="./screenshots/06-debts-light.jpg" alt="Utang dan piutang Artha mode terang" width="15%">
</p>

<details>
<summary>Lihat tampilan Dark Mode</summary>

<p align="center">
  <img src="./screenshots/01-dashboard-dark.jpg" alt="Beranda Artha mode gelap" width="15%">
  <img src="./screenshots/02-transactions-dark.jpg" alt="Daftar transaksi Artha mode gelap" width="15%">
  <img src="./screenshots/03-budget-dark.jpg" alt="Budgeting bulanan Artha mode gelap" width="15%">
  <img src="./screenshots/04-wallets-dark.jpg" alt="Daftar dompet Artha mode gelap" width="15%">
  <img src="./screenshots/05-input-dark.jpg" alt="Catat transaksi Artha mode gelap" width="15%">
  <img src="./screenshots/06-debts-dark.jpg" alt="Utang dan piutang Artha mode gelap" width="15%">
</p>

</details>

## Fitur Utama

- **Multi-Dompet & Transfer:** Pisahkan **Saldo Siap Pakai** dari dompet berlabel **Simpanan** serta pantau **Total Aset** langsung dari Dashboard. Biaya admin transfer antar dompet dicatat terpisah agar tidak mencemari laporan pengeluaran bulanan.
- **Pencatatan Harian Cepat:** Catat pemasukan dan pengeluaran dengan cepat, lengkap dengan pencarian riwayat transaksi. Saldo dompet tetap boleh bernilai minus apabila Anda lupa mencatat pemasukan lebih dulu.
- **Budgeting Bulanan:** Tetapkan target pengeluaran per kategori dengan indikator warna saat pemakaian mendekati atau melewati batas. Target dari bulan lalu bisa disalin langsung tanpa perlu mengatur ulang dari awal.
- **Utang & Piutang:** Catat cicilan maupun pinjaman ke teman beserta riwayat pembayarannya agar tidak ada yang terlewat.
- **Privasi & Backup Mandiri:** Semua data tersimpan 100% di perangkat Anda. Anda dapat mengekspor cadangan data dan memulihkannya kembali kapan saja melalui menu Pengaturan.

## Cara Instalasi & Update

1. Unduh file `artha-android-v1.4.0+9.apk` dari [tautan rilis v1.4.0](https://github.com/hahahagi/artha-releases/releases/download/v1.4.0/artha-android-v1.4.0+9.apk) atau halaman [GitHub Releases Artha](https://github.com/hahahagi/artha-releases/releases/latest).
2. Buka file `.apk` yang sudah terunduh di perangkat Android kamu untuk memulai pemasangan.
3. Bila diminta, aktifkan izin instalasi aplikasi dari sumber tidak dikenal pada browser atau pengelola file yang kamu pakai, lalu lanjutkan hingga selesai.
4. Untuk memperbarui dari versi sebelumnya (seperti `v1.3.0+7` atau `v1.3.1+8`), pasang file `.apk` terbaru langsung menimpa aplikasi yang sudah terpasang.

> [!WARNING]
> **Selalu ekspor Backup JSON** dari menu Pengaturan sebelum menginstal **v1.4.0+9 (DB v5)** atau mengganti HP. Saat melakukan update, **jangan menghapus (uninstall)** aplikasi lama terlebih dahulu agar seluruh catatan kamu tetap aman. Berkas Backup JSON v2, v3, dan v4 lama tetap kompatibel untuk di-restore di v1.4.0+9, sedangkan API key dan konfigurasi AI pribadi tidak pernah disertakan dalam file backup.
