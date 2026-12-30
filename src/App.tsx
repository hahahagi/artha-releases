import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  AlertTriangle,
  Archive,
  BellRing,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  Moon,
  ShieldBan,
  Smartphone,
  Sparkles,
  Sun,
  Wallet,
} from 'lucide-react';
import { RevealBlock, SmoothTabPanel } from './components/motion';
import { PhoneStage } from './components/PhoneStage';
import { useTheme } from './context/ThemeContext';
import { RELEASE_CONFIG } from './data/releaseConfig';
import { STAGE_TABS } from './data/stageTabs';
import type { StageTabId } from './data/stageTabs';
import {
  DEMO_NOTIFICATIONS,
  evaluateDemoNotification,
} from './domain/notificationDemoEvaluator';
import type { DemoNotificationId } from './domain/notificationDemoEvaluator';

const FEATURES = [
  {
    id: 'hybrid',
    tag: '01 • Lokal',
    title: 'Deteksi Notifikasi Hybrid',
    description:
      'Preset bank dan pilihan aplikasi sendiri. Promo disaring otomatis, kode OTP selalu diblokir di perangkat.',
    bg: 'var(--coral-bg)',
    ink: 'var(--coral-ink)',
    icon: BellRing,
  },
  {
    id: 'insight',
    tag: '02 • Insight',
    title: 'Hemat, Mepet, Boros',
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
        {/* Bagian 1: Hero ringkas rata tengah */}
        <section className="pt-10 pb-8 md:pt-14 md:pb-10" aria-labelledby="hero-title">
          <div className="container-artha">
            <div className="mx-auto max-w-[700px] text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--text-primary)]">
                <span>Artha {RELEASE_CONFIG.versionLabel}</span>
                <span aria-hidden="true">&bull;</span>
                <span>Gratis &amp; Offline</span>
              </span>

              <h1
                id="hero-title"
                className="mt-4 text-[32px] font-bold leading-[40px] tracking-[-0.02em] sm:text-[42px] sm:leading-[50px] lg:text-[48px] lg:leading-[56px]"
              >
                Catat uang harian lebih tenang, langsung di HP.
              </h1>

              <p className="mx-auto mt-3 max-w-[540px] text-[16px] leading-[26px] text-[var(--text-secondary)]">
                Arus kas, budget, dan dompet Android tanpa internet atau iklan. Semua catatan
                tersimpan rapi di perangkatmu.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={RELEASE_CONFIG.apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-6 text-[15px] font-semibold text-[var(--bg-canvas)] no-underline whitespace-nowrap transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Unduh APK {RELEASE_CONFIG.versionLabel}</span>
                </a>
                <a
                  href="#tampilan"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 text-[15px] font-semibold text-[var(--text-primary)] no-underline whitespace-nowrap transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  Lihat Tampilan
                </a>
              </div>

              <p className="mt-3 text-[13px] font-medium leading-[20px] text-[var(--text-secondary)]">
                Khusus Android &bull; Gratis &bull; Tanpa akun
              </p>
            </div>
          </div>
        </section>

        {/* Bagian 2: Panggung interaktif sejajar vertikal (1 PhoneStage saja) */}
        <section className="pb-12 md:pb-16" aria-labelledby="stage-heading">
          <div className="container-artha">
            <div
              id="tampilan"
              className="scroll-mt-24 rounded-[32px] border border-[var(--border-subtle)] bg-[var(--stage-tint-teal)] p-5 sm:p-8 lg:p-10"
            >
              <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
                {/* Kolom kiri: panel Jelajahi layar Artha */}
                <div className="min-w-0">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h2
                      id="stage-heading"
                      className="text-[20px] font-bold leading-[28px] text-[var(--text-primary)] sm:text-[24px] sm:leading-[32px]"
                    >
                      Jelajahi layar Artha
                    </h2>
                    <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[12px] font-bold text-[var(--text-accent-teal)] tabular-nums-artha">
                      {currentTabMeta.indexLabel}
                    </span>
                  </div>

                  {/* 7 pil tab: strip horizontal di mobile, wrap rapi di desktop */}
                  <div
                    role="tablist"
                    aria-label="Tujuh layar Artha"
                    className="mb-5 flex max-w-full items-center gap-2 overflow-x-auto pb-1 scrollbar-hidden sm:flex-wrap sm:overflow-visible sm:pb-0"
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
                            'min-h-11 shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors',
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

                  {/* Ringkasan tab aktif + widget simulasi mini khusus Notifikasi */}
                  <div
                    id="stage-active-panel"
                    role="tabpanel"
                    aria-labelledby={`stage-tab-${currentTabMeta.id}`}
                  >
                    <SmoothTabPanel
                      panelKey={currentTabMeta.id}
                      className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[20px] font-bold leading-[28px]">
                          {currentTabMeta.title}
                        </h3>
                        {currentTabMeta.badge && (
                          <span className="rounded-full border border-[var(--warning-border)] bg-[var(--warning-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)]">
                            {currentTabMeta.badge}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-[15px] leading-[24px] text-[var(--text-secondary)]">
                        {currentTabMeta.description}
                      </p>

                      {activeTab !== 'notifications' ? (
                        <>
                          <ul className="mt-4 space-y-2.5 pl-0 text-[14px] leading-[21px] text-[var(--text-primary)]">
                            {currentTabMeta.highlights.map((point) => (
                              <li key={point} className="flex items-start gap-2.5 list-none">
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
                            onClick={() => setActiveTab('notifications')}
                            className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
                          >
                            <BellRing className="h-4 w-4" aria-hidden="true" />
                            <span>Coba Simulasi Notifikasi</span>
                          </button>
                        </>
                      ) : (
                        <div className="mt-4 space-y-3" aria-live="polite">
                          <button
                            type="button"
                            role="switch"
                            aria-checked={filterPromo}
                            aria-label="Saring notifikasi promo"
                            onClick={() => setFilterPromo((prev) => !prev)}
                            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3 text-left transition-colors hover:border-[var(--text-secondary)]"
                          >
                            <span className="text-[14px] font-semibold text-[var(--text-primary)]">
                              Saring notifikasi promo
                            </span>
                            <span
                              className={[
                                'rounded-full px-3 py-1 text-[12px] font-bold',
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
                              const sampleResult = evaluateDemoNotification(sample, {
                                filterPromo,
                              });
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
                                    {sample.label}
                                  </p>
                                  <p className="mt-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                                    {sampleResult.badge}
                                  </p>
                                </button>
                              );
                            })}
                          </div>

                          <div
                            data-testid="notification-verdict"
                            className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                          >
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

                {/* Kolom kanan: 1 bingkai HP sejajar vertikal */}
                <div className="flex items-center justify-center">
                  <PhoneStage
                    activeTab={currentTabMeta}
                    theme={theme}
                    logoSrc={logoSrc}
                    onTabChange={setActiveTab}
                    filterPromo={filterPromo}
                    onToggleFilterPromo={() => setFilterPromo((prev) => !prev)}
                    selectedNotificationId={selectedNotificationId}
                    onSelectNotification={setSelectedNotificationId}
                  />
                </div>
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
                Tiga keunggulan utama di {RELEASE_CONFIG.versionLabel}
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
                    Hanya untuk memilih bank atau e-wallet yang dipantau. Kode OTP selalu diblokir
                    di perangkat dan tidak pernah masuk antrean.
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
                    desc: `Ambil berkas pemasang Artha ${RELEASE_CONFIG.versionLabel} lewat tombol Unduh di halaman ini.`,
                  },
                  {
                    num: '2',
                    title: 'Izinkan pemasangan',
                    desc: 'Buka berkas, lalu izinkan pemasangan dari sumber tersebut bila diminta Android.',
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
                  <strong>Penting sebelum memperbarui ke {RELEASE_CONFIG.versionLabel}:</strong>{' '}
                  Ekspor <strong>cadangan data lokal</strong> lewat menu Pengaturan. Jangan hapus
                  aplikasi lama agar riwayat tetap utuh. Cadangan dari versi sebelumnya tetap bisa
                  dipulihkan.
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
                  <span>Unduh APK {RELEASE_CONFIG.versionLabel}</span>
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

      {/* Footer ringkas */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-8">
        <div className="container-artha flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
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
              &bull; Pencatat keuangan harian Android ({RELEASE_CONFIG.versionLabel})
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[14px] font-semibold">
            <a
              href={RELEASE_CONFIG.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
            >
              Catatan Rilis
            </a>
            <a
              href={`${RELEASE_CONFIG.repoUrl}/releases`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
            >
              GitHub Releases
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
