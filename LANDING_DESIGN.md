# Artha Landing Page - Design Specification

Referensi visual dasar: `docs/design/artha-landing-ui.figcraft` (halaman `01 Tokens & Components` dan `02 Landing Page`), serta 7 screenshot asli `v1.4.1+10` di folder root `screenshots/01` sampai `07` (`-light.jpg` dan `-dark.jpg`) sebagai acuan tata letak 1:1 untuk simulasi interaktif React.

## 1. Frame Referensi (Kanvas `02 Landing Page`)
- `Landing_Desktop_Light_1440` (`1440 x hug`, Auto Layout vertical Hug, max container `1120px`, mode `Light`)
- `Landing_Mobile_Light_390` (`390 x hug`, Auto Layout vertical Hug, padding horizontal `20px`, konten `350px`, mode `Light`)
- `Landing_Desktop_Dark_1440` (`1440 x hug`, Auto Layout vertical Hug, max container `1120px`, mode `Dark`)

## 2. Color Tokens (`ArthaLandingTheme`)
| Token | Light (Warm Retro) | Dark (Pine Night) | Catatan Kontras |
| :--- | :--- | :--- | :--- |
| `bg/canvas` | `#FAFCE8` | `#141917` | Kanvas utama halaman & layar HP |
| `bg/surface` | `#FFFFFF` | `#1E2522` | Kartu fitur, panduan, mini-card |
| `bg/subtle` | `#F1F4DC` | `#252E2A` | Pill toggle, badge, step card, CTA akhir |
| `text/primary` | `#181E1B` | `#FAFCE8` | Teks utama & fill tombol primer |
| `text/secondary` | `#4C5751` | `#B7C2BC` | Subteks, link navbar, footer (>= 7:1) |
| `text/accentTeal` | `#286155` | `#6DC4AE` | Label angka/indeks aksen di permukaan |
| `accent/coral` | `#EC6280` | `#D95B76` | Kartu Coral + header Riwayat Transaksi |
| `accent/teal` | `#34796B` | `#2E6E61` | Kartu Teal + teks `#FAFCE8` (4.92 / 5.73:1) |
| `accent/mustard` | `#F0AE31` | `#DDA02B` | Kartu Mustard + header Dompet & Utang |
| `border/subtle` | `#E2E6CC` | `#2F3A35` | Border kartu, navbar, footer (1px) |
| `stage/tintTeal` | `#EAF3EE` | `#1C2924` | Latar kontainer panggung interaktif |
| `warning/bg` / `border` | `#FDF3DA` / `#F0AE31` | `#2E2718` / `#DDA02B` | Kotak peringatan cadangan data APK |

## 3. Tipografi, Scrollbar & Geometri
- Font utama: `Plus Jakarta Sans` (`font-variant-numeric: tabular-nums` / `tnum` wajib untuk nominal Rupiah, indeks tab, & persentase).
- Skala: `Display/Hero` `48/56 Bold` (mobile `32/40 Bold`), `Heading/Section` `32/40 Bold` (mobile `24/32 Bold`), `Heading/Card` `20/28 SemiBold`, `Body/Regular` `16/26 Regular`, `Body/Small` `14/21 Regular`, `Label/Pill` `13/18 SemiBold`, `Number/Tabular` `20/26 Bold`.
- Radius & Target Sentuh: tombol & pil `999px`, kartu `24px`-`32px`, bezel `PhoneStage` `36px` (`28px` radius layar dalam, `border` tipis Neo-Retro tanpa glow). Semua CTA utama `min-height: 48px`.
- Scrollbar (`src/index.css`):
  - Area scroll internal `PhoneStage` dan strip tab horizontal mobile menggunakan `.scrollbar-hidden` agar bersih tanpa bilah geser.
  - Scrollbar halaman utama (`html`, `body`) dibuat tipis (`6px`), track `transparent`, dan thumb warna `color-mix(in srgb, var(--border-subtle) 55%, transparent)` agar menyatu dengan Warm Retro maupun Pine Night.

## 4. Struktur Halaman & Arsitektur Vite + React (`v1.4.1+10`)
- **Stack:** Vite + React + TypeScript + Tailwind CSS, dibangun statis ke `dist/` dan di-deploy lewat GitHub Actions ke GitHub Pages (`base: '/'` bila `CNAME` ada, atau `'/artha-releases/'` bila tidak ada).
- **Gerak Finite (tanpa WebGL/shader/loop):** Menggunakan satu pustaka gerak ringan (`motion`) yang dibungkus menjadi 3 primitive:
  - `RevealBlock`: `IntersectionObserver` (`threshold: 0.01`, `rootMargin: '0px 0px 120px 0px'`) dengan cek viewport langsung saat mount dan fallback timer agar seksi tidak pernah terjebak di `opacity: 0` (durasi finite `350-450ms`, nonaktif saat `prefers-reduced-motion: reduce`).
  - `RupiahCountUp`: count-up finite sekali jalan (`tabular-nums`) pada saldo utama Dashboard di dalam `PhoneStage`.
  - `SmoothTabPanel`: transisi fade + slide tipis (`300ms`) saat berpindah layar.
