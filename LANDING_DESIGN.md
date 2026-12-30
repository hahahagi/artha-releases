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
| `stage/tintTeal` | `#EAF3EE` | `#1C2924` | Latar kartu panggung tab aktif |
| `warning/bg` / `border` | `#FDF3DA` / `#F0AE31` | `#2E2718` / `#DDA02B` | Kotak peringatan cadangan data APK |

## 3. Tipografi & Geometri
- Font utama: `Plus Jakarta Sans` (`font-variant-numeric: tabular-nums` / `tnum` wajib untuk nominal Rupiah & persentase).
- Skala: `Display/Hero` `48/56 Bold` (mobile `32/40 Bold`), `Heading/Section` `32/40 Bold` (mobile `24/32 Bold`), `Heading/Card` `20/28 SemiBold`, `Body/Regular` `16/26 Regular`, `Body/Small` `14/21 Regular`, `Label/Pill` `13/18 SemiBold`, `Number/Tabular` `20/26 Bold`.
- Radius & Target Sentuh: tombol & pil `999px`, kartu `24px`-`32px`, frame HP `9:20` (`32px` radius). Semua CTA wajib `min-height: 48px`.

## 4. Struktur Halaman & Arsitektur Vite + React (`v1.4.1+10`)
- **Stack:** Vite + React + TypeScript + Tailwind CSS, dibangun statis ke `dist/` dan di-deploy lewat GitHub Actions ke GitHub Pages (`base: '/'` bila `CNAME` ada, atau `'/artha-releases/'` bila tidak ada).
- **Gerak Finite React Bits (tanpa WebGL/shader/loop):** Menggunakan satu pustaka gerak ringan (`motion`) yang dibungkus menjadi 3 primitive (`RevealBlock`, `RupiahCountUp` bertipe `tabular-nums`, dan `SmoothTabPanel`). Semua transisi bersifat finite (`once: true`, durasi `300`-`550ms`) dan otomatis dimatikan saat `prefers-reduced-motion: reduce`.
- **Navbar:** `76px` desktop (`1120px` inner: logo `splash_mark`, 3 link `Tampilan | Keunggulan | Privasi`, saklar tema `Warm Retro` / `Pine Night`, tombol `Unduh APK`); `64px` mobile (logo, tombol ikon tema, `Unduh` `48px`).
- **Bagian 1 (Hero):** 2 kolom desktop (`gap: 48px`) / 1 kolom mobile; badge `Artha v1.4.1 • Gratis & 100% Offline`, headline natural dengan sapaan "kamu", CTA unduh langsung APK + tombol lihat tampilan, serta `PhoneStage` interaktif Opsi A (mockup UI React hidup).
- **Bagian 2 (Panggung Interaktif 5 Tab - Opsi A):** Terhubung langsung ke state `PhoneStage` berbasis React dengan 5 tab (`Dashboard`, `Transaksi`, `Budget & Insight`, `Notifikasi Hybrid`, `Dompet & Utang`). Mobile menempatkan 5 pil tab dalam strip horizontal `overflow-x: auto`.
- **Bagian 3 (3 Kartu Fitur `v1.4.1+10`):** Grid 3 kolom (`gap: 20px`) / 1 kolom mobile (`gap: 16px`), color-blocked dengan kontras sesuai token:
  1. **Coral:** Deteksi Notifikasi Hybrid (preset bank + pilih aplikasi sendiri + saring promo & blokir OTP mutlak).
  2. **Teal:** Insight `Hemat`/`Mepet`/`Boros` + BYOK AI (pakai API key sendiri secara opsional).
  3. **Mustard:** Cashflow Lengkap Offline (dompet likuid/tabungan, budget 80%, utang/piutang, cadangan lokal, ekspor PDF/XLSX/CSV).
- **Bagian 4 (Privasi, Cara Pasang & Footer):** 3 kartu pilar privasi, panduan pasang APK 3 langkah, kotak peringatan ekspor cadangan data (`warning/bg`), penjelasan jujur izin notifikasi & daftar aplikasi terpasang serta BYOK AI, blok CTA akhir, dan footer tipis berisi tautan GitHub Releases, catatan rilis, kotak SHA-256 + tombol `Salin SHA-256` dengan fallback aman.

## 5. Perilaku Interaksi Phone Stage (Opsi A - React)
- **5 Tab Panggung Interaktif** (state tersinkron antara Hero & seksi Panggung):
  1. `Dashboard` -> ringkasan Saldo Siap Pakai, Total Aset, arus bulan berjalan, dan pintasan catat cepat (tint `stage/tintTeal`).
  2. `Transaksi` -> riwayat transaksi terurut per hari dengan kategori, dompet, dan filter ringkas (tint coral lembut).
  3. `Budget & Insight` -> status bulanan `Hemat` / `Mepet` / `Boros`, peringatan budget 80%, burn rate, dan ringkasan BYOK AI opsional (tint mustard lembut).
  4. `Notifikasi Hybrid` -> simulator evaluator lokal dengan switch `Saring notifikasi promo` serta 3 tombol uji (`Transaksi Bank Ganesha` Rp 42.000, `Promo Cashback`, `Kode OTP`) yang membuktikan OTP selalu ditolak mutlak, promo mengikuti toggle, dan transaksi bank selalu masuk antrean tinjau (tint teal lembut).
  5. `Dompet & Utang` -> daftar dompet likuid vs tabungan (Simpanan), progres utang/piutang, serta catatan cadangan lokal & ekspor PDF/XLSX/CSV (tint mustard lembut).
- **Saklar Tema (`Warm Retro` / `Pine Night`):** Menukar atribut `data-theme` (`light` <-> `dark`), mengganti logo `splash_mark.png` <-> `splash_mark_dark.png`, dan menyimpan preferensi di `localStorage` dalam blok `try/catch` yang aman.

## 6. Guardrails Implementasi
- Tanpa gradien ungu-biru, tanpa WebGL/shader/aurora/partikel/neon glow, tanpa efek blur/glassmorphism, tanpa layout dark bento, dan tanpa animasi infinite loop.
- Dilarang memakai em dash, emoji berlebihan, sapaan "Anda", atau klise marketing AI.
- Dilarang menyebut istilah teknis (`Flutter`, `Dart`, `Drift`, `SQLite`, `Riverpod`, `JSON`), monetisasi, `Pro`, `QRIS`, `bayar`, atau `donasi` pada teks UI. Gunakan bahasa pengguna biasa (mis. "cadangan data lokal", "izin daftar aplikasi terpasang", "Transaksi Bank Ganesha").
