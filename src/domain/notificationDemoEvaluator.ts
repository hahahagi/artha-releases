export type DemoNotificationId = 'bank_ganesha' | 'promo_cashback' | 'otp_code';

export type DemoEvaluationStatus = 'queued' | 'filtered_promo' | 'blocked_otp';

export interface DemoNotificationSample {
  readonly id: DemoNotificationId;
  readonly label: string;
  readonly shortLabel: string;
  readonly appName: string;
  readonly title: string;
  readonly body: string;
  readonly amount?: number;
}

export interface DemoEvaluationResult {
  readonly sample: DemoNotificationSample;
  readonly status: DemoEvaluationStatus;
  readonly badge: string;
  readonly explanation: string;
  readonly entersQueue: boolean;
}

export const DEMO_NOTIFICATIONS: ReadonlyArray<DemoNotificationSample> = [
  {
    id: 'bank_ganesha',
    label: 'Transaksi Bank Ganesha',
    shortLabel: 'Bank Ganesha Rp 42.000',
    appName: 'Bank Ganesha Mobile',
    title: 'Transaksi Bank Ganesha',
    body: 'Debit berhasil Rp 42.000 di Warung Kopi Nusantara.',
    amount: 42000,
  },
  {
    id: 'promo_cashback',
    label: 'Promo Cashback',
    shortLabel: 'Promo Cashback',
    appName: 'Dompet Digital',
    title: 'Promo Cashback Spesial',
    body: 'Dapatkan cashback 30% sampai Rp 25.000 untuk jajan akhir pekan.',
  },
  {
    id: 'otp_code',
    label: 'Kode OTP',
    shortLabel: 'Kode OTP',
    appName: 'SMS Bank',
    title: 'Kode OTP Masuk',
    body: 'Kode verifikasi 842910 berlaku 2 menit. Jangan bagikan kepada siapa pun.',
  },
];

const OTP_PATTERN = /\b(otp|kode verifikasi|pin sekali pakai|kode rahasia|one[- ]time password)\b/i;
const PROMO_PATTERN = /\b(promo|cashback|diskon|voucher|kupon|hemat hingga)\b/i;

export function evaluateDemoNotification(
  sample: DemoNotificationSample,
  options: { filterPromo: boolean }
): DemoEvaluationResult {
  const combinedText = `${sample.title} ${sample.body}`;

  if (sample.id === 'otp_code' || OTP_PATTERN.test(combinedText)) {
    return {
      sample,
      status: 'blocked_otp',
      badge: 'Ditolak mutlak',
      explanation:
        'Notifikasi OTP selalu diblokir di perangkat dan tidak pernah disimpan ke antrean transaksi.',
      entersQueue: false,
    };
  }

  if (sample.id === 'promo_cashback' || PROMO_PATTERN.test(combinedText)) {
    if (options.filterPromo) {
      return {
        sample,
        status: 'filtered_promo',
        badge: 'Disaring',
        explanation:
          'Saklar saring promo aktif, jadi pesan promosi otomatis dilewati agar antrean tetap bersih.',
        entersQueue: false,
      };
    }

    return {
      sample,
      status: 'queued',
      badge: 'Masuk antrean',
      explanation:
        'Saklar saring promo nonaktif, sehingga pesan ini masuk antrean untuk kamu tinjau manual.',
      entersQueue: true,
    };
  }

  return {
    sample,
    status: 'queued',
    badge: 'Masuk antrean',
    explanation:
      'Nominal Rp 42.000 terdeteksi dari preset bank dan masuk antrean tinjau sebelum tercatat resmi.',
    entersQueue: true,
  };
}
