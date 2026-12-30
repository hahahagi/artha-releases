<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/splash_mark_dark.png">
  <img src="./assets/splash_mark.png" alt="Logo Artha" width="80">
</picture>

# Artha

Artha adalah aplikasi pencatat arus kas dan budgeting harian untuk Android. Aplikasi ini berjalan 100% offline di perangkat Anda, tanpa perlu membuat akun dan tanpa iklan.

## Unduh APK

Unduh **Artha v1.4.1+10 (DB v5)** (`artha-android-v1.4.1+10.apk`) langsung dari [Unduhan Langsung v1.4.1](https://github.com/hahahagi/artha-releases/releases/download/v1.4.1/artha-android-v1.4.1+10.apk) atau lihat seluruh rilis di halaman [GitHub Releases Artha](https://github.com/hahahagi/artha-releases/releases/latest).

Gratis untuk Android dan bisa langsung dipakai tanpa perlu membuat akun atau login.

## Pembaruan Utama v1.4.1+10 (DB v5)

- **Deteksi Notifikasi Hybrid:** Selain preset bank dan e-wallet bawaan, sekarang kamu bisa memilih aplikasi custom yang ingin dipantau lengkap dengan generic parser untuk membaca notifikasi transaksi secara fleksibel.
- **Filter OTP Mutlak & Toggle Saring Promo:** Notifikasi OTP otomatis diblokir agar tidak masuk ke kotak masuk transaksi, dan kamu bisa mengaktifkan atau menonaktifkan penyaringan notifikasi promo sesuai kebutuhan.
- **Perapian Bahasa Layar Lama:** Penyesuaian gaya bahasa pada berbagai layar lama supaya lebih santai, konsisten, dan enak dibaca di seluruh aplikasi.
- **Stabilitas Build & DB Tetap v5:** Penyesuaian konfigurasi Gradle heap `-Xmx2G` untuk perangkat pengembangan RAM 8 GB, sementara skema database tetap di **DB v5** sehingga upgrade dari `v1.4.0+9` berjalan mulus tanpa migrasi ulang.
- **Fitur v1.4.0+9 Tetap Hadir:** Insight Keuangan Offline (status bulanan, MoM, burn rate, top 3 kategori, cetak ke PDF/Excel) serta Asisten AI Agentic opsional (BYOK) tetap tersedia dengan backup JSON v5 yang kompatibel memulihkan backup v2, v3, dan v4 tanpa menyertakan API key maupun konfigurasi AI pribadi kamu.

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

1. Unduh file `artha-android-v1.4.1+10.apk` dari [tautan rilis v1.4.1](https://github.com/hahahagi/artha-releases/releases/download/v1.4.1/artha-android-v1.4.1+10.apk) atau halaman [GitHub Releases Artha](https://github.com/hahahagi/artha-releases/releases/latest).
2. Buka file `.apk` yang sudah terunduh di perangkat Android kamu untuk memulai pemasangan.
3. Bila diminta, aktifkan izin instalasi aplikasi dari sumber tidak dikenal pada browser atau pengelola file yang kamu pakai, lalu lanjutkan hingga selesai.
4. Untuk memperbarui dari `v1.4.0+9` (atau versi sebelumnya seperti `v1.3.0+7` dan `v1.3.1+8`), pasang file `.apk` terbaru langsung menimpa aplikasi yang sudah terpasang.

> [!WARNING]
> **Selalu ekspor Backup JSON** dari menu Pengaturan sebelum menginstal **v1.4.1+10 (DB v5)** atau mengganti HP. Saat melakukan update, **jangan menghapus (uninstall)** aplikasi lama terlebih dahulu agar seluruh catatan kamu tetap aman. Karena database tetap menggunakan **DB v5**, update dari `v1.4.0+9` tidak mengubah struktur data, dan berkas Backup JSON v2, v3, serta v4 lama tetap kompatibel untuk di-restore di v1.4.1+10. API key dan konfigurasi AI pribadi tidak pernah disertakan dalam file backup.
