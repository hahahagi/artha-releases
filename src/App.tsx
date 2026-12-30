import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  AlertTriangle,
  Archive,
  BellRing,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Moon,
  ShieldBan,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Wallet,
} from 'lucide-react';
import { RevealBlock, SmoothTabPanel } from './components/motion';
import { PhoneStage } from './components/PhoneStage';
import { useTheme } from './context/ThemeContext';
import { RELEASE_CONFIG } from './data/releaseConfig';
import { getStageTintVar, STAGE_TABS } from './data/stageTabs';
import type { StageTabId } from './data/stageTabs';
import {
  DEMO_NOTIFICATIONS,
  evaluateDemoNotification,
} from './domain/notificationDemoEvaluator';
import type { DemoNotificationId } from './domain/notificationDemoEvaluator';
import { copyWithFallback } from './utils/copyText';

const FEATURES = [
  {
    id: 'hybrid',
    tag: '01 • Lokal',
    title: 'Deteksi Notifikasi Hybrid',
    description:
      'Preset bank dan pilihan aplikasi sendiri. Promo bisa disaring, kode OTP selalu diblokir di perangkat.',
    bg: 'var(--coral-bg)',
    ink: 'var(--coral-ink)',
    icon: BellRing,
  },
  {
    id: 'insight',
    tag: '02 • Insight',
    title: 'Hemat, Mepet, Boros + BYOK AI',
    description:
      'Ringkasan bulanan offline dengan laju belanja harian. BYOK AI opsional memakai API key sendiri.',
    bg: 'var(--teal-bg)',
    ink: 'var(--teal-ink)',
    icon: Sparkles,
  },
  {
    id: 'cashflow',
    tag: '03 • Arus Kas',
    title: 'Cashflow Lengkap Offline',
    description:
      'Dompet likuid dan Simpanan, budget 80%, utang/piutang, cadangan lokal, dan ekspor PDF, XLSX, CSV.',
    bg: 'var(--mustard-bg)',
    ink: 'var(--mustard-ink)',
    icon: Wallet,
  },
] as const;

