export type StageTabId =
  | 'dashboard'
  | 'transactions'
  | 'budget'
  | 'notifications'
  | 'wallets'
  | 'input'
  | 'debts';

export interface StageTabMeta {
  readonly id: StageTabId;
  readonly label: string;
  readonly indexLabel: string;
  readonly badge?: string;
  readonly title: string;
  readonly description: string;
  readonly highlights: ReadonlyArray<string>;
}

export const STAGE_TABS: ReadonlyArray<StageTabMeta> = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    indexLabel: '01 / 07',
    title: 'Saldo & Arus Hari Ini',
    description:
      'Saldo Siap Pakai dipisah dari Simpanan, lengkap dengan Total Aset dan tren belanja 6 bulan.',
    highlights: [
      'Nominal Rupiah sejajar agar cepat dibaca.',
      'Ringkasan sisa budget bulan ini dalam satu layar.',
      'Akses cepat ke catatan terakhir dan notifikasi.',
    ],
  },
  {
    id: 'transactions',
    label: 'Transaksi',
    indexLabel: '02 / 07',
    title: 'Riwayat Terurut per Hari',
    description:
      'Catatan dikelompokkan per tanggal dengan filter dompet, pencarian cepat, dan pemisahan biaya admin.',
    highlights: [
      'Header harian langsung menampilkan arus bersih.',
      'Saring Masuk, Keluar, atau pilih satu dompet.',
      'Badge Piutang dan biaya admin transfer terpisah.',
    ],
  },
  {
    id: 'budget',
    label: 'Budget',
    indexLabel: '03 / 07',
    badge: 'Utama v1.4.1',
    title: 'Batas Anggaran & Insight Bulanan',
    description:
      'Pantau batas anggaran 80% serta status Hemat, Mepet, atau Boros secara offline. BYOK AI opsional memakai API key sendiri.',
    highlights: [
      'Angka terpakai tiap kategori tampil jelas.',
      'Status bulanan membantu mengerem belanja lebih dini.',
      'BYOK AI nonaktif secara bawaan sampai diaktifkan.',
    ],
  },
  {
    id: 'notifications',
    label: 'Notifikasi',
    indexLabel: '04 / 07',
    badge: 'Baru v1.4.1',
    title: 'Deteksi Notifikasi Hybrid',
    description:
      'Gabungan preset bank dan pilihan aplikasi sendiri. Uji langsung cara Artha menyaring promo dan menolak OTP di layar HP atau lewat panel ini.',
    highlights: [
      'Kode OTP selalu ditolak mutlak di perangkat.',
      'Saklar saring promo bisa diubah kapan saja.',
      'Transaksi bank masuk antrean tinjau sebelum tercatat.',
    ],
  },
  {
    id: 'wallets',
    label: 'Dompet',
    indexLabel: '05 / 07',
    title: 'Dompet Likuid & Simpanan',
    description:
      'Kelola uang tunai, rekening, dan e-wallet di satu daftar tanpa mencampur dana operasional dengan tabungan.',
    highlights: [
      'Pisahkan saldo harian dan kantong Simpanan.',
      'Total aset diperbarui otomatis saat mencatat.',
      'Tersedia ekspor laporan PDF, XLSX, dan CSV.',
    ],
  },
  {
    id: 'input',
    label: 'Catat',
    indexLabel: '06 / 07',
    title: 'Form Catat Cepat & Bersih',
    description:
      'Catat pemasukan, pengeluaran, atau pindah saldo antar dompet dalam beberapa ketukan dengan tombol besar yang nyaman.',
    highlights: [
      'Nominal, kategori, dompet, dan tanggal tertata rapi.',
      'Dukung pindah saldo beserta biaya admin terpisah.',
      'Langsung tersimpan di perangkat tanpa internet.',
    ],
  },
  {
    id: 'debts',
    label: 'Utang',
    indexLabel: '07 / 07',
    title: 'Catatan Utang & Piutang',
    description:
      'Pantau siapa yang belum melunasi atau cicilan yang jatuh tempo agar tidak ada tagihan kecil yang terlewat.',
    highlights: [
      'Pisahkan utang pribadi dan piutang teman.',
      'Tanda lunas dan sisa tagihan terlihat sekilas.',
      'Tetap aman dalam cadangan data lokal.',
    ],
  },
];