- **Navbar:** `76px` desktop (`1120px` inner: logo `splash_mark`, 3 link `Tampilan | Keunggulan | Privasi`, saklar tema `Warm Retro` / `Pine Night`, tombol `Unduh APK`); `64px` mobile (logo, tombol ikon tema, `Unduh` `48px`).
- **Bagian 1 (Hero Ringkas Rata Tengah):** Badge `Artha v1.4.1 • Gratis & Offline`, headline utama, subteks singkat, CTA primer `Unduh APK v1.4.1`, CTA sekunder `Lihat Tampilan`, dan catatan `Khusus Android • Gratis • Tanpa akun`.
- **Bagian 2 (Panggung Interaktif React `PhoneStage`, `id="tampilan"`):** Kontainer berlatar `stage/tintTeal` tepat di bawah Hero dengan grid 2 kolom desktop sejajar vertikal (`items-center`):
  - Kolom kiri: panel **Jelajahi layar Artha** berisi strip 7 pil tab (`scrollbar-hidden` di mobile, wrap rapi di desktop), judul + ringkasan tab aktif, dan widget simulator mini saat tab `Notifikasi` aktif (tersinkron penuh dengan layar HP).
  - Kolom kanan: 1 bingkai `PhoneStage` interaktif React (tanpa `<img>` screenshot statis) dengan bottom nav 4 tab (`Dashboard`, `Transaksi`, `Budget`, `Dompet`) dan FAB `+` yang saling sinkron dengan 7 pil tab kiri.
- **Bagian 3 (3 Kartu Fitur `v1.4.1`):** Grid 3 kolom (`gap: 20px`) / 1 kolom mobile (`gap: 16px`), color-blocked dengan kontras sesuai token:
  1. **Coral:** Deteksi Notifikasi Hybrid (preset bank + pilih aplikasi sendiri + saring promo & blokir OTP mutlak).
  2. **Teal:** Insight `Hemat`/`Mepet`/`Boros` + BYOK AI (pakai API key sendiri secara opsional).
  3. **Mustard:** Cashflow Lengkap Offline (dompet likuid/tabungan, budget 80%, utang/piutang, cadangan lokal, ekspor PDF/XLSX/CSV).
- **Bagian 4 (Privasi, Cara Pasang & Footer):** 3 kartu pilar privasi, panduan pasang APK 3 langkah, kotak peringatan ekspor cadangan data (`warning/bg`), blok CTA akhir, dan footer ringkas berisi info singkat Artha serta tautan ke GitHub Releases (`Catatan Rilis`).

## 5. Acuan Visual 7 Layar Interaktif React (`screenshots/01`-`07`)
Folder `screenshots/*.jpg` di root dipertahankan khusus untuk `README.md`. Landing page tidak memuat atau membundel `public/screenshots/`; seluruh 7 layar dirender sebagai komponen React interaktif dengan **data dummy yang aman** (tanpa menyalin saldo atau transaksi pribadi):
1. `Dashboard` (acuan `01-dashboard-{light,dark}.jpg`): header `Halo, Artha`, `Saldo Siap Pakai` (`RupiahCountUp`), tautan `Total Aset`, 2 kartu `Pemasukan`/`Pengeluaran`, banner dashed `Sisa Budget`, banner Insight (`Hemat`/`Mepet`/`Boros`), grafik SVG `Tren Pengeluaran` 6 bulan, dan daftar `Transaksi Terakhir`.
2. `Transaksi` (acuan `02-transactions-{light,dark}.jpg`): header lengkung Coral, kotak pencarian & filter chips aktif (`Semua`, `Keluar`, `Masuk`), serta kelompok harian dengan arus bersih.
3. `Budget` (acuan `03-budget-{light,dark}.jpg`): latar penuh Teal (`--budget-canvas`), switch `Bulan Ini`/`Ringkasan`, 3 kartu progress bar berstrip, dan kartu ringkasan Coral `Total Terpakai`.
4. `Notifikasi` (acuan `07-notifications-{light,dark}.jpg`): top bar kembali, status izin akses, saklar interaktif `Saring notifikasi promo`, 3 tombol simulasi (`Transaksi Bank Ganesha`, `Promo Cashback`, `Kode OTP`) yang terhubung ke `evaluateDemoNotification` dan sinkron dengan panel kiri, serta daftar `Aplikasi Sumber`.
5. `Dompet` (acuan `04-wallets-light.jpg` + token Pine Night): header lengkung Mustard, segmented switch `Dompet`/`Utang`, dan daftar dompet likuid + Simpanan.
6. `Catat` (acuan `05-input-{light,dark}.jpg`): intipan Dashboard redup di atas + bottom sheet dengan switch `Pengeluaran`/`Pemasukan`/`Transfer`, input nominal, pilihan dompet & kategori, serta CTA simpan simulasi.
7. `Utang` (acuan `06-debts-{light,dark}.jpg`): header lengkung Mustard, 2 kartu ringkasan `Total Utang`/`Total Piutang`, filter `Aktif`/`Lunas`/`Arsip`, dan daftar/empty state.

- **Saklar Tema (`Warm Retro` / `Pine Night`):** Menukar atribut `data-theme` (`light` <-> `dark`), mengganti logo `splash_mark.png` <-> `splash_mark_dark.png`, mengubah seluruh warna internal `PhoneStage` melalui token CSS, dan menyimpan preferensi di `localStorage` dalam blok `try/catch` yang aman.

## 6. Guardrails Implementasi
- Tanpa gradien ungu-biru, tanpa WebGL/shader/aurora/partikel/neon glow, tanpa efek blur/glassmorphism, tanpa layout dark bento, dan tanpa animasi infinite loop.
- Dilarang memakai em dash, emoji berlebihan, sapaan "Anda", atau klise marketing AI.
- Dilarang menyebut istilah teknis (`Flutter`, `Dart`, `Drift`, `SQLite`, `Riverpod`, `JSON`, `DB v5`, `SHA-256`), monetisasi, `Pro`, `QRIS`, `bayar`, atau `donasi` pada teks UI. Gunakan bahasa pengguna biasa (mis. "cadangan data lokal", "izin daftar aplikasi terpasang", "Transaksi Bank Ganesha").
