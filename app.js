(function () {
  'use strict';

  var THEME_STORAGE_KEY = 'artha-theme';
  var RELEASES_API_URL = 'https://api.github.com/repos/hahahagi/artha-releases/releases/latest';

  var SCREENS = {
    dashboard: {
      file: '01-dashboard',
      label: 'Dashboard',
      tint: 'teal',
      index: 'Layar 01 / 06',
      title: 'Ringkasan Kondisi Harian',
      desc: 'Semua posisi saldo utama, total pemasukan, dan total pengeluaran bulan berjalan tampil langsung di satu layar pembuka. Kamu juga bisa memantau ringkasan aktivitas terbaru tanpa harus berpindah menu.'
    },
    transactions: {
      file: '02-transactions',
      label: 'Transaksi',
      tint: 'coral',
      index: 'Layar 02 / 06',
      title: 'Riwayat Arus Uang Rapi',
      desc: 'Setiap catatan masuk dan keluar dikelompokkan urut per hari lengkap dengan kategori serta dompet sumbernya. Tersedia penyaring cepat untuk menelusuri histori pengeluaran di periode tertentu.'
    },
    budget: {
      file: '03-budget',
      label: 'Budget',
      tint: 'mustard',
      index: 'Layar 03 / 06',
      title: 'Batas Belanja per Kategori',
      desc: 'Atur pagu anggaran bulanan untuk kebutuhan makan, transportasi, hingga hiburan dengan indikator capaian yang jelas. Warna bilah otomatis memberi tanda saat pemakaian mulai mendekati batas.'
    },
    wallets: {
      file: '04-wallets',
      label: 'Dompet',
      tint: 'teal',
      index: 'Layar 04 / 06',
      title: 'Pantauan Kantong Tunai & Rekening',
      desc: 'Lihat daftar seluruh kantong penyimpanan dana—mulai dari uang tunai, rekening bank, sampai dompet digital—beserta saldonya masing-masing. Pindah dana antar kantong tercatat rapi dengan jejak yang jelas.'
    },
    input: {
      file: '05-input',
      label: 'Catat',
      tint: 'coral',
      index: 'Layar 05 / 06',
      title: 'Layar Input Cepat & Ringkas',
      desc: 'Pilih jenis transaksi, masukkan nominal Rupiah lewat papan angka besar, lalu tentukan kategori dan dompetnya. Formulir dirancang ringkas agar pencatatan harian terasa ringan dilakukan kapan saja.'
    },
    debts: {
      file: '06-debts',
      label: 'Utang',
      tint: 'mustard',
      index: 'Layar 06 / 06',
      badge: 'Baru di v1.1',
      title: 'Daftar Cicilan & Pinjaman Aktif',
      desc: 'Lihat daftar cicilan aktif dan pinjaman teman lengkap dengan sisa tagihan masing-masing dalam satu layar. Setiap catatan juga menampilkan bilah progres pelunasan beserta jumlah angsuran yang sudah masuk.'
    }
  };

  var currentScreen = 'dashboard';
  var stageSwapToken = 0;

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function ensureIndicator(track) {
    var indicator = track.querySelector(':scope > .pill-indicator');
    if (!indicator) {
      indicator = document.createElement('span');
      indicator.className = 'pill-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      track.insertBefore(indicator, track.firstChild);
    }
    return indicator;
  }

  function positionIndicator(track, activeSelector, animate) {
    if (!track) return;
    var activeBtn = track.querySelector(activeSelector);
    if (!activeBtn || activeBtn.offsetWidth === 0) return;

    var indicator = ensureIndicator(track);
    var shouldAnimate = animate && track.classList.contains('has-indicator') && !prefersReducedMotion();

    if (!shouldAnimate) {
      indicator.classList.remove('is-ready');
    } else {
      indicator.classList.add('is-ready');
    }

    indicator.style.top = activeBtn.offsetTop + 'px';
    indicator.style.height = activeBtn.offsetHeight + 'px';
    indicator.style.width = activeBtn.offsetWidth + 'px';
    indicator.style.transform = 'translate3d(' + activeBtn.offsetLeft + 'px, 0, 0)';
    track.classList.add('has-indicator');

    if (!shouldAnimate && !prefersReducedMotion()) {
      window.requestAnimationFrame(function () {
        indicator.classList.add('is-ready');
      });
    }
  }

  function updateAllIndicators(animate) {
    document.querySelectorAll('.theme-pill').forEach(function (pill) {
      positionIndicator(pill, '[data-theme-option][aria-pressed="true"]', animate);
    });
    var stageTabs = document.querySelector('.stage-tabs');
    if (stageTabs) {
      positionIndicator(stageTabs, '.stage-tab[aria-selected="true"]', animate);
    }
  }

  function replayStageAnim(el) {
    if (!el) return;
    el.classList.remove('stage-swap-anim');
    void el.offsetWidth;
    el.classList.add('stage-swap-anim');
  }

  function getStoredTheme() {
    try {
      var saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' || saved === 'light' ? saved : null;
    } catch (_) {
      return null;
    }
  }

  function getSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function getActiveTheme() {
    var attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') {
      return attr;
    }
    return getStoredTheme() || getSystemTheme();
  }

  function applyTheme(theme, persist, animate) {
    var prevTheme = getActiveTheme();
    var normalized = theme === 'dark' ? 'dark' : 'light';
    var themeChanged = normalized !== prevTheme;
    document.documentElement.setAttribute('data-theme', normalized);

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, normalized);
      } catch (_) {
        // Abaikan jika penyimpanan lokal dibatasi browser.
      }
    }

    var logoSrc = normalized === 'dark' ? 'assets/splash_mark_dark.png' : 'assets/splash_mark.png';
    document.querySelectorAll('[data-theme-logo]').forEach(function (img) {
      if (img.getAttribute('src') !== logoSrc) {
        img.setAttribute('src', logoSrc);
      }
    });

    var heroImg = document.getElementById('hero-screenshot');
    if (heroImg) {
      var heroSrc = 'screenshots/01-dashboard-' + normalized + '.jpg';
      if (heroImg.getAttribute('src') !== heroSrc) {
        heroImg.setAttribute('src', heroSrc);
      }
    }

    document.querySelectorAll('[data-theme-option]').forEach(function (btn) {
      var isSelected = btn.getAttribute('data-theme-option') === normalized;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    var mobileToggle = document.getElementById('mobile-theme-toggle');
    if (mobileToggle) {
      var isDark = normalized === 'dark';
      mobileToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      mobileToggle.setAttribute(
        'aria-label',
        isDark ? 'Beralih ke tema Warm Retro (terang)' : 'Beralih ke tema Pine Night (gelap)'
      );
    }

    updateStageScreen(currentScreen, normalized, Boolean(animate && themeChanged));
    updateAllIndicators(Boolean(animate && themeChanged));
  }

  function updateStageScreen(screenKey, theme, animate) {
    var screen = SCREENS[screenKey] || SCREENS.dashboard;
    currentScreen = screenKey in SCREENS ? screenKey : 'dashboard';
    var activeTheme = theme || getActiveTheme();
    var themeName = activeTheme === 'dark' ? 'Pine Night' : 'Warm Retro';
    var shouldAnimate = Boolean(animate && !prefersReducedMotion());

    var stageCard = document.getElementById('stage-card');
    if (stageCard) {
      stageCard.setAttribute('data-tint', screen.tint);
    }

    var stageImg = document.getElementById('stage-screenshot');
    if (stageImg) {
      var nextSrc = 'screenshots/' + screen.file + '-' + activeTheme + '.jpg';
      var srcChanged = stageImg.getAttribute('src') !== nextSrc;
      stageImg.setAttribute('alt', 'Pratinjau layar ' + screen.label + ' Artha mode ' + themeName);

      if (srcChanged) {
        if (shouldAnimate) {
          var token = ++stageSwapToken;
          var done = false;
          var finishSwap = function () {
            if (done || token !== stageSwapToken) return;
            done = true;
            stageImg.onload = null;
            stageImg.onerror = null;
            stageImg.classList.remove('is-swapping');
            replayStageAnim(stageImg);
          };

          stageImg.classList.remove('stage-swap-anim');
          stageImg.classList.add('is-swapping');
          stageImg.onload = finishSwap;
          stageImg.onerror = finishSwap;
          stageImg.setAttribute('src', nextSrc);

          if (stageImg.complete && stageImg.naturalWidth > 0) {
            finishSwap();
          }
        } else {
          stageSwapToken++;
          stageImg.onload = null;
          stageImg.onerror = null;
          stageImg.classList.remove('is-swapping', 'stage-swap-anim');
          stageImg.setAttribute('src', nextSrc);
        }
      }
    }

    var indexEl = document.getElementById('stage-screen-index');
    var badgeEl = document.getElementById('stage-screen-badge');
    var titleEl = document.getElementById('stage-screen-title');
    var descEl = document.getElementById('stage-screen-desc');
    var panelEl = document.getElementById('stage-panel');
    var copyEl = document.querySelector('.stage-copy');

    if (indexEl) indexEl.textContent = screen.index;
    if (badgeEl) {
      if (screen.badge) {
        badgeEl.textContent = screen.badge;
        badgeEl.hidden = false;
      } else {
        badgeEl.hidden = true;
      }
    }
    if (titleEl) titleEl.textContent = screen.title;
    if (descEl) descEl.textContent = screen.desc;
    if (panelEl) panelEl.setAttribute('aria-labelledby', 'tab-' + currentScreen);
    if (shouldAnimate) replayStageAnim(copyEl);

    document.querySelectorAll('.stage-tab[data-screen]').forEach(function (tab) {
      var selected = tab.getAttribute('data-screen') === currentScreen;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.setAttribute('tabindex', selected ? '0' : '-1');
    });

    var stageTabs = document.querySelector('.stage-tabs');
    if (stageTabs) {
      positionIndicator(stageTabs, '.stage-tab[aria-selected="true"]', shouldAnimate);
    }
  }

  function initThemeControls() {
    applyTheme(getStoredTheme() || getSystemTheme(), false, false);

    document.querySelectorAll('[data-theme-option]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-theme-option');
        applyTheme(next, true, true);
      });
    });

    var mobileToggle = document.getElementById('mobile-theme-toggle');
    if (mobileToggle) {
      mobileToggle.addEventListener('click', function () {
        var next = getActiveTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next, true, true);
      });
    }

    if (window.matchMedia) {
      var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      var handleSystemChange = function (event) {
        if (!getStoredTheme()) {
          applyTheme(event.matches ? 'dark' : 'light', false, true);
        }
      };
      if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', handleSystemChange);
      } else if (typeof mediaQuery.addListener === 'function') {
        mediaQuery.addListener(handleSystemChange);
      }
    }
  }

  function scrollTabIntoView(tab, animate) {
    if (!tab) return;
    var track = tab.parentElement;
    if (!track || track.scrollWidth <= track.clientWidth) return;

    var maxScroll = track.scrollWidth - track.clientWidth;
    var targetLeft = Math.max(0, Math.min(maxScroll, tab.offsetLeft - (track.clientWidth - tab.offsetWidth) / 2));
    var behavior = animate && !prefersReducedMotion() ? 'smooth' : 'auto';

    if (typeof track.scrollTo === 'function') {
      track.scrollTo({ left: targetLeft, behavior: behavior });
    } else {
      track.scrollLeft = targetLeft;
    }
  }

  function ensureActiveTabVisible() {
    var stageTabs = document.querySelector('.stage-tabs');
    if (!stageTabs || stageTabs.scrollWidth <= stageTabs.clientWidth) return;
    var activeTab = stageTabs.querySelector('.stage-tab[aria-selected="true"]');
    if (!activeTab) return;

    var tabLeft = activeTab.offsetLeft;
    var tabRight = tabLeft + activeTab.offsetWidth;
    var viewLeft = stageTabs.scrollLeft;
    var viewRight = viewLeft + stageTabs.clientWidth;

    if (tabLeft < viewLeft || tabRight > viewRight) {
      scrollTabIntoView(activeTab, false);
    }
  }

  function initStageTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.stage-tab[data-screen]'));
    if (!tabs.length) return;

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-screen');
        updateStageScreen(key, null, key !== currentScreen);
        scrollTabIntoView(tab, true);
      });

      tab.addEventListener('keydown', function (event) {
        var targetIdx = null;
        if (event.key === 'ArrowRight') {
          targetIdx = (idx + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft') {
          targetIdx = (idx - 1 + tabs.length) % tabs.length;
        }
        if (targetIdx !== null) {
          event.preventDefault();
          var targetTab = tabs[targetIdx];
          targetTab.focus();
          var nextKey = targetTab.getAttribute('data-screen');
          updateStageScreen(nextKey, null, nextKey !== currentScreen);
          scrollTabIntoView(targetTab, true);
        }
      });
    });
  }

  function initIndicatorRecalc() {
    var resizeRaf = null;
    window.addEventListener('resize', function () {
      if (resizeRaf !== null) return;
      resizeRaf = window.requestAnimationFrame(function () {
        resizeRaf = null;
        updateAllIndicators(false);
        ensureActiveTabVisible();
      });
    });

    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(function () {
        updateAllIndicators(false);
        ensureActiveTabVisible();
      });
    }
  }

  function initScrollReveal() {
    if (prefersReducedMotion() || typeof IntersectionObserver !== 'function') return;

    var singleSelectors = [
      '#tampilan .section-header',
      '#stage-card',
      '#keunggulan .section-header',
      '#privasi > .container > .section-header',
      '#pasang .section-header',
      '.warning-box',
      '.cta-box'
    ];
    var staggerSelectors = [
      '.features-grid .feature-card',
      '.pillars-grid .pillar-card',
      '.steps-grid .step-card'
    ];

    var targets = [];
    singleSelectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        el.setAttribute('data-reveal', '');
        targets.push(el);
      });
    });

    staggerSelectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el, idx) {
        el.setAttribute('data-reveal', '');
        el.style.setProperty('--reveal-delay', (idx * 60) + 'ms');
        targets.push(el);
      });
    });

    if (!targets.length) return;

    var markDone = function (el) {
      el.classList.add('reveal-done');
    };

    var revealElement = function (el) {
      if (el.classList.contains('is-visible')) return;
      el.classList.add('is-visible');

      var fallbackId = window.setTimeout(function () {
        markDone(el);
      }, 560);

      el.addEventListener('transitionend', function onEnd(event) {
        if (event.target !== el || event.propertyName !== 'opacity') return;
        window.clearTimeout(fallbackId);
        el.removeEventListener('transitionend', onEnd);
        markDone(el);
      });
    };

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          revealElement(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.bottom <= 0) {
        el.classList.add('is-visible', 'reveal-done');
      } else {
        observer.observe(el);
      }
    });
  }

  function fetchLatestRelease() {
    if (typeof window.fetch !== 'function') return;

    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timeoutId = controller
      ? window.setTimeout(function () { controller.abort(); }, 4500)
      : null;

    fetch(RELEASES_API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller ? controller.signal : undefined
    })
      .then(function (response) {
        if (!response.ok) return null;
        return response.json();
      })
      .then(function (release) {
        if (!release || typeof release !== 'object') return;

        if (typeof release.tag_name === 'string' && release.tag_name.trim()) {
          var version = release.tag_name.trim();
          document.querySelectorAll('.apk-version').forEach(function (el) {
            el.textContent = version;
          });
        }

        if (Array.isArray(release.assets)) {
          var apkAsset = release.assets.find(function (asset) {
            return (
              asset &&
              typeof asset.name === 'string' &&
              asset.name.toLowerCase().endsWith('.apk') &&
              typeof asset.browser_download_url === 'string' &&
              asset.browser_download_url.indexOf('https://') === 0
            );
          });

          if (apkAsset) {
            document.querySelectorAll('a[data-apk-link]').forEach(function (link) {
              link.setAttribute('href', apkAsset.browser_download_url);
            });
          }
        }
      })
      .catch(function () {
        // Pertahankan tautan fallback tanpa menampilkan pesan error di UI.
      })
      .finally(function () {
        if (timeoutId !== null) {
          window.clearTimeout(timeoutId);
        }
      });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.classList.add('js-ready');
    initThemeControls();
    initStageTabs();
    initIndicatorRecalc();
    initScrollReveal();
    fetchLatestRelease();
  });
})();
