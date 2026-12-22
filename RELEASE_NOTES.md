## Artha v1.2.0 (Build 6 · DB v3)

### Fitur Baru
- Pemisahan **Saldo Siap Pakai** vs **Total Aset** (migrasi otomatis ke DB v3).
- Layar **Pengaturan** mandiri yang dapat diakses via ikon gerigi.
- Ketuk ulang tab aktif untuk kembali cepat ke bagian atas (*scroll-to-top*).

### Peningkatan UI/UX
- Header layar **Transaksi** ter-pin (navigasi bulan & pencarian selalu terjangkau).
- Menghapus duplikasi tombol FAB `+` pada layar **Dompet & Utang**.
- Menampilkan sisa saldo langsung pada pemilih dompet.
- Lencana **Simpanan** untuk menandai dompet tabungan serta dukungan *haptic feedback*.

### Perbaikan Bug & Kompatibilitas
- Perbaikan alur arsip dan hapus permanen.
- Memblokir pengarsipan dompet yang masih memiliki saldo non-nol.
- Kompatibilitas penuh untuk *restore* berkas Backup JSON v2 lama.

### Catatan Pembaruan
- **Wajib ekspor Backup JSON** lewat menu **Pengaturan** sebelum memperbarui ke **v1.2.0** (migrasi otomatis ke DB v3).
- Kompatibel mundur: berkas **Backup JSON v2** lama tetap dapat di-restore di v1.2.0.
- Pasang langsung menimpa versi sebelumnya tanpa menghapus aplikasi lama.
- Berkas: [`artha-android-v1.2.0+6.apk`](https://github.com/hahahagi/artha-releases/releases/download/v1.2.0/artha-android-v1.2.0+6.apk) (SHA-256: `3F3B193C3ED510749C322587812C7881F9212C110FE562484C909AACCDD7E3E6`).
