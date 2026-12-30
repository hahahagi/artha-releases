# Artha Landing Page - Design Specification

Referensi visual dasar: `docs/design/artha-landing-ui.figcraft` (halaman `01 Tokens & Components` dan `02 Landing Page`), diadaptasi ke arsitektur web interaktif Vite + React + TypeScript + Tailwind CSS untuk rilis `v1.4.1+10`.

## 1. Frame Referensi (Kanvas `02 Landing Page`)
- `Landing_Desktop_Light_1440` (`1440 x hug`, Auto Layout vertical Hug, max container `1120px`, mode `Light`)
- `Landing_Mobile_Light_390` (`390 x hug`, Auto Layout vertical Hug, padding horizontal `20px`, konten `350px`, mode `Light`)
- `Landing_Desktop_Dark_1440` (`1440 x hug`, Auto Layout vertical Hug, max container `1120px`, mode `Dark`)

## 2. Color Tokens (`ArthaLandingTheme`)
| Token | Light (Warm Retro) | Dark (Pine Night) | Catatan Kontras |
| :--- | :--- | :--- | :--- |
| `bg/canvas` | `#FAFCE8` | `#141917` | Kanvas utama halaman |
| `bg/surface` | `#FFFFFF` | `#1E2522` | Kartu fitur, panduan, mini-card |
| `bg/subtle` | `#F1F4DC` | `#252E2A` | Pill toggle, badge, step card, CTA akhir |
| `text/primary` | `#181E1B` | `#FAFCE8` | Teks utama & fill tombol primer |
| `text/secondary` | `#4C5751` | `#B7C2BC` | Subteks, link navbar, footer (>= 7:1) |
| `text/accentTeal` | `#286155` | `#6DC4AE` | Label angka/indeks aksen di permukaan |
| `accent/coral` | `#EC6280` | `#D95B76` | Kartu Coral + teks `#181E1B` (5.34 / 4.60:1) |
| `accent/teal` | `#34796B` | `#2E6E61` | Kartu Teal + teks `#FAFCE8` (4.92 / 5.73:1) |
| `accent/mustard` | `#F0AE31` | `#DDA02B` | Kartu Mustard + teks `#181E1B` (8.71 / 7.37:1) |
| `border/subtle` | `#E2E6CC` | `#2F3A35` | Border kartu, navbar, footer (1px) |
| `stage/tintTeal` | `#EAF3EE` | `#1C2924` | Latar kontainer panggung interaktif |
| `warning/bg` / `border` | `#FDF3DA` / `#F0AE31` | `#2E2718` / `#DDA02B` | Kotak peringatan cadangan data APK |

## 3. Tipografi & Geometri
- Font utama: `Plus Jakarta Sans` (`font-variant-numeric: tabular-nums` / `tnum` wajib untuk nominal Rupiah, indeks tab, & persentase).
- Skala: `Display/Hero` `48/56 Bold` (mobile `32/40 Bold`), `Heading/Section` `32/40 Bold` (mobile `24/32 Bold`), `Heading/Card` `20/28 SemiBold`, `Body/Regular` `16/26 Regular`, `Body/Small` `14/21 Regular`, `Label/Pill` `13/18 SemiBold`, `Number/Tabular` `20/26 Bold`.
- Radius & Target Sentuh: tombol & pil `999px`, kartu `24px`-`32px`, frame HP sesuai proporsi screenshot asli `1080x2460` (`36px` outer bezel, `28px` screen radius, border tipis Neo-Retro tanpa glow). Semua CTA wajib `min-height: 48px`.

## 4. Struktur Halaman & Arsitektur Vite + React (`v1.4.1+10`)
- **Stack:** Vite + React + TypeScript + Tailwind CSS, dibangun statis ke `dist/` dan di-deploy lewat GitHub Actions ke GitHub Pages (`base: '/'` bila `CNAME` ada, atau `'/artha-releases/'` bila tidak ada).
- **Gerak Finite React Bits (tanpa WebGL/shader/loop):** Menggunakan satu pustaka gerak ringan (`motion`) yang dibungkus menjadi 3 primitive (`RevealBlock`, `RupiahCountUp` bertipe `tabular-nums`, dan `SmoothTabPanel`). Semua transisi bersifat finite (`once: true`, durasi `300`-`550ms`) dan otomatis dimatikan saat `prefers-reduced-motion: reduce`.
- **Navbar:** `76px` desktop (`1120px` inner: logo `splash_mark`, 3 link `Tampilan | Keunggulan | Privasi`, saklar tema `Warm Retro` / `Pine Night`, tombol `Unduh APK`); `64px` mobile (logo, tombol ikon tema, `Unduh` `48px`).
- **Bagian 1 (Hero Ringkas Rata Tengah):** Badge `Artha v1.4.1 • Gratis & Offline`, headline utama, subteks singkat, CTA primer `Unduh APK v1.4.1`, CTA sekunder `Lihat Tampilan`, dan catatan `Khusus Android • Gratis • Tanpa akun`.
- **Bagian 2 (Panggung Interaktif 7 Screenshot Asli, `id="tampilan"`):** Kontainer berlatar `stage/tintTeal` tepat di bawah Hero dengan grid 2 kolom desktop sejajar vertikal (`items-center`, tanpa ruang kosong timpang):
  - Kolom kiri: panel **Jelajahi layar Artha** berisi strip 7 pil tab (`overflow-x-auto` di mobile, wrap rapi di desktop), judul + ringkasan tab aktif, dan khusus saat tab `Notifikasi` aktif, widget simulator mini interaktif (switch `Saring notifikasi promo` + 3 tombol `Transaksi Bank Ganesha`, `Promo Cashback`, `Kode OTP` berbasis `evaluateDemoNotification`).
  - Kolom kanan: 1 bingkai `PhoneStage` berisi screenshot asli `${BASE_URL}screenshots/${slug}-${theme}.jpg` dalam rasio `1080/2460` dengan transisi finite `SmoothTabPanel` (tanpa duplikasi bingkai HP di halaman).
