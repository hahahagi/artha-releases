import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  BarChart3,
  BellRing,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Home,
  Landmark,
  MoreHorizontal,
  PiggyBank,
  Plus,
  ReceiptText,
  Search,
  Settings,
  ShieldBan,
  Sparkles,
  Utensils,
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
  logoSrc?: string;
}

const BOTTOM_NAV_ITEMS: ReadonlyArray<{
  id: StageTabId;
  label: string;
  icon: typeof Home;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'transaksi', label: 'Transaksi', icon: ReceiptText },
  { id: 'budget-insight', label: 'Budget', icon: BarChart3 },
  { id: 'dompet-utang', label: 'Dompet', icon: Wallet },
];

export function PhoneStage({
  activeTab,
  onTabChange,
  filterPromo,
  onFilterPromoChange,
  selectedNotificationId,
  onSelectNotification,
  logoSrc,
}: PhoneStageProps) {
  const selectedSample =
    DEMO_NOTIFICATIONS.find((item) => item.id === selectedNotificationId) ?? DEMO_NOTIFICATIONS[0];
  const evaluation = evaluateDemoNotification(selectedSample, { filterPromo });

  const resolvedLogoSrc = logoSrc || `${import.meta.env.BASE_URL || '/'}splash_mark.png`;

  const screenBg =
    activeTab === 'budget-insight'
      ? 'bg-[var(--budget-canvas)] text-[#FAFCE8]'
      : 'bg-[var(--bg-canvas)] text-[var(--text-primary)]';

  const statusBarBg =
    activeTab === 'transaksi'
      ? 'bg-[var(--coral-bg)] text-[#181E1B]'
      : activeTab === 'dompet-utang'
        ? 'bg-[var(--mustard-bg)] text-[#181E1B]'
        : activeTab === 'budget-insight'
          ? 'bg-[var(--budget-canvas)] text-[#FAFCE8]'
          : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)]';

  const showFab =
    activeTab === 'dashboard' || activeTab === 'transaksi' || activeTab === 'budget-insight';

  return (
    <div
      className="mx-auto w-full max-w-[318px] rounded-[34px] border border-[var(--border-subtle)] bg-[var(--phone-bezel)] p-[8px]"
      data-testid="stage-phone-stage"
    >
      <div
        className={[
          'relative flex aspect-[9/20] w-full flex-col overflow-hidden rounded-[26px] transition-colors duration-300',
          screenBg,
        ].join(' ')}
      >
        {/* Status bar */}
        <div
          className={[
            'flex shrink-0 items-center justify-between px-4 pt-2 pb-1 text-[10px] font-semibold transition-colors duration-300',
            statusBarBg,
          ].join(' ')}
        >
          <span className="tabular-nums-artha">09:44</span>
          <span
            className="h-[10px] w-[46px] rounded-full bg-[var(--phone-bezel)]"
            aria-hidden="true"
          />
          <span className="inline-flex items-center gap-1">
            <Wifi className="h-3 w-3" aria-hidden="true" />
            <span className="tabular-nums-artha">92%</span>
          </span>
        </div>

        {/* Screen body */}
        <div className="relative flex-1 overflow-y-auto no-scrollbar">
          {activeTab === 'dashboard' && (
            <DashboardScreen logoSrc={resolvedLogoSrc} onNavigate={onTabChange} />
          )}
          {activeTab === 'transaksi' && <TransaksiScreen />}
          {activeTab === 'budget-insight' && <BudgetInsightScreen />}
          {activeTab === 'notifikasi-hybrid' && (
            <NotifikasiHybridScreen
              filterPromo={filterPromo}
              onFilterPromoChange={onFilterPromoChange}
              selectedNotificationId={selectedNotificationId}
              onSelectNotification={onSelectNotification}
              evaluation={evaluation}
              onBack={() => onTabChange('dashboard')}
            />
          )}
          {activeTab === 'dompet-utang' && <DompetUtangScreen />}
        </div>

        {/* Signature floating square-rounded + button */}
        {showFab && (
          <button
            type="button"
            onClick={() => onTabChange(activeTab === 'dashboard' ? 'transaksi' : 'dashboard')}
            aria-label={activeTab === 'dashboard' ? 'Lihat riwayat transaksi' : 'Kembali ke dashboard'}
            className="absolute right-3 bottom-[68px] inline-flex h-11 w-11 items-center justify-center rounded-[15px] border border-[var(--border-subtle)]/40 bg-[var(--text-primary)] text-[var(--bg-canvas)] transition-colors"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        {/* Authentic 4-item Artha bottom navigation bar with pill active indicator */}
        <div
          className="grid shrink-0 grid-cols-4 border-t border-[var(--border-subtle)] bg-[var(--phone-nav-bg)] px-2 pt-2 pb-2.5"
          aria-label="Navigasi layar di dalam pratinjau HP"
        >
          {BOTTOM_NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onTabChange(id)}
                className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors"
              >
                <span
                  className={[
                    'inline-flex h-6 w-12 items-center justify-center rounded-full transition-colors',
                    isActive
                      ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span
                  className={
                    isActive ? 'font-bold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                  }
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function DashboardScreen({
  logoSrc,
  onNavigate,
}: {
  logoSrc: string;
  onNavigate: (tab: StageTabId) => void;
}) {
  return (
    <div className="space-y-2.5 px-3.5 pt-2 pb-16">
      {/* Top header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <img
            src={logoSrc}
            alt="Ikon Artha"
            width={28}
            height={28}
            className="h-7 w-7 shrink-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] object-contain p-0.5"
          />
          <div className="min-w-0">
            <p className="truncate text-[12px] font-bold leading-tight">Halo, Artha</p>
            <p className="text-[10px] text-[var(--text-secondary)] tabular-nums-artha">
              Sel, 22 Des 2026
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-1 text-[10px] font-semibold">
          <ChevronLeft className="h-3 w-3 opacity-70" aria-hidden="true" />
          <span>Des</span>
          <ChevronRight className="h-3 w-3 opacity-70" aria-hidden="true" />
        </span>
      </div>

      {/* Saldo Siap Pakai directly on canvas (matches real Artha UI) */}
      <div className="pt-1">
        <p className="text-[11px] font-medium text-[var(--text-secondary)]">Saldo Siap Pakai</p>
        <p className="mt-0.5 text-[27px] font-extrabold leading-[1.1] tracking-[-0.025em]">
          <RupiahCountUp value={3450000} />
        </p>
        <button
          type="button"
          onClick={() => onNavigate('dompet-utang')}
          className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-medium text-[var(--text-secondary)] tabular-nums-artha hover:text-[var(--text-primary)]"
        >
          <span>Total Aset: Rp 12.850.000 (1 simpanan)</span>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>

      {/* 2 Summary cards */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--chip-teal-bg)] text-[var(--text-accent-teal)]">
            <ArrowDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <p className="mt-2.5 text-[10px] text-[var(--text-secondary)]">Pemasukan</p>
          <p className="text-[12px] font-bold text-[var(--text-accent-teal)] tabular-nums-artha">
            +Rp 7.200.000
          </p>
        </div>
        <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--chip-coral-bg)] text-[var(--expense-text)]">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <p className="mt-2.5 text-[10px] text-[var(--text-secondary)]">Pengeluaran</p>
          <p className="text-[12px] font-bold text-[var(--expense-text)] tabular-nums-artha">
            -Rp 3.750.000
          </p>
        </div>
      </div>

      {/* Signature dashed budget strip */}
      <button
        type="button"
        onClick={() => onNavigate('budget-insight')}
        className="flex w-full items-center justify-between rounded-[16px] border border-dashed border-[var(--text-secondary)]/45 bg-[var(--bg-subtle)]/75 px-3 py-2 text-left text-[10px]"
      >
        <span className="font-medium text-[var(--text-secondary)]">Sisa Budget Desember</span>
        <span className="font-bold text-[var(--text-primary)] tabular-nums-artha">
          Rp 790.000 (76%)
        </span>
      </button>

      {/* Active debt quick strip (matches real Artha dashboard) */}
      <button
        type="button"
        onClick={() => onNavigate('dompet-utang')}
        className="flex w-full items-center justify-between rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-left text-[10px]"
      >
        <span className="font-medium text-[var(--text-secondary)] tabular-nums-artha">
          1 Utang aktif &bull; Sisa Rp 1.500.000
        </span>
        <ChevronRight className="h-3 w-3 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
      </button>

      {/* Tren Pengeluaran mini chart */}
      <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold">Tren Pengeluaran</p>
          <span className="rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[9px] font-semibold text-[var(--text-secondary)] tabular-nums-artha">
            6 Bulan
          </span>
        </div>

        <div className="relative mt-2">
          <span className="absolute right-0 top-0 rounded-full bg-[var(--text-primary)] px-2 py-0.5 text-[9px] font-bold text-[var(--bg-canvas)] tabular-nums-artha">
            Rp 3,7 jt
          </span>
          <svg
            viewBox="0 0 240 62"
            className="mt-2 h-[54px] w-full overflow-visible"
            aria-hidden="true"
          >
            <path
              d="M 8 52 L 54 52 L 100 50 L 146 47 C 172 47 186 58 206 38 L 232 14 L 232 56 L 8 56 Z"
              fill="var(--coral-bg)"
              fillOpacity="0.12"
            />
            <path
              d="M 8 52 L 54 52 L 100 50 L 146 47 C 172 47 186 58 206 38 L 232 14"
              fill="none"
              stroke="var(--coral-bg)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle
              cx="232"
              cy="14"
              r="4"
              fill="var(--bg-surface)"
              stroke="var(--text-primary)"
              strokeWidth="2.2"
            />
          </svg>
          <div className="mt-1 flex items-center justify-between text-[9px] text-[var(--text-secondary)]">
            <span>Jul</span>
            <span>Agu</span>
            <span>Sep</span>
            <span>Okt</span>
            <span>Nov</span>
            <span className="rounded-full border border-[var(--text-primary)] px-1.5 font-bold text-[var(--text-primary)]">
              Des
            </span>
          </div>
        </div>
      </div>

      {/* Transaksi Terakhir */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <p className="text-[11px] font-bold">Transaksi Terakhir</p>
          <button
            type="button"
            onClick={() => onNavigate('transaksi')}
            className="text-[10px] font-semibold text-[var(--text-accent-teal)]"
          >
            Lihat semua
          </button>
        </div>
        <div className="divide-y divide-[var(--border-subtle)] rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3">
          <div className="flex items-center justify-between gap-2 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--chip-coral-bg)] text-[var(--expense-text)]">
                <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold">Kopi &amp; Sarapan</p>
                <p className="truncate text-[9px] text-[var(--text-secondary)]">Tunai</p>
              </div>
            </div>
            <span className="shrink-0 text-[11px] font-bold text-[var(--expense-text)] tabular-nums-artha">
              -Rp 28.000
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--chip-teal-bg)] text-[var(--text-accent-teal)]">
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold">Pindah ke Simpanan</p>
                <p className="truncate text-[9px] text-[var(--text-secondary)]">
                  Admin terpisah Rp 2.500
                </p>
              </div>
            </div>
            <span className="shrink-0 text-[10px] font-semibold text-[var(--text-accent-teal)]">
              Transfer
            </span>
          </div>
        </div>
      </div>

      {/* Quick shortcut to Notifikasi Hybrid sub-screen */}
      <button
        type="button"
        onClick={() => onNavigate('notifikasi-hybrid')}
        className="flex w-full items-center justify-between rounded-[16px] border border-[var(--border-subtle)] bg-[var(--stage-tint-teal)] px-3 py-2 text-left"
      >
        <div className="min-w-0">
          <p className="text-[10px] font-bold text-[var(--text-primary)]">
            Notifikasi Hybrid (Baru)
          </p>
          <p className="text-[9px] text-[var(--text-secondary)]">Uji saring promo &amp; blokir OTP</p>
        </div>
        <BellRing className="h-3.5 w-3.5 shrink-0 text-[var(--text-accent-teal)]" aria-hidden="true" />
      </button>
    </div>
  );
}

function CurvedWave({ fill }: { fill: string }) {
  return (
    <svg
      viewBox="0 0 320 14"
      preserveAspectRatio="none"
      className="block h-[12px] w-full"
      aria-hidden="true"
    >
      <path d="M0,0 L320,0 L320,4 Q160,16 0,4 Z" fill={fill} />
    </svg>
  );
}

function TransaksiScreen() {
  return (
    <div className="pb-16">
      {/* Signature coral curved header */}
      <div className="bg-[var(--coral-bg)] px-3.5 pt-1.5 pb-2.5 text-[#181E1B]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[9px] font-bold tracking-[0.06em] uppercase opacity-80">
            ARTHA &bull; CATATAN
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-black/10 px-2 py-0.5 text-[10px] font-semibold tabular-nums-artha">
            <ChevronLeft className="h-3 w-3" aria-hidden="true" />
            <span>Des 2026</span>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>
        <p className="mt-1.5 text-[18px] font-extrabold leading-tight tracking-[-0.02em]">
          Riwayat Transaksi
        </p>
      </div>
      <CurvedWave fill="var(--coral-bg)" />

      <div className="space-y-2.5 px-3.5 pt-2.5">
        {/* Search pill */}
        <div className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-[10px] text-[var(--text-secondary)]">
          <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">Cari catatan, kategori, dompet...</span>
        </div>

        {/* Filter pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[9px] font-semibold">
            Semua Dompet
          </span>
          <span className="shrink-0 rounded-full bg-[var(--text-primary)] px-2.5 py-1 text-[9px] font-semibold text-[var(--bg-canvas)]">
            Semua
          </span>
          <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[9px] font-semibold text-[var(--text-secondary)]">
            Keluar
          </span>
          <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[9px] font-semibold text-[var(--text-secondary)]">
            Masuk
          </span>
        </div>

        {/* Day group 1 */}
        <div>
          <div className="mb-1 flex items-center justify-between text-[10px]">
            <span className="font-semibold text-[var(--text-secondary)]">Selasa, 22 Des</span>
            <span className="font-bold text-[var(--text-accent-teal)] tabular-nums-artha">
              +Rp 650.000
            </span>
          </div>
          <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--chip-teal-bg)] text-[var(--text-accent-teal)]">
                  <ArrowDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold">Pendapatan Lain</p>
                  <p className="truncate text-[9px] text-[var(--text-secondary)]">Bank Utama</p>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-bold text-[var(--text-accent-teal)] tabular-nums-artha">
                +Rp 650.000
              </span>
            </div>
          </div>
        </div>

        {/* Day group 2 */}
        <div>
          <div className="mb-1 flex items-center justify-between text-[10px]">
            <span className="font-semibold text-[var(--text-secondary)]">Senin, 21 Des</span>
            <span className="font-bold text-[var(--expense-text)] tabular-nums-artha">
              -Rp 194.500
            </span>
          </div>
          <div className="divide-y divide-[var(--border-subtle)] rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5">
            <div className="flex items-center justify-between gap-2 py-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--chip-coral-bg)] text-[var(--expense-text)]">
                  <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold">Makan Siang</p>
                  <p className="truncate text-[9px] text-[var(--text-secondary)]">
                    Bank Ganesha &bull; Kopi
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-bold text-[var(--expense-text)] tabular-nums-artha">
                -Rp 42.000
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 py-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--chip-teal-bg)] text-[var(--text-accent-teal)]">
                  <ArrowDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="truncate text-[11px] font-semibold">Dimas</p>
                    <span className="rounded-full bg-[var(--chip-teal-bg)] px-1.5 py-0.2 text-[8px] font-bold text-[var(--text-accent-teal)]">
                      Piutang
                    </span>
                  </div>
                  <p className="truncate text-[9px] text-[var(--text-secondary)]">
                    Tunai &bull; Pelunasan
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-bold text-[var(--text-accent-teal)] tabular-nums-artha">
                +Rp 50.000
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 py-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--chip-mustard-bg)] text-[var(--text-primary)]">
                  <ReceiptText className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold">Belanja Dapur</p>
                  <p className="truncate text-[9px] text-[var(--text-secondary)]">
                    Tunai &bull; Kebutuhan
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-bold text-[var(--expense-text)] tabular-nums-artha">
                -Rp 200.000
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 py-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                  <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold">Biaya Admin</p>
                  <p className="truncate text-[9px] text-[var(--text-secondary)]">
                    Terpisah dari belanja
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-bold text-[var(--text-secondary)] tabular-nums-artha">
                -Rp 2.500
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BudgetInsightScreen() {
  const [subTab, setSubTab] = useState<'bulan-ini' | 'ringkasan'>('bulan-ini');

  const categories = [
    {
      name: 'Tagihan Rutin',
      spent: 600000,
      limit: 600000,
      pct: 100,
      tone: 'mustard' as const,
      icon: ReceiptText,
    },
    {
      name: 'Makan Harian',
      spent: 1290000,
      limit: 1500000,
      pct: 86,
      tone: 'mustard' as const,
      icon: Utensils,
    },
    {
      name: 'Kuota & Langganan',
      spent: 620000,
      limit: 1200000,
      pct: 52,
      tone: 'teal' as const,
      icon: CreditCard,
    },
  ];

  return (
    <div className="space-y-2.5 px-3.5 pt-1.5 pb-16">
      {/* Top teal bar matching real Artha Budget */}
      <div className="flex items-center justify-between gap-1.5 text-[#FAFCE8]">
        <span className="truncate text-[9px] font-bold tracking-[0.06em] uppercase opacity-80">
          ARTHA &bull; ANGGARAN
        </span>
        <div className="flex shrink-0 items-center gap-1">
          <span className="inline-flex items-center gap-0.5 rounded-full bg-white/12 px-2 py-0.5 text-[9px] font-semibold tabular-nums-artha">
            <ChevronLeft className="h-2.5 w-2.5" aria-hidden="true" />
            <span>Des 2026</span>
            <ChevronRight className="h-2.5 w-2.5" aria-hidden="true" />
          </span>
          <span className="rounded-full bg-white/14 px-2 py-0.5 text-[9px] font-bold">
            + Budget
          </span>
        </div>
      </div>

      <p className="text-[18px] font-extrabold leading-tight tracking-[-0.02em] text-[#FAFCE8]">
        Budget Bulanan
      </p>

      {/* Segmented pill toggle */}
      <div className="grid grid-cols-2 rounded-full bg-[var(--budget-pill-track)] p-0.5 text-[10px] font-bold">
        <button
          type="button"
          onClick={() => setSubTab('bulan-ini')}
          className={[
            'rounded-full py-1.5 transition-colors',
            subTab === 'bulan-ini' ? 'bg-[#FAFCE8] text-[#181E1B]' : 'text-[#FAFCE8]/85',
          ].join(' ')}
        >
          Bulan Ini
        </button>
        <button
          type="button"
          onClick={() => setSubTab('ringkasan')}
          className={[
            'rounded-full py-1.5 transition-colors',
            subTab === 'ringkasan' ? 'bg-[#FAFCE8] text-[#181E1B]' : 'text-[#FAFCE8]/85',
          ].join(' ')}
        >
          Ringkasan
        </button>
      </div>

      {subTab === 'bulan-ini' ? (
        <div className="space-y-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const badgeStyle =
              cat.tone === 'mustard'
                ? 'bg-[var(--mustard-bg)] text-[#181E1B]'
                : 'bg-[var(--chip-teal-bg)] text-[var(--text-accent-teal)]';
            const fillColor = cat.tone === 'mustard' ? 'var(--mustard-bg)' : 'var(--teal-bg)';
            return (
              <div
                key={cat.name}
                className="rounded-[20px] bg-[var(--bg-surface)] p-3 text-[var(--text-primary)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-bold leading-tight">{cat.name}</p>
                      <p className="text-[9px] text-[var(--text-secondary)] tabular-nums-artha">
                        Rp {cat.spent.toLocaleString('id-ID')} / Rp{' '}
                        {cat.limit.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>
                  <span
                    className={[
                      'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[9px] font-extrabold tabular-nums-artha',
                      badgeStyle,
                    ].join(' ')}
                  >
                    {cat.pct}%
                  </span>
                </div>
                <div className="budget-track-stripe mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, cat.pct)}%`,
                      backgroundColor: fillColor,
                    }}
                  />
                </div>
              </div>
            );
          })}

          {/* Signature Coral Total Terpakai summary card */}
          <div className="rounded-[20px] bg-[var(--coral-bg)] p-3.5 text-[#181E1B]">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-bold opacity-85">Total Terpakai:</p>
                <p className="text-[12px] font-extrabold tabular-nums-artha">
                  Rp 2.510.000 / Rp 3.300.000
                </p>
                <p className="mt-0.5 text-[9px] leading-snug opacity-85 tabular-nums-artha">
                  Masih tersisa Rp 790.000 dari total budget.
                </p>
              </div>
              <span className="inline-flex h-9 w-12 shrink-0 items-center justify-center rounded-full bg-[#181E1B] text-[11px] font-extrabold text-[#FAFCE8] tabular-nums-artha">
                76%
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-2 text-[var(--text-primary)]">
          <div className="rounded-[18px] bg-[var(--bg-surface)] p-3">
            <p className="text-[10px] font-semibold text-[var(--text-secondary)]">
              Status Bulan Ini
            </p>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-center text-[10px] font-bold">
              <span className="rounded-full bg-[var(--bg-subtle)] py-1 text-[var(--text-secondary)]">
                Hemat
              </span>
              <span className="rounded-full bg-[var(--mustard-bg)] py-1 text-[#181E1B]">Mepet</span>
              <span className="rounded-full bg-[var(--bg-subtle)] py-1 text-[var(--text-secondary)]">
                Boros
              </span>
            </div>
            <p className="mt-2 text-[10px] leading-snug text-[var(--text-secondary)] tabular-nums-artha">
              Laju belanja saat ini mendekati batas 80% di kategori Makan Harian.
            </p>
          </div>

          <div className="rounded-[18px] bg-[var(--bg-surface)] p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold">
              <Sparkles className="h-3.5 w-3.5 text-[var(--text-accent-teal)]" aria-hidden="true" />
              <span>BYOK AI (Opsional)</span>
            </div>
            <p className="mt-1 text-[10px] leading-snug text-[var(--text-secondary)]">
              Nonaktif secara bawaan. Pakai API key sendiri bila butuh diskusi anggaran.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

