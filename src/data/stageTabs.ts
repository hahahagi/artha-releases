export type StageTabId =
  | 'dashboard'
  | 'transaksi'
  | 'budget-insight'
  | 'notifikasi-hybrid'
  | 'dompet-utang';

export type StageTint = 'teal' | 'coral' | 'mustard';

export interface StageTabMeta {
  readonly id: StageTabId;
  readonly label: string;
  readonly shortLabel: string;
  readonly indexLabel: string;
  readonly tint: StageTint;
  readonly badge?: string;
  readonly title: string;
  readonly description: string;
  readonly highlights: ReadonlyArray<string>;
}

export const STAGE_TABS: ReadonlyArray<StageTabMeta> = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    shortLabel: 'Beranda',
    indexLabel: 'Tab 01 / 05',
    tint: 'teal',
    title: 'Ringkasan Uang Hari Ini',
    description:
      'Pantau Saldo Siap Pakai yang terpisah dari dompet tabungan, lengkap dengan Total Aset, arus bulan berjalan, dan daftar aktivitas terbaru.',
    highlights: [
      'Saldo Siap Pakai dipisah rapi dari Simpanan.',
      'Nominal Rupiah memakai angka sejajar tabular-nums.',
      'Akses cepat ke catatan masuk, keluar, dan pindah saldo.',
    ],
  },
  {
    id: 'transaksi',
    label: 'Transaksi',
    shortLabel: 'Transaksi',
    indexLabel: 'Tab 02 / 05',
    tint: 'coral',
    title: 'Riwayat Harian Mudah Dicari',
    description:
      'Semua catatan dikelompokkan per hari dengan filter bulan serta pencarian cepat. Biaya admin transfer antar dompet tetap dipisahkan agar anggaran jujur.',
    highlights: [
      'Pengelompokan tanggal otomatis dan rapi.',
      'Filter kategori dan dompet sumber sekali ketuk.',
      'Tetap bisa mencatat meski saldo sedang minus.',
    ],
  },
  {
    id: 'budget-insight',
    label: 'Budget & Insight',
    shortLabel: 'Insight',
    indexLabel: 'Tab 03 / 05',
    tint: 'mustard',
    badge: 'Fitur Utama v1.4.1',
    title: 'Status Hemat, Mepet, atau Boros',
    description:
      'Lihat kondisi bulanan langsung dari HP tanpa server luar. Sistem menandai batas anggaran 80%, laju belanja harian, dan menyediakan BYOK AI opsional.',
    highlights: [
      'Label otomatis Hemat, Mepet, dan Boros setiap bulan.',
      'Pengingat halus saat kategori mencapai 80% pagu.',
      'Asisten BYOK AI mati secara default dan pakai API key sendiri.',
    ],
  },
  {
    id: 'notifikasi-hybrid',
    label: 'Notifikasi Hybrid',
    shortLabel: 'Hybrid',
    indexLabel: 'Tab 04 / 05',
    tint: 'teal',
    badge: 'Baru di v1.4.1',
    title: 'Simulator Filter Notifikasi Lokal',
    description:
      'Gabungan preset bank bawaan dan pilihan aplikasi sendiri dengan penyaringan ketat di perangkat. Coba tiga tombol simulasi langsung di layar HP.',
    highlights: [
      'Kode OTP selalu ditolak mutlak tanpa terkecuali.',
      'Saklar saring notifikasi promo bisa diatur kapan saja.',
      'Transaksi Bank Ganesha Rp 42.000 masuk antrean tinjau.',
    ],
  },
  {
    id: 'dompet-utang',
    label: 'Dompet & Utang',
    shortLabel: 'Dompet',
    indexLabel: 'Tab 05 / 05',
    tint: 'mustard',
    title: 'Dompet Likuid, Simpanan & Utang',
    description:
      'Kelola uang tunai, rekening bank, e-wallet, serta cicilan dan piutang teman di satu tempat. Lengkapi dengan cadangan data lokal dan ekspor laporan.',
    highlights: [
      'Pisahkan dompet operasional dan dompet Simpanan.',
      'Pantau sisa cicilan dan piutang sampai lunas.',
      'Ekspor laporan lengkap ke PDF, XLSX, dan CSV.',
    ],
  },
];

export function getStageTintVar(tint: StageTint): string {
  switch (tint) {
    case 'coral':
      return 'var(--stage-tint-coral)';
    case 'mustard':
      return 'var(--stage-tint-mustard)';
    default:
      return 'var(--stage-tint-teal)';
  }
}
