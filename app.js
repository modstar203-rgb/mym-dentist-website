/* MYM DENTIST — Bilingual Portal + Live GitHub Releases Integration */

(function () {
  'use strict';

  const REPO = 'modstar203-rgb/mym-dentist-updates';
  const API_URL = `https://api.github.com/repos/${REPO}/releases?per_page=8`;
  const CACHE_KEY = 'mym_releases_cache_v1';
  const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
  const SUPPORT_EMAIL = 'support@mym-company.com';

  const FALLBACK_URLS = {
    windows: `https://github.com/${REPO}/releases/latest/download/MYM-DENTIST-Setup.exe`,
    android: `https://github.com/${REPO}/releases/latest/download/MYM-DENTIST-Android.apk`,
  };

  const I18N = {
    ar: {
      pageTitle: 'MYM DENTIST — نظام إدارة عيادات الأسنان',
      brandSub: 'إدارة عيادات الأسنان',
      navFeatures: 'المميزات',
      navDownload: 'التحميل',
      navInstall: 'التثبيت',
      navSupport: 'الدعم',
      heroEyebrow: 'الإصدار الرسمي',
      heroTitle: 'إدارة عيادة الأسنان بأناقة وسلاسة',
      heroDesc: 'نظام متكامل لنظامَي Windows وAndroid — يعمل بدون إنترنت وبمزامنة آمنة.',
      heroCtaPrimary: 'تحميل أحدث إصدار',
      heroCtaSecondary: 'المميزات',
      metaPlatforms: 'المنصات',
      metaOffline: 'بدون إنترنت',
      metaLangs: 'ثنائي اللغة',
      visualCaption: 'النسخة الرسمية للعيادات',
      downloadsTitle: 'التحميل',
      downloadsSubtitle: 'محدّث تلقائياً لآخر إصدار رسمي.',
      recommendedBadge: 'موصى لجهازك',
      winTitle: 'Windows',
      winBtn: 'تحميل للكمبيوتر',
      andTitle: 'Android',
      andBtn: 'تحميل للموبايل',
      copySha: 'نسخ SHA-256',
      shaUnavailable: 'البصمة غير متوفرة حالياً',
      notesTitle: 'ما الجديد',
      notesLoading: 'جاري التحميل...',
      notesEmpty: 'تحسينات في الأداء والاستقرار.',
      qrTitle: 'امسح للتحميل على Android',
      archiveTitle: 'الإصدارات السابقة',
      archiveEmpty: 'لا توجد إصدارات سابقة حالياً.',
      apiFallback: 'روابط التحميل المباشرة فعّالة دائماً.',
      featuresTitle: 'كل ما تحتاجه العيادة',
      feat1Title: 'مخطط الأسنان',
      feat1Desc: 'تسجيل الحالات والعلاجات بصرياً مع تسعير فوري.',
      feat2Title: 'المرضى والمواعيد',
      feat2Desc: 'ملفات منظمة وجدولة للأطباء والكراسي.',
      feat3Title: 'المحاسبة بعملتين',
      feat3Desc: 'فواتير ودفعات بدعم USD وSYP.',
      feat4Title: 'مزامنة آمنة',
      feat4Desc: 'عمل بدون إنترنت مع LAN وGoogle Drive.',
      feat5Title: 'تذكيرات واتساب',
      feat5Desc: 'مواعيد وكشوفات حساب بضغطة زر.',
      feat6Title: 'حماية وصلاحيات',
      feat6Desc: 'تشفير كامل، رمز PIN، وأدوار للطاقم.',
      installTitle: 'التثبيت',
      installWinTitle: 'Windows',
      installWin1: 'حمّل ملف <code>Setup.exe</code>.',
      installWin2: 'شغّل المثبّت واتّبع الخطوات.',
      installWin3: 'افتح التطبيق وابدأ العمل.',
      installAndTitle: 'Android',
      installAnd1: 'حمّل ملف <code>APK</code> أو امسح رمز QR.',
      installAnd2: 'اسمح بالتثبيت من هذا المصدر عند الطلب.',
      installAnd3: 'اضغط تثبيت وافتح التطبيق.',
      supportTitle: 'الدعم الفني',
      supportDesc: 'تواصل معنا عبر البريد الرسمي.',
      copyEmail: 'نسخ البريد',
      footerCopy: '© 2027 MYM DENTIST',
      copiedEmail: 'تم نسخ البريد',
      copiedSha: 'تم نسخ SHA-256',
      copyFailed: 'تعذّر النسخ',
      langToggleLabel: 'EN',
      downloadCountSuffix: 'إصدار',
      publishedLabel: 'النشر',
      dlWinShort: 'Windows Setup',
      dlAndShort: 'Android APK',
    },
    en: {
      pageTitle: 'MYM DENTIST — Dental Clinic Management',
      brandSub: 'Dental Clinic Management',
      navFeatures: 'Features',
      navDownload: 'Download',
      navInstall: 'Install',
      navSupport: 'Support',
      heroEyebrow: 'Official Release',
      heroTitle: 'Dental clinic management, refined.',
      heroDesc: 'Built for Windows and Android — offline-first with encrypted sync.',
      heroCtaPrimary: 'Download Latest',
      heroCtaSecondary: 'Features',
      metaPlatforms: 'Platforms',
      metaOffline: 'Offline-First',
      metaLangs: 'Bilingual',
      visualCaption: 'Official clinic edition',
      downloadsTitle: 'Downloads',
      downloadsSubtitle: 'Always synced with the latest release.',
      recommendedBadge: 'Recommended',
      winTitle: 'Windows',
      winBtn: 'Download for PC',
      andTitle: 'Android',
      andBtn: 'Download APK',
      copySha: 'Copy SHA-256',
      shaUnavailable: 'Checksum unavailable',
      notesTitle: "What's new",
      notesLoading: 'Loading...',
      notesEmpty: 'Performance and stability improvements.',
      qrTitle: 'Scan for Android APK',
      archiveTitle: 'Previous Releases',
      archiveEmpty: 'No previous releases yet.',
      apiFallback: 'Direct download links are always active.',
      featuresTitle: 'Everything your clinic needs',
      feat1Title: 'Odontogram',
      feat1Desc: 'Visual charting with instant treatment pricing.',
      feat2Title: 'Patients & Schedule',
      feat2Desc: 'Organized records across doctors and chairs.',
      feat3Title: 'Dual Currency',
      feat3Desc: 'Invoices and payments in USD & SYP.',
      feat4Title: 'Encrypted Sync',
      feat4Desc: 'Offline-first with LAN & Google Drive.',
      feat5Title: 'WhatsApp Reminders',
      feat5Desc: 'Reminders and statements in one tap.',
      feat6Title: 'Security & Roles',
      feat6Desc: 'Encryption, PIN lock, and staff access.',
      installTitle: 'Quick Setup',
      installWinTitle: 'Windows',
      installWin1: 'Download the <code>Setup.exe</code> file.',
      installWin2: 'Run the installer and follow the steps.',
      installWin3: 'Open the app to start.',
      installAndTitle: 'Android',
      installAnd1: 'Download the <code>APK</code> or scan QR.',
      installAnd2: 'Allow installs from this source.',
      installAnd3: 'Tap Install and open.',
      supportTitle: 'Support',
      supportDesc: 'Reach us via our official email.',
      copyEmail: 'Copy Email',
      footerCopy: '© 2027 MYM DENTIST',
      copiedEmail: 'Email copied',
      copiedSha: 'SHA-256 copied',
      copyFailed: 'Copy failed',
      langToggleLabel: 'عربي',
      downloadCountSuffix: 'releases',
      publishedLabel: 'Published',
      dlWinShort: 'Windows Setup',
      dlAndShort: 'Android APK',
    },
  };

  let currentLang = document.documentElement.lang === 'en' ? 'en' : 'ar';
  let latestReleasesData = null;

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';
    const dict = I18N[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.pageTitle;

    const langLabel = document.getElementById('lang-label');
    if (langLabel) langLabel.textContent = dict.langToggleLabel;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        if (dict[key].includes('<')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    if (latestReleasesData) {
      renderReleases(latestReleasesData);
    }

    try {
      localStorage.setItem('mym_lang', currentLang);
    } catch (e) {}
  }

  function toggleTheme() {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('mym_theme', next);
    } catch (e) {}
  }

  function detectPlatform() {
    const ua = (navigator.userAgent || '').toLowerCase();
    const isAndroid = ua.includes('android');
    const isWindows = ua.includes('windows') && !isAndroid;

    const winCard = document.getElementById('card-windows');
    const andCard = document.getElementById('card-android');
    const winTag = document.getElementById('win-recommended');
    const andTag = document.getElementById('and-recommended');

    if (isAndroid) {
      andCard?.classList.add('is-recommended');
      if (andTag) andTag.hidden = false;
    } else if (isWindows) {
      winCard?.classList.add('is-recommended');
      if (winTag) winTag.hidden = false;
    }
  }

  function formatBytes(bytes) {
    if (!bytes || typeof bytes !== 'number') return '—';
    const mb = bytes / (1024 * 1024);
    if (mb >= 1) return `${mb.toFixed(mb >= 100 ? 0 : 1)} MB`;
    return `${Math.round(bytes / 1024)} KB`;
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '—';
    return new Intl.DateTimeFormat(currentLang === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderMarkdownLite(md) {
    const clean = (md || '').trim();
    if (!clean || /^automated build from main/i.test(clean)) {
      return `<p class="muted">${escapeHtml(I18N[currentLang].notesEmpty)}</p>`;
    }

    const lines = clean.replace(/\r\n/g, '\n').split('\n');
    const out = [];
    let inList = false;

    const closeList = () => {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
    };

    const formatInline = (str) =>
      escapeHtml(str)
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        closeList();
        continue;
      }
      if (/^#{1,4}\s+/.test(line)) {
        closeList();
        const title = line.replace(/^#{1,4}\s+/, '');
        out.push(`<h4>${formatInline(title)}</h4>`);
      } else if (/^[-*•]\s+/.test(line)) {
        if (!inList) {
          out.push('<ul>');
          inList = true;
        }
        out.push(`<li>${formatInline(line.replace(/^[-*•]\s+/, ''))}</li>`);
      } else {
        closeList();
        out.push(`<p>${formatInline(line)}</p>`);
      }
    }
    closeList();

    return out.join('');
  }

  function findAsset(assets, matcher) {
    if (!Array.isArray(assets)) return null;
    return assets.find((a) => matcher.test(a.name || '')) || null;
  }

  function extractDigest(asset) {
    if (!asset || !asset.digest) return '';
    return String(asset.digest).replace(/^sha256:/i, '').trim();
  }

  function renderReleases(releases) {
    const dict = I18N[currentLang];
    const valid = Array.isArray(releases) ? releases.filter((r) => !r.draft) : [];
    if (!valid.length) return;

    const latest = valid[0];
    const tag = latest.tag_name || latest.name || 'latest';

    const heroTag = document.getElementById('hero-version-tag');
    const latestVer = document.getElementById('latest-version');
    const notesVer = document.getElementById('notes-version');
    const latestDate = document.getElementById('latest-date');
    const notesBody = document.getElementById('release-notes');

    if (heroTag) heroTag.textContent = tag;
    if (latestVer) latestVer.textContent = tag;
    if (notesVer) notesVer.textContent = tag;
    if (latestDate) latestDate.textContent = `${dict.publishedLabel}: ${formatDate(latest.published_at)}`;
    if (notesBody) notesBody.innerHTML = renderMarkdownLite(latest.body);

    const winAsset =
      findAsset(latest.assets, /setup\.exe$/i) ||
      findAsset(latest.assets, /windows.*\.zip$/i);
    const andAsset = findAsset(latest.assets, /android.*\.apk$/i);

    const winBtn = document.getElementById('btn-download-win');
    const andBtn = document.getElementById('btn-download-and');
    const winSize = document.getElementById('win-size');
    const andSize = document.getElementById('and-size');
    const winShaBtn = document.getElementById('copy-win-sha');
    const andShaBtn = document.getElementById('copy-and-sha');

    if (winAsset) {
      if (winBtn) winBtn.href = winAsset.browser_download_url || FALLBACK_URLS.windows;
      if (winSize) winSize.textContent = formatBytes(winAsset.size);
      const digest = extractDigest(winAsset);
      if (winShaBtn && digest) winShaBtn.setAttribute('data-sha', digest);
    }

    if (andAsset) {
      const apkUrl = andAsset.browser_download_url || FALLBACK_URLS.android;
      if (andBtn) andBtn.href = apkUrl;
      if (andSize) andSize.textContent = formatBytes(andAsset.size);
      const digest = extractDigest(andAsset);
      if (andShaBtn && digest) andShaBtn.setAttribute('data-sha', digest);
    }

    // Archive of previous releases
    const older = valid.slice(1);
    const archiveCount = document.getElementById('archive-count');
    const archiveList = document.getElementById('archive-list');

    if (archiveCount) {
      archiveCount.textContent = older.length ? `${older.length} ${dict.downloadCountSuffix}` : '';
    }

    if (archiveList) {
      if (!older.length) {
        archiveList.innerHTML = `<p class="muted">${escapeHtml(dict.archiveEmpty)}</p>`;
      } else {
        archiveList.innerHTML = older
          .map((rel) => {
            const w =
              findAsset(rel.assets, /setup\.exe$/i) ||
              findAsset(rel.assets, /windows.*\.zip$/i);
            const a = findAsset(rel.assets, /android.*\.apk$/i);
            const links = [];
            if (w && w.browser_download_url) {
              links.push(
                `<a class="archive-link" href="${escapeHtml(w.browser_download_url)}" rel="noopener">${escapeHtml(dict.dlWinShort)} (${escapeHtml(formatBytes(w.size))})</a>`
              );
            }
            if (a && a.browser_download_url) {
              links.push(
                `<a class="archive-link" href="${escapeHtml(a.browser_download_url)}" rel="noopener">${escapeHtml(dict.dlAndShort)} (${escapeHtml(formatBytes(a.size))})</a>`
              );
            }
            return `
              <div class="archive-row">
                <div class="archive-row-info">
                  <span class="archive-tag mono">${escapeHtml(rel.tag_name || rel.name)}</span>
                  <span class="archive-date">${escapeHtml(formatDate(rel.published_at))}</span>
                </div>
                <div class="archive-row-links">${links.join('')}</div>
              </div>
            `;
          })
          .join('');
      }
    }
  }

  async function loadReleases() {
    let cached = null;
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) cached = JSON.parse(raw);
    } catch (e) {}

    if (cached && Array.isArray(cached.data) && Date.now() - cached.ts < CACHE_TTL_MS) {
      latestReleasesData = cached.data;
      renderReleases(cached.data);
      return;
    }

    try {
      const res = await fetch(API_URL, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (Array.isArray(data) && data.length) {
        latestReleasesData = data;
        renderReleases(data);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
        } catch (e) {}
        return;
      }
      throw new Error('Empty releases');
    } catch (err) {
      if (cached && Array.isArray(cached.data) && cached.data.length) {
        latestReleasesData = cached.data;
        renderReleases(cached.data);
      } else {
        const fallbackNote = document.getElementById('api-fallback-note');
        const notesBody = document.getElementById('release-notes');
        if (fallbackNote) fallbackNote.hidden = false;
        if (notesBody) {
          notesBody.innerHTML = `<p class="muted">${escapeHtml(I18N[currentLang].notesEmpty)}</p>`;
        }
      }
    }
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch (e) {
      showToast(I18N[currentLang].copyFailed);
    }
  }

  function wireEvents() {
    document.getElementById('lang-toggle')?.addEventListener('click', () => {
      applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
    });

    document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

    document.getElementById('copy-email-btn')?.addEventListener('click', () => {
      copyText(SUPPORT_EMAIL, I18N[currentLang].copiedEmail);
    });

    ['copy-win-sha', 'copy-and-sha'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', (e) => {
        const sha = e.currentTarget.getAttribute('data-sha');
        if (!sha) {
          showToast(I18N[currentLang].shaUnavailable);
          return;
        }
        copyText(sha, I18N[currentLang].copiedSha);
      });
    });
  }

  applyLanguage(currentLang);
  detectPlatform();
  wireEvents();
  loadReleases();
})();