interface NotifikasiHybridScreenProps {
  filterPromo: boolean;
  onFilterPromoChange: (next: boolean) => void;
  selectedNotificationId: DemoNotificationId;
  onSelectNotification: (id: DemoNotificationId) => void;
  evaluation: ReturnType<typeof evaluateDemoNotification>;
  onBack: () => void;
}

function NotifikasiHybridScreen({
  filterPromo,
  onFilterPromoChange,
  selectedNotificationId,
  onSelectNotification,
  evaluation,
  onBack,
}: NotifikasiHybridScreenProps) {
  const statusStyle =
    evaluation.status === 'blocked_otp'
      ? 'bg-[var(--coral-bg)] text-[#181E1B]'
      : evaluation.status === 'filtered_promo'
        ? 'bg-[var(--mustard-bg)] text-[#181E1B]'
        : 'bg-[var(--teal-bg)] text-[#FAFCE8]';

  return (
    <div className="space-y-2.5 px-3.5 pt-1.5 pb-4">
      {/* Sub-screen native header */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke Dashboard"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <p className="text-[9px] font-bold tracking-[0.06em] uppercase text-[var(--text-accent-teal)]">
            ARTHA &bull; HYBRID
          </p>
          <p className="truncate text-[14px] font-extrabold leading-tight">Notifikasi Hybrid</p>
        </div>
      </div>

      {/* Live switch */}
      <div className="flex items-center justify-between gap-2 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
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

      {/* Incoming notification simulator buttons */}
      <div className="space-y-1.5">
        <p className="text-[10px] font-semibold text-[var(--text-secondary)]">Pilih contoh pesan:</p>
        {DEMO_NOTIFICATIONS.map((item) => {
          const isSelected = item.id === selectedNotificationId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectNotification(item.id)}
              className={[
                'flex w-full items-center justify-between rounded-[14px] border px-2.5 py-2 text-left text-[10px] font-semibold transition-colors',
                isSelected
                  ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]',
              ].join(' ')}
            >
              <span className="truncate">{item.shortLabel}</span>
              <span className="shrink-0 text-[9px] opacity-80">Uji</span>
            </button>
          );
        })}
      </div>

      {/* Android-style notification verdict card */}
      <div
        className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
        aria-live="polite"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[9px] font-bold uppercase tracking-wide text-[var(--text-secondary)]">
            {evaluation.sample.appName}
          </span>
          <span
            className={['shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold', statusStyle].join(
              ' '
            )}
          >
            {evaluation.badge}
          </span>
        </div>
        <p className="mt-1.5 text-[11px] font-bold leading-snug">{evaluation.sample.title}</p>
        <p className="mt-0.5 text-[10px] leading-snug text-[var(--text-secondary)]">
          {evaluation.sample.body}
        </p>
        <div className="mt-2 flex items-start gap-1.5 border-t border-[var(--border-subtle)] pt-2 text-[10px] leading-snug">
          {evaluation.entersQueue ? (
            <CheckCircle2
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-accent-teal)]"
              aria-hidden="true"
            />
          ) : (
            <ShieldBan
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--expense-text)]"
              aria-hidden="true"
            />
          )}
          <span className="font-medium">{evaluation.explanation}</span>
        </div>
      </div>
    </div>
  );
}