export function App() {
  const { theme, setTheme, toggleTheme, logoSrc } = useTheme();
  const [activeTab, setActiveTab] = useState<StageTabId>('dashboard');
  const [filterPromo, setFilterPromo] = useState<boolean>(true);
  const [selectedNotificationId, setSelectedNotificationId] =
    useState<DemoNotificationId>('bank_ganesha');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const currentTabMeta = STAGE_TABS.find((tab) => tab.id === activeTab) ?? STAGE_TABS[0];
  const activeSample =
    DEMO_NOTIFICATIONS.find((item) => item.id === selectedNotificationId) ?? DEMO_NOTIFICATIONS[0];
  const activeEvaluation = evaluateDemoNotification(activeSample, { filterPromo });

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % STAGE_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + STAGE_TABS.length) % STAGE_TABS.length;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      const targetTab = STAGE_TABS[nextIndex];
      setActiveTab(targetTab.id);
      const nextEl = document.getElementById(`stage-tab-${targetTab.id}`);
      nextEl?.focus();
    }
  };

  const handleCopySha = async () => {
    const result = await copyWithFallback(RELEASE_CONFIG.sha256);
    setCopyState(result.ok ? 'copied' : 'failed');
    window.setTimeout(() => setCopyState('idle'), 2600);
  };

  const verdictBadgeClass =
    activeEvaluation.status === 'blocked_otp'
      ? 'bg-[var(--coral-bg)] text-[#181E1B]'
      : activeEvaluation.status === 'filtered_promo'
        ? 'bg-[var(--mustard-bg)] text-[#181E1B]'
        : 'bg-[var(--teal-bg)] text-[#FAFCE8]';

  return (
    <div id="top" className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="container-artha flex min-h-[64px] items-center justify-between gap-3 md:min-h-[76px]">
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-2.5 text-[18px] font-bold tracking-tight text-[var(--text-primary)] no-underline"
            aria-label="Beranda Artha"
          >
            <img
              src={logoSrc}
              alt="Logo Artha"
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg object-contain"
            />
            <span>Artha</span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Navigasi utama">
            <a
              href="#tampilan"
              className="text-[15px] font-semibold text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text-primary)]"
            >
              Tampilan
            </a>
            <a
              href="#keunggulan"
              className="text-[15px] font-semibold text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text-primary)]"
            >
              Keunggulan
            </a>
            <a
              href="#privasi"
              className="text-[15px] font-semibold text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text-primary)]"
            >
              Privasi
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <div
              className="hidden items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-1 sm:inline-flex"
              role="group"
              aria-label="Pilih tema tampilan"
            >
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                className={[
                  'min-h-9 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors',
                  theme === 'light'
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                Warm Retro
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={[
                  'min-h-9 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors',
                  theme === 'dark'
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                Pine Night
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={
                theme === 'dark'
                  ? 'Beralih ke tema Warm Retro (terang)'
                  : 'Beralih ke tema Pine Night (gelap)'
              }
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] sm:hidden"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <a
              href={RELEASE_CONFIG.apkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-5 text-[14px] font-semibold text-[var(--bg-canvas)] no-underline whitespace-nowrap transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Unduh APK</span>
              <span className="sm:hidden">Unduh</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Bagian 1 & 2 terpadu: Hero + Panggung Interaktif 5 Tab (satu frame HP saja) */}
        <section className="py-10 md:py-14" aria-labelledby="hero-title">
          <div className="container-artha grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
            {/* Hero Ringkas (Kolom 1, Baris 1) */}
            <div className="order-1 lg:col-start-1 lg:row-start-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--text-primary)]">
                <span>Artha {RELEASE_CONFIG.displayVersion}</span>
                <span aria-hidden="true">&bull;</span>
                <span>Gratis &amp; 100% Offline</span>
              </span>

              <h1
                id="hero-title"
                className="mt-4 max-w-[600px] text-[32px] font-bold leading-[40px] tracking-[-0.02em] sm:text-[42px] sm:leading-[50px] lg:text-[48px] lg:leading-[56px]"
              >
                Catat uang harian lebih tenang, langsung di HP.
              </h1>

              <p className="mt-3 max-w-[540px] text-[16px] leading-[26px] text-[var(--text-secondary)]">
                Pencatat arus kas Android tanpa internet, akun, dan iklan. Dilengkapi notifikasi
                hybrid, insight bulanan, dan cadangan data lokal.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={RELEASE_CONFIG.apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-6 text-[15px] font-semibold text-[var(--bg-canvas)] no-underline whitespace-nowrap transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Unduh APK {RELEASE_CONFIG.displayVersion}</span>
                </a>
                <a
                  href="#tampilan"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 text-[15px] font-semibold text-[var(--text-primary)] no-underline whitespace-nowrap transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  Coba 5 Tab
                </a>
              </div>

              <p className="mt-3 text-[13px] leading-[20px] text-[var(--text-secondary)] tabular-nums-artha">
                Android &bull; {RELEASE_CONFIG.apkFileName} ({RELEASE_CONFIG.sizeMb} &bull;{' '}
                {RELEASE_CONFIG.dbVersion})
              </p>
            </div>

            {/* Panggung 5 Tab Terpadu (Kolom 1, Baris 2) */}
            <div
              id="tampilan"
              className="order-2 scroll-mt-24 rounded-[28px] border border-[var(--border-subtle)] p-4 transition-colors duration-300 sm:p-6 lg:col-start-1 lg:row-start-2"
              style={{ backgroundColor: getStageTintVar(currentTabMeta.tint) }}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2
                  id="stage-heading"
                  className="text-[16px] font-bold leading-[22px] text-[var(--text-primary)]"
                >
                  Jelajahi 5 tab Artha
                </h2>
                <span className="shrink-0 text-[12px] font-bold text-[var(--text-accent-teal)] tabular-nums-artha">
                  {currentTabMeta.indexLabel}
                </span>
              </div>

              {/* Strip pil 5 tab */}
              <div
                role="tablist"
                aria-label="Lima tab interaktif Artha"
                className="mb-4 flex max-w-full items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
              >
                {STAGE_TABS.map((tab, index) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`stage-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="stage-active-panel"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      className={[
                        'min-h-11 shrink-0 rounded-full border px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors',
                        isSelected
                          ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                      ].join(' ')}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Panel fokus tab aktif + hasil simulasi sinkron */}
              <div
                id="stage-active-panel"
                role="tabpanel"
                aria-labelledby={`stage-tab-${currentTabMeta.id}`}
              >
                <SmoothTabPanel
                  panelKey={currentTabMeta.id}
                  className="rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[20px] font-bold leading-[28px]">{currentTabMeta.title}</h3>
                    {currentTabMeta.badge && (
                      <span className="rounded-full border border-[var(--warning-border)] bg-[var(--warning-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)]">
                        {currentTabMeta.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-[15px] leading-[23px] text-[var(--text-secondary)]">
                    {currentTabMeta.description}
                  </p>

                  {activeTab !== 'notifikasi-hybrid' ? (
                    <>
                      <ul className="mt-4 space-y-2 pl-0 text-[14px] leading-[21px] text-[var(--text-primary)]">
                        {currentTabMeta.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2 list-none">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-accent-teal)]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => setActiveTab('notifikasi-hybrid')}
                        className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
                      >
                        <BellRing className="h-4 w-4" aria-hidden="true" />
                        <span>Coba Simulator Notifikasi Hybrid</span>
                      </button>
                    </>
                  ) : (
                    <div className="mt-4 space-y-3" aria-live="polite">
                      <button
                        type="button"
                        aria-pressed={filterPromo}
                        onClick={() => setFilterPromo((prev) => !prev)}
                        className="flex w-full flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-left transition-colors hover:border-[var(--text-secondary)]"
                      >
                        <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                          Saring notifikasi promo
                        </span>
                        <span
                          className={[
                            'rounded-full px-2.5 py-0.5 text-[12px] font-bold',
                            filterPromo
                              ? 'bg-[var(--teal-bg)] text-[#FAFCE8]'
                              : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
                          ].join(' ')}
                        >
                          {filterPromo ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </button>

                      <div className="grid gap-2 sm:grid-cols-3">
                        {DEMO_NOTIFICATIONS.map((sample) => {
                          const sampleResult = evaluateDemoNotification(sample, { filterPromo });
                          const isSelected = sample.id === selectedNotificationId;
                          return (
                            <button
                              key={sample.id}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => setSelectedNotificationId(sample.id)}
                              className={[
                                'rounded-2xl border p-3 text-left transition-colors',
                                isSelected
                                  ? 'border-[var(--text-primary)] bg-[var(--bg-subtle)]'
                                  : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--text-secondary)]',
                              ].join(' ')}
                            >
                              <p className="text-[12px] font-bold leading-snug text-[var(--text-primary)]">
                                {sample.shortLabel}
                              </p>
                              <p className="mt-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                                {sampleResult.badge}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                        {activeEvaluation.entersQueue ? (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-accent-teal)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <ShieldBan
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--expense-text)]"
                            aria-hidden="true"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[13px] font-bold text-[var(--text-primary)]">
                              {activeEvaluation.sample.title}
                            </span>
                            <span
                              className={[
                                'rounded-full px-2 py-0.5 text-[11px] font-bold',
                                verdictBadgeClass,
                              ].join(' ')}
                            >
                              {activeEvaluation.badge}
                            </span>
                          </div>
                          <p className="mt-1 text-[13px] leading-[20px] text-[var(--text-secondary)]">
                            {activeEvaluation.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </SmoothTabPanel>
              </div>
            </div>

            {/* Satu frame PhoneStage interaktif di kolom kanan */}
            <div className="order-3 flex flex-col items-center lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <PhoneStage
                activeTab={activeTab}
                onTabChange={setActiveTab}
                filterPromo={filterPromo}
                onFilterPromoChange={setFilterPromo}
                selectedNotificationId={selectedNotificationId}
                onSelectNotification={setSelectedNotificationId}
                logoSrc={logoSrc}
              />
              <div className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-1.5 text-[12px] font-semibold text-[var(--text-primary)]">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-[var(--text-accent-teal)]"
                  aria-hidden="true"
                />
                <span>100% Offline &bull; Kode OTP Selalu Diblokir</span>
              </div>
            </div>
          </div>
        </section>

        {/* Bagian 3: Tiga Kartu Fitur v1.4.1+10 */}
        <section id="keunggulan" className="py-14 md:py-16" aria-labelledby="features-heading">
          <div className="container-artha">
            <RevealBlock className="mb-7 max-w-[620px]">
              <h2
                id="features-heading"
                className="text-[24px] font-bold leading-[32px] tracking-[-0.015em] sm:text-[32px] sm:leading-[40px]"
              >
                Tiga keunggulan utama di {RELEASE_CONFIG.version}
              </h2>
              <p className="mt-2 text-[16px] leading-[26px] text-[var(--text-secondary)]">
                Ringan dipakai harian, jujur saat anggaran mepet, aman di HP sendiri.
              </p>
            </RevealBlock>

            <div className="grid gap-4 md:grid-cols-3 md:gap-5">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <RevealBlock key={feature.id} delay={index * 0.06} className="h-full">
                    <article
                      className="flex h-full flex-col gap-3 rounded-[28px] border border-[var(--border-subtle)] p-6 sm:p-7"
                      style={{ backgroundColor: feature.bg, color: feature.ink }}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex rounded-full border border-current px-3 py-1 text-[13px] font-semibold">
                          {feature.tag}
                        </span>
                        <Icon className="h-5 w-5 shrink-0 opacity-90" aria-hidden="true" />
                      </div>
                      <h3 className="mt-1 text-[20px] font-bold leading-[28px]">{feature.title}</h3>
                      <p className="text-[15px] leading-[24px] opacity-95">{feature.description}</p>
                    </article>
                  </RevealBlock>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bagian 4: Privasi, Cara Pasang & Peringatan */}
        <section id="privasi" className="py-14 md:py-16" aria-labelledby="privacy-heading">
          <div className="container-artha">
            <RevealBlock className="mb-7 max-w-[620px]">
              <h2
                id="privacy-heading"
                className="text-[24px] font-bold leading-[32px] tracking-[-0.015em] sm:text-[32px] sm:leading-[40px]"
              >
                Data keuanganmu tetap milikmu
              </h2>
              <p className="mt-2 text-[16px] leading-[26px] text-[var(--text-secondary)]">
                Semua catatan tersimpan lokal tanpa pelacakan latar belakang.
              </p>
            </RevealBlock>

            <div className="grid gap-4 md:grid-cols-3 md:gap-5">
              <RevealBlock delay={0}>
                <article className="h-full rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--stage-tint-teal)] text-[var(--text-accent-teal)]">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[19px] font-semibold leading-[26px]">
                    Izin Notifikasi &amp; Aplikasi
                  </h3>
                  <p className="mt-2 text-[15px] leading-[24px] text-[var(--text-secondary)]">
                    Izin daftar aplikasi terpasang hanya untuk memilih bank atau e-wallet yang
                    dipantau. Kode OTP selalu ditolak.
                  </p>
                </article>
              </RevealBlock>

              <RevealBlock delay={0.06}>
                <article className="h-full rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--stage-tint-teal)] text-[var(--text-accent-teal)]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[19px] font-semibold leading-[26px]">
                    BYOK AI Sepenuhnya Opsional
                  </h3>
                  <p className="mt-2 text-[15px] leading-[24px] text-[var(--text-secondary)]">
                    Nonaktif secara bawaan. API key sendiri hanya dipakai saat diminta dan tidak
                    disimpan dalam cadangan data lokal.
                  </p>
                </article>
              </RevealBlock>

              <RevealBlock delay={0.12}>
                <article className="h-full rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--stage-tint-teal)] text-[var(--text-accent-teal)]">
                    <Archive className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[19px] font-semibold leading-[26px]">
                    Tanpa Akun &amp; Cadangan Lokal
                  </h3>
                  <p className="mt-2 text-[15px] leading-[24px] text-[var(--text-secondary)]">
                    Tanpa email, nomor HP, atau iklan. Ekspor cadangan lokal maupun laporan PDF,
                    XLSX, dan CSV kapan saja.
                  </p>
                </article>
              </RevealBlock>
            </div>

            {/* Cara pasang 3 langkah */}
            <div className="mt-14">
              <RevealBlock className="mb-6 max-w-[620px]">
                <h2 className="text-[24px] font-bold leading-[32px] tracking-[-0.015em] sm:text-[32px] sm:leading-[40px]">
                  Pasang APK dalam 3 langkah
                </h2>
                <p className="mt-2 text-[16px] leading-[26px] text-[var(--text-secondary)]">
                  Unduh langsung dari GitHub Releases resmi tanpa perantara.
                </p>
              </RevealBlock>

              <div className="grid gap-4 md:grid-cols-3 md:gap-5">
                {[
                  {
                    num: '1',
                    title: 'Unduh APK',
                    desc: `Ambil ${RELEASE_CONFIG.apkFileName} (${RELEASE_CONFIG.sizeMb}).`,
                  },
                  {
                    num: '2',
                    title: 'Izinkan pemasangan',
                    desc: 'Buka berkas APK, lalu izinkan pemasangan dari sumber tersebut bila diminta Android.',
                  },
                  {
                    num: '3',
                    title: 'Timpa versi lama',
                    desc: 'Pasang menimpa versi sebelumnya tanpa menghapus agar catatan tetap aman.',
                  },
                ].map((step) => (
                  <div
                    key={step.num}
                    className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-6"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[14px] font-bold text-[var(--text-accent-teal)] tabular-nums-artha">
                      {step.num}
                    </span>
                    <h3 className="mt-3 text-[19px] font-semibold leading-[26px]">{step.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-[24px] text-[var(--text-secondary)]">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div
                role="note"
                className="mt-5 flex items-start gap-3 rounded-[24px] border border-[var(--warning-border)] bg-[var(--warning-bg)] p-5 text-[15px] leading-[24px] text-[var(--text-primary)]"
              >
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <strong>Penting sebelum memperbarui ke {RELEASE_CONFIG.version}:</strong> Ekspor{' '}
                  <strong>cadangan data lokal</strong> lewat menu Pengaturan. Jangan hapus aplikasi
                  lama agar riwayat tetap utuh ({RELEASE_CONFIG.dbVersion} kompatibel dengan
                  cadangan sebelumnya).
                </div>
              </div>
            </div>

            {/* CTA akhir */}
            <RevealBlock className="mt-12 rounded-[32px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-6 py-10 text-center sm:px-10">
              <h2 className="text-[24px] font-bold leading-[32px] sm:text-[32px] sm:leading-[40px]">
                Mulai catat keuangan harianmu
              </h2>
              <p className="mx-auto mt-2.5 max-w-[480px] text-[16px] leading-[26px] text-[var(--text-secondary)]">
                Gratis, offline penuh, nyaman di mode Warm Retro maupun Pine Night.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={RELEASE_CONFIG.apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-6 text-[15px] font-semibold text-[var(--bg-canvas)] no-underline whitespace-nowrap"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Unduh APK {RELEASE_CONFIG.displayVersion}</span>
                </a>
                <a
                  href={RELEASE_CONFIG.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 text-[15px] font-semibold text-[var(--text-primary)] no-underline whitespace-nowrap"
                >
                  <span>Catatan Rilis</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </RevealBlock>
          </div>
        </section>
      </main>

      {/* Footer tipis + Verifikasi SHA-256 */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-10">
        <div className="container-artha flex flex-col gap-6">
          <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[var(--text-accent-teal)]">
                  Verifikasi Integritas APK ({RELEASE_CONFIG.apkFileName})
                </p>
                <p className="mt-1 break-all font-mono text-[13px] leading-[20px] text-[var(--text-primary)]">
                  SHA-256: <span data-testid="sha256-value">{RELEASE_CONFIG.sha256}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopySha}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--text-accent-teal)]" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{copyState === 'failed' ? 'Gagal menyalin' : 'Salin SHA-256'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="inline-flex items-center gap-2.5">
              <img
                src={logoSrc}
                alt="Logo Artha"
                width={28}
                height={28}
                className="h-7 w-7 rounded-md object-contain"
              />
              <span className="font-bold">Artha</span>
              <span className="text-[14px] text-[var(--text-secondary)]">
                - Pencatat keuangan harian Android ({RELEASE_CONFIG.version})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-[14px] font-semibold">
              <a
                href={RELEASE_CONFIG.releasesPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
              >
                GitHub Releases
              </a>
              <a
                href={RELEASE_CONFIG.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
              >
                Catatan Rilis {RELEASE_CONFIG.displayVersion}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
