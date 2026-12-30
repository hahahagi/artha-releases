import {
  ArrowDownLeft,
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  FileSpreadsheet,
  Home,
  ListOrdered,
  PiggyBank,
  Search,
  ShieldBan,
  Sparkles,
  Wallet,
  Wifi,
} from 'lucide-react';
import {
  DEMO_NOTIFICATIONS,
  evaluateDemoNotification,
} from '../domain/notificationDemoEvaluator';
import type { DemoNotificationId } from '../domain/notificationDemoEvaluator';
import type { StageTabId } from '../data/stageTabs';
import { RupiahCountUp } from './motion';

export interface PhoneStageProps {
  activeTab: StageTabId;
  onTabChange: (tab: StageTabId) => void;
  filterPromo: boolean;
  onFilterPromoChange: (next: boolean) => void;
  selectedNotificationId: DemoNotificationId;
  onSelectNotification: (id: DemoNotificationId) => void;
  compact?: boolean;
}

const NAV_ITEMS: ReadonlyArray<{ id: StageTabId; label: string; icon: typeof Home }> = [
  { id: 'dashboard', label: 'Beranda', icon: Home },
  { id: 'transaksi', label: 'Catatan', icon: ListOrdered },
  { id: 'budget-insight', label: 'Insight', icon: Sparkles },
  { id: 'notifikasi-hybrid', label: 'Hybrid', icon: BellRing },
  { id: 'dompet-utang', label: 'Dompet', icon: Wallet },
];

export function PhoneStage({
  activeTab,
  onTabChange,
  filterPromo,
  onFilterPromoChange,
  selectedNotificationId,
  onSelectNotification,
  compact = false,
}: PhoneStageProps) {
  const selectedSample =
    DEMO_NOTIFICATIONS.find((item) => item.id === selectedNotificationId) ?? DEMO_NOTIFICATIONS[0];
  const evaluation = evaluateDemoNotification(selectedSample, { filterPromo });

  return (
    <div
      className={[
        'mx-auto w-full rounded-[32px] border border-[var(--border-subtle)] bg-[var(--phone-bezel)] p-[10px]',
        compact ? 'max-w-[300px]' : 'max-w-[320px]',
      ].join(' ')}
      data-testid={compact ? 'hero-phone-stage' : 'stage-phone-stage'}
    >
      <div className="flex aspect-[9/20] w-full flex-col overflow-hidden rounded-[22px] bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        {/* Status bar */}
        <div className="flex items-center justify-between px-4 pt-3 pb-1.5 text-[11px] font-semibold text-[var(--text-secondary)]">
          <span className="tabular-nums-artha">09:41</span>
          <span className="h-[14px] w-[58px] rounded-full bg-[var(--phone-bezel)]" aria-hidden="true" />
          <span className="inline-flex items-center gap-1">
            <Wifi className="h-3 w-3" aria-hidden="true" />
            <span className="tabular-nums-artha">100%</span>
          </span>
        </div>

        {/* Screen body */}
        <div className="flex-1 overflow-y-auto px-3.5 py-2.5 no-scrollbar">
          {activeTab === 'dashboard' && <DashboardScreen onNavigate={onTabChange} />}
          {activeTab === 'transaksi' && <TransaksiScreen />}
          {activeTab === 'budget-insight' && <BudgetInsightScreen />}
          {activeTab === 'notifikasi-hybrid' && (
            <NotifikasiHybridScreen
              filterPromo={filterPromo}
              onFilterPromoChange={onFilterPromoChange}
              selectedNotificationId={selectedNotificationId}
              onSelectNotification={onSelectNotification}
              evaluation={evaluation}
            />
          )}
          {activeTab === 'dompet-utang' && <DompetUtangScreen />}
        </div>

        {/* Bottom app navigation inside phone */}
        <div
          className="grid grid-cols-5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1 py-1.5"
          aria-label="Navigasi layar di dalam pratinjau HP"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onTabChange(id)}
                className={[
                  'flex flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1 text-[10px] font-semibold transition-colors',
                  isActive
                    ? 'bg-[var(--bg-subtle)] text-[var(--text-accent-teal)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function DashboardScreen({ onNavigate }: { onNavigate: (tab: StageTabId) => void }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-medium text-[var(--text-secondary)]">Halo, Artha Offline</p>
          <p className="text-[14px] font-bold">Ringkasan Bulan Ini</p>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-accent-teal)]">
          Lokal
        </span>
      </div>

      <div className="rounded-2xl bg-[var(--teal-bg)] p-3.5 text-[var(--teal-ink)]">
        <p className="text-[11px] opacity-90">Saldo Siap Pakai</p>
        <p className="mt-0.5 text-[20px] font-bold leading-tight">
          <RupiahCountUp value={3450000} />
        </p>
        <div className="mt-2.5 flex items-center justify-between border-t border-white/20 pt-2 text-[11px]">
          <span className="opacity-90">Total Aset</span>
          <span className="font-semibold tabular-nums-artha">Rp 12.850.000</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
          <div className="flex items-center gap-1 text-[10px] font-semibold text-[var(--text-accent-teal)]">
            <ArrowDownLeft className="h-3 w-3" aria-hidden="true" />
            <span>Pemasukan</span>
          </div>
          <p className="mt-1 text-[12px] font-bold tabular-nums-artha">Rp 7.200.000</p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
          <div className="flex items-center gap-1 text-[10px] font-semibold text-[var(--text-secondary)]">
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            <span>Pengeluaran</span>
          </div>
          <p className="mt-1 text-[12px] font-bold tabular-nums-artha">Rp 3.750.000</p>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[11px] font-bold">Aktivitas Terbaru</p>
          <button
            type="button"
            onClick={() => onNavigate('transaksi')}
            className="text-[10px] font-semibold text-[var(--text-accent-teal)] underline-offset-2 hover:underline"
          >
            Semua
          </button>
        </div>
        <div className="space-y-2 text-[11px]">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate font-semibold">Kopi &amp; Sarapan</p>
              <p className="text-[10px] text-[var(--text-secondary)]">Dompet Tunai</p>
            </div>
            <span className="shrink-0 font-bold tabular-nums-artha">-Rp 28.000</span>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2">
            <div className="min-w-0">
              <p className="truncate font-semibold">Transfer ke Simpanan</p>
              <p className="text-[10px] text-[var(--text-secondary)]">Admin terpisah Rp 2.500</p>
            </div>
            <span className="shrink-0 font-semibold tabular-nums-artha text-[var(--text-accent-teal)]">
              Pindah
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2">
            <div className="min-w-0">
              <p className="truncate font-semibold">Gaji Bulanan</p>
              <p className="text-[10px] text-[var(--text-secondary)]">Bank Utama</p>
            </div>
            <span className="shrink-0 font-bold tabular-nums-artha text-[var(--text-accent-teal)]">
              +Rp 7.200.000
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('notifikasi-hybrid')}
        className="flex w-full items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--stage-tint-teal)] px-3 py-2.5 text-left"
      >
        <div className="min-w-0">
          <p className="text-[11px] font-bold">Coba Notifikasi Hybrid</p>
          <p className="text-[10px] text-[var(--text-secondary)]">Uji filter OTP &amp; promo langsung</p>
        </div>
        <BellRing className="h-4 w-4 shrink-0 text-[var(--text-accent-teal)]" aria-hidden="true" />
      </button>
    </div>
  );
}