- **Bagian 3 (3 Kartu Fitur `v1.4.1`):** Grid 3 kolom (`gap: 20px`) / 1 kolom mobile (`gap: 16px`), color-blocked dengan kontras sesuai token:
  1. **Coral:** Deteksi Notifikasi Hybrid (preset bank + pilih aplikasi sendiri + saring promo & blokir OTP mutlak).
  2. **Teal:** Insight `Hemat`/`Mepet`/`Boros` + BYOK AI (pakai API key sendiri secara opsional).
  3. **Mustard:** Cashflow Lengkap Offline (dompet likuid/tabungan, budget 80%, utang/piutang, cadangan lokal, ekspor PDF/XLSX/CSV).
- **Bagian 4 (Privasi, Cara Pasang & Footer):** 3 kartu pilar privasi, panduan pasang APK 3 langkah, kotak peringatan ekspor cadangan data (`warning/bg`), penjelasan jujur izin notifikasi & daftar aplikasi terpasang serta BYOK AI, blok CTA akhir, dan footer ringkas berisi info singkat Artha serta tautan ke GitHub Releases (`Catatan Rilis`).

## 5. Aset Screenshot Asli (`screenshots/` & `public/screenshots/`)
Folder `screenshots/` di root dipertahankan untuk `README.md`, sedangkan salinan identik disimpan di `public/screenshots/` agar ter-bundle oleh Vite melalui `${import.meta.env.BASE_URL}screenshots/${slug}-${theme}.jpg`. Total 14 berkas (7 layar x 2 tema `light` & `dark`, `1080x2460`):
1. `Dashboard` -> `01-dashboard-{light,dark}.jpg` (dimuat `eager` di tema aktif).
2. `Transaksi` -> `02-transactions-{light,dark}.jpg`
3. `Budget` -> `03-budget-{light,dark}.jpg`
4. `Notifikasi` -> `07-notifications-{light,dark}.jpg` (dilengkapi simulator mini di panel tab kiri).
5. `Dompet` -> `04-wallets-{light,dark}.jpg`
6. `Catat` -> `05-input-{light,dark}.jpg`
7. `Utang` -> `06-debts-{light,dark}.jpg`

- **Preload & Swap:** Saat tab atau tema berubah, `PhoneStage` melakukan preload URL tema lawan untuk tab aktif serta 6 layar lain di tema aktif agar pergantian layar halus tanpa berkedip.
- **Saklar Tema (`Warm Retro` / `Pine Night`):** Menukar atribut `data-theme` (`light` <-> `dark`), mengganti logo `splash_mark.png` <-> `splash_mark_dark.png`, menukar seluruh screenshot ke pasangan tema aktif, dan menyimpan preferensi di `localStorage` dalam blok `try/catch` yang aman.

## 6. Guardrails Implementasi
- Tanpa gradien ungu-biru, tanpa WebGL/shader/aurora/partikel/neon glow, tanpa efek blur/glassmorphism, tanpa layout dark bento, dan tanpa animasi infinite loop.
- Dilarang memakai em dash, emoji berlebihan, sapaan "Anda", atau klise marketing AI.
- Dilarang menyebut istilah teknis (`Flutter`, `Dart`, `Drift`, `SQLite`, `Riverpod`, `JSON`, `DB v5`, `SHA-256`), monetisasi, `Pro`, `QRIS`, `bayar`, atau `donasi` pada teks UI. Gunakan bahasa pengguna biasa (mis. "cadangan data lokal", "izin daftar aplikasi terpasang", "Transaksi Bank Ganesha").