function DompetUtangScreen() {
  const [subTab, setSubTab] = useState<'dompet' | 'utang'>('dompet');

  const wallets = [
    { name: 'Tunai', type: 'Cash', balance: 'Rp 450.000', tone: 'teal' as const, icon: Wallet },
    {
      name: 'Bank Utama',
      type: 'Bank',
      balance: 'Rp 2.850.000',
      tone: 'teal' as const,
      icon: Landmark,
    },
    {
      name: 'Tabungan Darurat',
      type: 'Simpanan',
      balance: 'Rp 9.400.000',
      tone: 'mustard' as const,
      icon: PiggyBank,
    },
    {
      name: 'E-Wallet',
      type: 'E-Wallet',
      balance: 'Rp 150.000',
      tone: 'coral' as const,
      icon: CreditCard,
    },
  ];

  return (
    <div className="pb-4">
      {/* Signature Mustard curved header */}
      <div className="bg-[var(--mustard-bg)] px-3.5 pt-1.5 pb-2.5 text-[#181E1B]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[9px] font-bold tracking-[0.06em] uppercase opacity-80">
            ARTHA &bull; MULTI-WALLET
          </span>
          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-[#181E1B] px-2.5 py-0.5 text-[9px] font-bold text-[#FAFCE8]">
              {subTab === 'dompet' ? '+ Dompet' : '+ Utang'}
            </span>
            <Settings className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </div>
        </div>
        <p className="mt-1.5 text-[18px] font-extrabold leading-tight tracking-[-0.02em]">
          Dompet &amp; Utang
        </p>
      </div>
      <CurvedWave fill="var(--mustard-bg)" />

      <div className="space-y-2.5 px-3.5 pt-2.5">
        {/* Segmented pill toggle */}
        <div className="grid grid-cols-2 rounded-full bg-[var(--bg-subtle)] p-0.5 text-[10px] font-bold">
          <button
            type="button"
            onClick={() => setSubTab('dompet')}
            className={[
              'rounded-full py-1.5 transition-colors',
              subTab === 'dompet'
                ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                : 'text-[var(--text-secondary)]',
            ].join(' ')}
          >
            Dompet
          </button>
          <button
            type="button"
            onClick={() => setSubTab('utang')}
            className={[
              'rounded-full py-1.5 transition-colors',
              subTab === 'utang'
                ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                : 'text-[var(--text-secondary)]',
            ].join(' ')}
          >
            Utang
          </button>
        </div>

        {subTab === 'dompet' ? (
          <>
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-bold">Daftar Dompet</span>
              <span className="font-semibold text-[var(--text-secondary)] tabular-nums-artha">
                Rp 12.850.000
              </span>
            </div>

            <div className="space-y-1.5">
              {wallets.map((w) => {
                const Icon = w.icon;
                const chipBg =
                  w.tone === 'coral'
                    ? 'bg-[var(--chip-coral-bg)] text-[var(--expense-text)]'
                    : w.tone === 'mustard'
                      ? 'bg-[var(--chip-mustard-bg)] text-[var(--text-primary)]'
                      : 'bg-[var(--chip-teal-bg)] text-[var(--text-accent-teal)]';
                return (
                  <div
                    key={w.name}
                    className="flex items-center justify-between gap-2 rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={[
                          'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                          chipBg,
                        ].join(' ')}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-bold leading-tight">{w.name}</p>
                        <p className="text-[9px] text-[var(--text-secondary)]">{w.type}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[12px] font-bold tabular-nums-artha">
                      {w.balance}
                    </span>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
                <p className="text-[9px] text-[var(--text-secondary)]">Total Utang</p>
                <p className="mt-0.5 text-[12px] font-extrabold text-[var(--expense-text)] tabular-nums-artha">
                  Rp 1.500.000
                </p>
                <span className="mt-1 inline-block rounded-full bg-[var(--chip-coral-bg)] px-2 py-0.5 text-[8px] font-bold text-[var(--expense-text)]">
                  1 aktif
                </span>
              </div>
              <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
                <p className="text-[9px] text-[var(--text-secondary)]">Total Piutang</p>
                <p className="mt-0.5 text-[12px] font-extrabold text-[var(--text-accent-teal)] tabular-nums-artha">
                  Rp 250.000
                </p>
                <span className="mt-1 inline-block rounded-full bg-[var(--chip-teal-bg)] px-2 py-0.5 text-[8px] font-bold text-[var(--text-accent-teal)]">
                  1 aktif
                </span>
              </div>
            </div>

            <div className="flex gap-1.5 text-[9px] font-bold">
              <span className="rounded-full bg-[var(--text-primary)] px-2.5 py-1 text-[var(--bg-canvas)]">
                Aktif
              </span>
              <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-[var(--text-secondary)]">
                Lunas
              </span>
              <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-[var(--text-secondary)]">
                Arsip
              </span>
            </div>

            <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[var(--chip-coral-bg)] px-2 py-0.5 text-[9px] font-bold text-[var(--expense-text)]">
                  Utang
                </span>
                <MoreHorizontal className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
              </div>
              <div className="mt-2 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-bold">Cicilan Laptop</p>
                  <p className="text-[9px] text-[var(--text-secondary)]">Jatuh tempo 1 Jan 2027</p>
                </div>
                <span className="shrink-0 text-[11px] font-extrabold tabular-nums-artha">
                  Rp 1.500.000
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div className="h-full w-2/3 rounded-full bg-[var(--mustard-bg)]" />
                </div>
                <span className="shrink-0 text-[9px] font-semibold text-[var(--text-secondary)] tabular-nums-artha">
                  4/6 cicilan
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between">
                <span className="text-[9px] text-[var(--text-secondary)]">
                  Cicilan masuk pengeluaran
                </span>
                <span className="rounded-full bg-[var(--text-primary)] px-3 py-1 text-[9px] font-bold text-[var(--bg-canvas)]">
                  Catat
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
