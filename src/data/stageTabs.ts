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
    shortLabel: 'Dashboard',
    indexLabel: 'Tab 01 / 05',
    tint: 'teal',
    title: 'Saldo & Arus Hari Ini',
    description:
      'Saldo Siap Pakai dipisah dari Simpanan, lengkap dengan Total Aset dan tren belanja 6 bulan.',
    highlights: [
      'Nominal Rupiah rapi dan sejajar agar cepat dibaca.',
      'Ringkasan sisa budget bulan ini dalam satu baris.',
      'Akses cepat ke transaksi terakhir dan notifikasi.',
    ],
  },
  {
    id: 'transaksi',
    label: 'Transaksi',
    shortLabel: 'Transaksi',
    indexLabel: 'Tab 02 / 05',
    tint: 'coral',
    title: 'Riwayat Terurut per Hari',
    description:
      'Catatan dikelompokkan per tanggal dengan filter dompet, pencarian cepat, dan admin transfer terpisah.',
    highlights: [
      'Header harian menampilkan arus bersih langsung.',
      'Saring Masuk, Keluar, atau pilih satu dompet.',
      'Badge Piutang dan pemisahan biaya admin.',
    ],
  },
  {
    id: 'budget-insight',
    label: 'Budget & Insight',
    shortLabel: 'Budget',
    indexLabel: 'Tab 03 / 05',
    tint: 'mustard',
    badge: 'Utama v1.4.1',
    title: 'Status Hemat, Mepet, Boros',
    description:
      'Pantau batas anggaran 80% dan laju belanja bulanan offline. BYOK AI tersedia opsional dengan API key sendiri.',
    highlights: [
      'Progres tiap kategori dengan persentase bulat.',
      'Kartu total terpakai dan sisa anggaran bulan ini.',
      'Beralih ke tab Ringkasan untuk insight & BYOK AI.',
    ],
  },
  {
    id: 'notifikasi-hybrid',
    label: 'Notifikasi Hybrid',
    shortLabel: 'Hybrid',
    indexLabel: 'Tab 04 / 05',
    tint: 'teal',
    badge: 'Baru v1.4.1',
    title: 'Filter Notifikasi Lokal',
    description:
      'Gabungan preset bank dan pilihan aplikasi sendiri. Uji aturan saring promo dan blokir OTP di bawah.',
    highlights: [
      'Kode OTP selalu ditolak mutlak di perangkat.',
      'Saklar saring promo bisa diubah kapan saja.',
      'Bank Ganesha Rp 42.000 masuk antrean tinjau.',
    ],
  },
  {
    id: 'dompet-utang',
    label: 'Dompet & Utang',
    shortLabel: 'Dompet',
    indexLabel: 'Tab 05 / 05',
    tint: 'mustard',
    title: 'Dompet, Simpanan & Cicilan',
    description:
      'Kelola tunai, rekening, e-wallet, serta utang dan piutang aktif di satu tempat lengkap dengan cadangan lokal.',
    highlights: [
      'Tukar tab Dompet dan Utang langsung di layar.',
      'Pisahkan uang operasional dan tabungan Simpanan.',
      'Ekspor laporan PDF, XLSX, dan CSV kapan saja.',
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