function TransaksiScreen() {
  const rows = [
    { name: 'Warung Kopi Nusantara', meta: 'Makan • Bank Ganesha', amount: '-Rp 42.000', tone: 'normal' },
    { name: 'Transportasi Commuter', meta: 'Transport • E-Wallet', amount: '-Rp 15.000', tone: 'normal' },
    { name: 'Belanja Dapur', meta: 'Kebutuhan • Tunai', amount: '-Rp 185.000', tone: 'normal' },
    { name: 'Biaya Admin Transfer', meta: 'Terpisah dari belanja', amount: '-Rp 2.500', tone: 'muted' },
    { name: 'Bonus Proyek Sampingan', meta: 'Pemasukan • Bank Utama', amount: '+Rp 650.000', tone: 'income' },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[14px] font-bold">Daftar Transaksi</p>
        <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10px] font-semibold">
          Des 2026
        </span>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-[11px] text-[var(--text-secondary)]">
        <Search className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Cari kopi, bank, atau kategori...</span>
      </div>

      <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
        <span className="shrink-0 rounded-full bg-[var(--text-primary)] px-2.5 py-1 text-[10px] font-semibold text-[var(--bg-canvas)]">
          Semua
        </span>
        <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[10px] font-semibold text-[var(--text-secondary)]">
          Keluar
        </span>
        <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[10px] font-semibold text-[var(--text-secondary)]">
          Masuk
        </span>
        <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[10px] font-semibold text-[var(--text-secondary)]">
          Transfer
        </span>
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-wide text-[var(--text-secondary)]">
          Hari Ini
        </p>
        <div className="space-y-2.5">
          {rows.map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2 last:border-b-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold">{row.name}</p>
                <p className="truncate text-[10px] text-[var(--text-secondary)]">{row.meta}</p>
              </div>
              <span
                className={[
                  'shrink-0 text-[11px] font-bold tabular-nums-artha',
                  row.tone === 'income'
                    ? 'text-[var(--text-accent-teal)]'
                    : row.tone === 'muted'
                      ? 'text-[var(--text-secondary)]'
                      : 'text-[var(--text-primary)]',
                ].join(' ')}
              >
                {row.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BudgetInsightScreen() {
  const categories = [
    { name: 'Kebutuhan Rumah', spent: 620000, limit: 1200000, pct: 52, status: 'Hemat' as const },
    { name: 'Makan Harian', spent: 1230000, limit: 1500000, pct: 82, status: 'Mepet' as const },
    { name: 'Hiburan & Jajan', spent: 660000, limit: 600000, pct: 110, status: 'Boros' as const },
  ];

  const getBadgeClass = (status: 'Hemat' | 'Mepet' | 'Boros') => {
    if (status === 'Hemat') return 'bg-[var(--teal-bg)] text-[var(--teal-ink)]';
    if (status === 'Mepet') return 'bg-[var(--mustard-bg)] text-[var(--mustard-ink)]';
    return 'bg-[var(--coral-bg)] text-[var(--coral-ink)]';
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[14px] font-bold">Budget &amp; Insight</p>
        <span className="rounded-full bg-[var(--mustard-bg)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--mustard-ink)]">
          Status: Mepet
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-bold">
        <span className="rounded-full bg-[var(--teal-bg)] px-2 py-1 text-[var(--teal-ink)]">
          Hemat
        </span>
        <span className="rounded-full bg-[var(--mustard-bg)] px-2 py-1 text-[var(--mustard-ink)]">
          Mepet
        </span>
        <span className="rounded-full bg-[var(--coral-bg)] px-2 py-1 text-[var(--coral-ink)]">
          Boros
        </span>
      </div>

      <div className="space-y-2">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-[11px] font-bold">{cat.name}</span>
              <span
                className={[
                  'shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold',
                  getBadgeClass(cat.status),
                ].join(' ')}
              >
                {cat.status}
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.min(100, cat.pct)}%`,
                  backgroundColor:
                    cat.status === 'Hemat'
                      ? 'var(--teal-bg)'
                      : cat.status === 'Mepet'
                        ? 'var(--mustard-bg)'
                        : 'var(--coral-bg)',
                }}
              />
            </div>
            <div className="mt-1 flex items-center justify-between text-[10px] text-[var(--text-secondary)] tabular-nums-artha">
              <span>Rp {cat.spent.toLocaleString('id-ID')}</span>
              <span>
                {cat.pct}% {cat.pct >= 80 && cat.pct < 100 ? '(batas 80%)' : ''}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-2.5">
        <div className="flex items-center gap-1.5 text-[11px] font-bold">
          <Sparkles className="h-3.5 w-3.5 text-[var(--text-accent-teal)]" aria-hidden="true" />
          <span>Asisten BYOK AI (Opsional)</span>
        </div>
        <p className="mt-1 text-[10px] leading-snug text-[var(--text-secondary)]">
          Pakai API key sendiri jika butuh tanya jawab anggaran. Nonaktif secara bawaan.
        </p>
      </div>
    </div>
  );
}

interface NotifikasiHybridScreenProps {
  filterPromo: boolean;
  onFilterPromoChange: (next: boolean) => void;
  selectedNotificationId: DemoNotificationId;
  onSelectNotification: (id: DemoNotificationId) => void;
  evaluation: ReturnType<typeof evaluateDemoNotification>;
}

function NotifikasiHybridScreen({
  filterPromo,
  onFilterPromoChange,
  selectedNotificationId,
  onSelectNotification,
  evaluation,
}: NotifikasiHybridScreenProps) {
  const statusStyle =
    evaluation.status === 'blocked_otp'
      ? 'bg-[var(--coral-bg)] text-[var(--coral-ink)]'
      : evaluation.status === 'filtered_promo'
        ? 'bg-[var(--mustard-bg)] text-[var(--mustard-ink)]'
        : 'bg-[var(--teal-bg)] text-[var(--teal-ink)]';

  return (
    <div className="space-y-2.5">
      <div>
        <p className="text-[14px] font-bold">Notifikasi Hybrid</p>
        <p className="text-[10px] text-[var(--text-secondary)]">
          Preset bank + pilihan aplikasi sendiri
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
        <span className="text-[11px] font-semibold">Saring notifikasi promo</span>
        <button
          type="button"
          role="switch"
          aria-checked={filterPromo}
          aria-label="Saring notifikasi promo"
          onClick={() => onFilterPromoChange(!filterPromo)}
          className={[
            'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors',
            filterPromo
              ? 'border-[var(--teal-bg)] bg-[var(--teal-bg)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]',
          ].join(' ')}
        >
          <span
            className={[
              'inline-block h-4 w-4 rounded-full bg-white transition-transform',
              filterPromo ? 'translate-x-5' : 'translate-x-1',
            ].join(' ')}
          />
        </button>
      </div>

      <div className="space-y-1.5">
        <p className="text-[10px] font-semibold text-[var(--text-secondary)]">Uji simulasi pesan:</p>
        {DEMO_NOTIFICATIONS.map((item) => {
          const isSelected = item.id === selectedNotificationId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectNotification(item.id)}
              className={[
                'flex w-full items-center justify-between rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition-colors',
                isSelected
                  ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]',
              ].join(' ')}
            >
              <span className="truncate">{item.shortLabel}</span>
              <span className="shrink-0 text-[10px] opacity-80">Uji</span>
            </button>
          );
        })}
      </div>

      <div
        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5"
        aria-live="polite"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-semibold text-[var(--text-secondary)]">
            {evaluation.sample.appName}
          </span>
          <span className={['shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold', statusStyle].join(' ')}>
            {evaluation.badge}
          </span>
        </div>
        <p className="mt-1.5 text-[11px] font-bold leading-snug">{evaluation.sample.title}</p>
        <p className="mt-0.5 text-[10px] leading-snug text-[var(--text-secondary)]">
          {evaluation.sample.body}
        </p>
        <div className="mt-2 flex items-start gap-1.5 border-t border-[var(--border-subtle)] pt-2 text-[10px] leading-snug">
          {evaluation.entersQueue ? (
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-accent-teal)]" aria-hidden="true" />
          ) : (
            <ShieldBan className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-primary)]" aria-hidden="true" />
          )}
          <span className="font-medium">{evaluation.explanation}</span>
        </div>
      </div>
    </div>
  );
}

function DompetUtangScreen() {
  return (
    <div className="space-y-2.5">
      <p className="text-[14px] font-bold">Dompet &amp; Utang</p>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <Wallet className="h-4 w-4 shrink-0 text-[var(--text-accent-teal)]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold">Bank Utama</p>
              <p className="text-[10px] text-[var(--text-secondary)]">Siap pakai</p>
            </div>
          </div>
          <span className="shrink-0 text-[11px] font-bold tabular-nums-artha">Rp 2.850.000</span>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <PiggyBank className="h-4 w-4 shrink-0 text-[var(--text-accent-teal)]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold">Tabungan Darurat</p>
              <p className="text-[10px] text-[var(--text-accent-teal)]">Simpanan</p>
            </div>
          </div>
          <span className="shrink-0 text-[11px] font-bold tabular-nums-artha">Rp 9.400.000</span>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
        <p className="text-[11px] font-bold">Utang &amp; Piutang Aktif</p>
        <div className="mt-2 space-y-2 text-[10px]">
          <div>
            <div className="flex items-center justify-between font-semibold">
              <span>Cicilan Laptop (4/6)</span>
              <span className="tabular-nums-artha">Sisa Rp 1.500.000</span>
            </div>
            <div className="mt-1 h-1.5 w-full rounded-full bg-[var(--bg-subtle)]">
              <div className="h-full w-2/3 rounded-full bg-[var(--mustard-bg)]" />
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-1.5">
            <span>Piutang Dimas</span>
            <span className="font-bold tabular-nums-artha text-[var(--text-accent-teal)]">
              +Rp 250.000
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-2.5">
        <div className="flex items-center gap-1.5 text-[11px] font-bold">
          <FileSpreadsheet className="h-3.5 w-3.5 text-[var(--text-accent-teal)]" aria-hidden="true" />
          <span>Cadangan Lokal &amp; Ekspor</span>
        </div>
        <p className="mt-1 text-[10px] text-[var(--text-secondary)]">
          Cadangan data lokal siap dipulihkan. Laporan bisa diekspor ke PDF, XLSX, dan CSV.
        </p>
      </div>
    </div>
  );
}
