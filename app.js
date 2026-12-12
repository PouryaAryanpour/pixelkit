/* ============================================================================
   PixelKit — application logic
   100% client-side: HEIC decode, resize, filters, watermark, encode, ZIP.
   No network requests, no upload, no storage.
   ========================================================================= */
(function () {
  'use strict';

  /* ------------------------------- constants ------------------------------ */
  var MAX_FILES = 50;
  var FA = '۰۱۲۳۴۵۶۷۸۹';

  var SIZE_PRESETS = [
    { label: 'اینستاگرام مربع', w: 1080, h: 1080, sub: '1080×1080' },
    { label: 'اینستاگرام استوری', w: 1080, h: 1920, sub: '1080×1920' },
    { label: 'اینستاگرام پست', w: 1080, h: 1350, sub: '1080×1350' },
    { label: 'یوتیوب تامبنیل', w: 1280, h: 720, sub: '1280×720' },
    { label: 'یوتیوب بنر', w: 2560, h: 1440, sub: '2560×1440' },
    { label: 'X (توییتر)', w: 1600, h: 900, sub: '1600×900' },
    { label: 'لینکدین', w: 1200, h: 627, sub: '1200×627' },
    { label: 'پینترست', w: 1000, h: 1500, sub: '1000×1500' },
    { label: 'تلگرام', w: 1280, h: 640, sub: '1280×640' },
    { label: 'واتساپ', w: 1200, h: 1200, sub: '1200×1200' },
    { label: 'Full HD', w: 1920, h: 1080, sub: '1920×1080' },
    { label: '4K', w: 3840, h: 2160, sub: '3840×2160' }
  ];

  var TONES = [
    { id: 'none', label: 'اصلی' },
    { id: 'mono', label: 'سیاه‌وسفید' },
    { id: 'sepia', label: 'سپیا' },
    { id: 'vivid', label: 'پررنگ' },
    { id: 'soft', label: 'روشن' },
    { id: 'cinema', label: 'سینمایی' },
    { id: 'invert', label: 'معکوس' }
  ];

  var BG_COLORS = [
    { v: '#FFFFFF', n: 'سفید' },
    { v: '#000000', n: 'مشکی' },
    { v: '#000F55', n: 'سرمه‌ای' },
    { v: '#F9C059', n: 'طلایی' },
    { v: '#FDF4E3', n: 'کرم' }
  ];

  var WM_COLORS = ['#FFFFFF', '#000000', '#F9C059', '#0F766E', '#FDF4E3'];

  var ACCENTS = [
    { id: 'brand', label: 'سرمه‌ای و طلایی', c: ['#000F55', '#5D9CC7', '#F9C059'] },
    { id: 'sunset', c: ['#C2410C', '#F97316', '#F43F5E'] },
    { id: 'ocean', c: ['#0E7490', '#06B6D4', '#3B82F6'] },
    { id: 'emerald', c: ['#047857', '#10B981', '#84CC16'] },
    { id: 'rose', c: ['#BE123C', '#F43F5E', '#FB7185'] },
    { id: 'indigo', c: ['#3730A3', '#6366F1', '#8B5CF6'] },
    { id: 'gold', c: ['#A16207', '#F59E0B', '#FBBF24'] },
    { id: 'magenta', c: ['#86198F', '#D946EF', '#EC4899'] }
  ];

  var FEATURES = [
    { i: 'i-wand', t: 'تبدیل HEIC و HEIF', d: 'فرمت‌های آیفون و مک را به JPG، PNG یا WebP تبدیل کنید — با رمزگشایی کامل در مرورگر.' },
    { i: 'i-layers', t: 'تبدیل GIF متحرک به WebP', d: 'گیف‌های چندفریمی را با حفظ انیمیشن، تأخیر فریم‌ها و شفافیت به WebP متحرک تبدیل کنید — کاملاً در مرورگر.' },
    { i: 'i-code', t: 'کد SVG به PNG و SVG', d: 'کد SVG را پیست کنید یا فایل .svg را رها کنید؛ پیش‌نمایش زنده، خروجی PNG با مقیاس دلخواه و نسخه SVG پاک‌سازی‌شده.' },
    { i: 'i-compress', t: 'فشرده‌سازی هوشمند', d: 'کیفیت و ابعاد را تنظیم کنید؛ حالت خودکار سبک‌ترین خروجی بین WebP و JPG را انتخاب می‌کند.' },
    { i: 'i-ruler', t: 'اندازه‌های آماده شبکه‌های اجتماعی', d: 'از اینستاگرام و یوتیوب تا لینکدین و پینترست؛ یک کلیک و ابعاد دقیق.' },
    { i: 'i-crop', t: 'برش، کشیدن و تغییر نسبت', d: 'پر کردن و برش مرکزی، جا دادن با حاشیه یا کشیدن بدون تغییر نسبت.' },
    { i: 'i-rotate-cw', t: 'چرخش و برگرداندن', d: 'چرخش ۹۰ درجه‌ای و آینه‌ای، بدون افت کیفیت و بدون تغییر نسبت تصویر.' },
    { i: 'i-sliders', t: 'فیلتر رنگ و شارپ', d: 'روشنایی، کنتراست، اشباع، محو‌شدگی، تغییر فام، سیاه‌وسفید و سپیا.' },
    { i: 'i-stamp', t: 'واترمارک متنی', d: 'متن دلخواه با اندازه، رنگ، شفافیت و موقعیت‌های مختلف روی خروجی.' },
    { i: 'i-palette', t: 'استخراج پالت رنگ', d: 'رنگ‌های غالب تصویر را بیرون بکشید تا از آن‌ها در طراحی استفاده کنید.' },
    { i: 'i-eye', t: 'مقایسه قبل و بعد', d: 'یک دسته‌کشیدنی بین تصویر اصلی و خروجی، برای دیدن دقیق تغییرات.' },
    { i: 'i-shield', t: 'حذف EXIF و GPS', d: 'خروجی از نو کدگذاری می‌شود؛ موقعیت مکانی و مشخصات دوربین منتقل نمی‌شود.' },
    { i: 'i-zip', t: 'خروجی ZIP دسته‌ای', d: 'تا ۵۰ فایل را یک‌جا پردازش کنید و همه را در یک فایل فشرده بگیرید.' },
    { i: 'i-layers-off', t: 'بدون آپلود، بدون ردیابی', d: 'نه کوکی، نه فونت‌سنج، نه آنالیز. حتی فونت و اسکریپت‌ها هم محلی‌اند.' }
  ];

  /* --------------------------------- DOM ---------------------------------- */
  function $(sel) {
    var c = String(sel).charAt(0);
    return (c === '#' || c === '.' || c === '[')
      ? document.querySelector(sel)
      : document.getElementById(sel);
  }
  var el = {
    drop: $('drop'), file: $('file'), list: $('list'), results: $('results'),
    summary: $('summary'), stats: $('stats'), err: $('err'), prog: $('prog'),
    btnProcess: $('convert'), btnZip: $('dlZip'), btnClear: $('clear'),
    toast: $('toast'), modal: $('compareModal'),
    themeBtn: $('themeBtn'), accentBtn: $('accentBtn'), accentMenu: $('accentMenu'),
    accentSwatches: $('accentSwatches'), menuBtn: $('menuBtn'), mainnav: $('mainnav'),
    format: $('format'), cFormat: $('cFormat'), quality: $('quality'), cQuality: $('cQuality'),
    cMaxW: $('cMaxW'), outW: $('outW'), outH: $('outH'), fitMode: $('fitMode'),
    smart: $('smartFormat'), nameTpl: $('nameTpl'), gifAnim: $('gifAnim'),
    bgSwatches: $('bgSwatches'), sizePresets: $('sizePresets'), toneChips: $('toneChips'),
    wmSwatches: $('wmSwatches'), wmPos: $('wmPos'), featureGrid: $('featureGrid'),
    actionbar: $('actionbar'),
    svgCode: $('svgCode'), svgStage: $('svgStage'), svgMeta: $('svgMeta'), svgBg: $('svgBg'),
    svgScale: $('svgScale'), svgWidth: $('svgWidth'), svgName: $('svgName'), svgFile: $('svgFile'),
    svgPick: $('svgPick'), svgSample: $('svgSample'), svgWipe: $('svgWipe'),
    svgPng: $('svgPng'), svgSave: $('svgSave'), svgCopy: $('svgCopy')
  };

  var state = {
    files: [], results: [], tab: 'convert',
    bg: '#FFFFFF', wmColor: '#FFFFFF', wmPos: 'br',
    tone: 'none', accent: 'brand', theme: 'dark',
    rotate: 0, flipH: false, flipV: false,
    urls: [], busy: false
  };

  /* -------------------------------- utils --------------------------------- */
  function L(k, v) { return (window.PK && window.PK.t) ? window.PK.t(k, v) : k; }
  function isEn() { return !!(window.PK && window.PK.getLang && window.PK.getLang() === 'en'); }
  function faNum(n) { return isEn() ? String(n) : String(n).replace(/\d/g, function (d) { return FA[d]; }); }
  function pctSym() { return isEn() ? '%' : '٪'; }
  function joinList(a) { return a.join(isEn() ? ', ' : '، '); }

  /* --------------------------- language hooks ----------------------------- */
  var langHooks = [];
  function onLang(cb) { langHooks.push(cb); }
  function runLangHooks() {
    for (var i = 0; i < langHooks.length; i++) {
      try { langHooks[i](); } catch (e) { /* keep going */ }
    }
  }
  if (window.PK && window.PK.onLangChange) window.PK.onLangChange(runLangHooks);

  function bytes(n) {
    if (!n) return L('۰');
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1048576).toFixed(2) + ' MB';
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  var toastTimer;
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove('on'); }, 2800);
  }
  function showErr(msg) {
    if (!msg) { el.err.hidden = true; el.err.textContent = ''; return; }
    el.err.hidden = false;
    el.err.textContent = msg;
  }
  function setProg(pct, on) {
    el.prog.classList.toggle('on', !!on);
    el.prog.firstElementChild.style.width = Math.max(0, Math.min(100, pct)) + '%';
    el.prog.setAttribute('aria-valuenow', Math.round(pct));
  }
  function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function hasPica() { return typeof pica !== 'undefined'; }

  /* ------------------------------- theme ---------------------------------- */
  function applyTheme(mode) {
    state.theme = mode;
    document.documentElement.setAttribute('data-theme', mode);
    try { localStorage.setItem('pk-theme', mode); } catch (e) { /* private mode */ }
    var metas = $$('meta[name="theme-color"]');
    metas.forEach(function (m) { m.setAttribute('content', mode === 'dark' ? '#000727' : '#FDF4E3'); });
  }
  function applyAccent(id) {
    state.accent = id;
    document.documentElement.setAttribute('data-accent', id);
    try { localStorage.setItem('pk-accent', id); } catch (e) { /* ignore */ }
    $$('#accentSwatches button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.acc === id ? 'true' : 'false');
    });
  }
  (function initTheme() {
    var t = null, a = null;
    try { t = localStorage.getItem('pk-theme'); a = localStorage.getItem('pk-accent'); } catch (e) { /* ignore */ }
    if (!t) t = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    applyTheme(t);
    if (a === 'violet') a = 'brand'; /* مهاجرت از پالت قدیمی */
    applyAccent(a || 'brand');
  })();

  el.themeBtn.addEventListener('click', function () {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  /* accent swatches */
  function buildAccentSwatches() {
    el.accentSwatches.innerHTML = '';
    ACCENTS.forEach(function (a) {
      var b = document.createElement('button');
      b.type = 'button';
      b.dataset.acc = a.id;
      b.setAttribute('aria-pressed', state.accent === a.id ? 'true' : 'false');
      b.setAttribute('aria-label', L('رنگ {name}', { name: L(a.label || a.id) }));
      b.title = L(a.label || a.id);
      b.style.background = 'linear-gradient(135deg,' + a.c[0] + ',' + a.c[1] + ',' + a.c[2] + ')';
      b.addEventListener('click', function () {
        applyAccent(a.id);
        el.accentMenu.hidden = true;
        el.accentBtn.setAttribute('aria-expanded', 'false');
      });
      el.accentSwatches.appendChild(b);
    });
  }
  buildAccentSwatches();
  onLang(buildAccentSwatches);
  el.accentBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = el.accentMenu.hidden;
    el.accentMenu.hidden = !open;
    el.accentBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', function (e) {
    if (!el.accentMenu.hidden && !el.accentMenu.contains(e.target) && e.target !== el.accentBtn) {
      el.accentMenu.hidden = true;
      el.accentBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* mobile nav */
  el.menuBtn.addEventListener('click', function () {
    var open = el.mainnav.classList.toggle('open');
    el.menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  el.mainnav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      el.mainnav.classList.remove('open');
      el.menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* -------------------------------- tabs ---------------------------------- */
  var tabs = $$('.tab');
  function selectTab(name) {
    state.tab = name;
    tabs.forEach(function (t) {
      var on = t.dataset.tab === name;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    $$('.panel').forEach(function (p) {
      var on = p.dataset.panel === name;
      p.hidden = !on;
      p.classList.toggle('is-active', on);
    });
    if (el.actionbar) el.actionbar.style.display = name === 'svg' ? 'none' : '';
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t.dataset.tab); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus();
      selectTab(n.dataset.tab);
    });
  });

  /* ------------------------------ controls -------------------------------- */
  function syncSliders() {
    $('qv').textContent = faNum(el.quality.value);
    $('cqv').textContent = faNum(el.cQuality.value);
    $('cwv').textContent = faNum(el.cMaxW.value);
    $('brv').textContent = faNum($('brightness').value);
    $('cov').textContent = faNum($('contrast').value);
    $('sav').textContent = faNum($('saturate').value);
    $('blv').textContent = faNum($('blur').value);
    $('huv').textContent = faNum($('hue').value);
    $('shv').textContent = faNum($('sharpen').value);
    $('wmSizeV').textContent = faNum($('wmSize').value);
    $('wmOpacityV').textContent = faNum($('wmOpacity').value);

    var q = +el.quality.value;
    $('qHint').textContent = q >= 92 ? L('بیشترین کیفیت — فایل بزرگ‌تر')
      : q >= 78 ? L('تقریباً بدون افت کیفیت — پیشنهاد ما')
      : q >= 55 ? L('کیفیت خوب و حجم به‌مراتب کمتر')
      : L('کمترین حجم — کمی افت کیفیت');
    $('cqHint').textContent = q >= 85 ? L('کیفیت بالا')
      : q >= 65 ? L('تعادل خوب برای وب')
      : L('فشرده‌سازی شدید');

    var f = el.format.value;
    $('fmtHint').textContent = f === 'image/webp' ? L('کمترین حجم؛ پشتیبانی در همه مرورگرهای امروزی و اپ‌ها.')
      : f === 'image/png' ? L('بدون افت کیفیت؛ مناسب گرافیک، لوگو و شفافیت — حجم بزرگ‌تر.')
      : f === 'auto' ? L('برای هر فایل سبک‌ترین خروجی انتخاب می‌شود.')
      : L('بهترین گزینه برای ایمیل، Word، Photoshop و هر دستگاهی.');
  }

  function linkQuality(a, b) {
    a.addEventListener('input', function () { b.value = a.value; syncSliders(); });
    b.addEventListener('input', function () { a.value = b.value; syncSliders(); });
  }
  function linkFormat(a, b) {
    a.addEventListener('change', function () { b.value = a.value; syncSliders(); });
    b.addEventListener('change', function () { a.value = b.value; syncSliders(); });
  }
  linkQuality(el.quality, el.cQuality);
  linkFormat(el.format, el.cFormat);
  ['brightness', 'contrast', 'saturate', 'blur', 'hue', 'sharpen', 'wmSize', 'wmOpacity', 'cMaxW'].forEach(function (id) {
    var n = $(id); if (n) n.addEventListener('input', syncSliders);
  });
  el.format.addEventListener('change', syncSliders);
  el.cFormat.addEventListener('change', syncSliders);

  /* background swatches */
  function buildBgSwatches() {
    el.bgSwatches.innerHTML = '';
    BG_COLORS.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.style.background = c.v;
      b.title = L(c.n);
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', c.v === state.bg ? 'true' : 'false');
      b.setAttribute('aria-label', L(c.n));
      b.addEventListener('click', function () {
        state.bg = c.v;
        $$('#bgSwatches .swatch').forEach(function (x) { x.setAttribute('aria-checked', 'false'); });
        b.setAttribute('aria-checked', 'true');
      });
      el.bgSwatches.appendChild(b);
    });
  }
  buildBgSwatches();
  onLang(buildBgSwatches);

  /* watermark colours */
  function buildWmSwatches() {
    el.wmSwatches.innerHTML = '';
    WM_COLORS.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.style.background = c;
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', c === state.wmColor ? 'true' : 'false');
      b.setAttribute('aria-label', L('رنگ متن واترمارک {hex}', { hex: c }));
      b.addEventListener('click', function () {
        state.wmColor = c;
        $$('#wmSwatches .swatch').forEach(function (x) { x.setAttribute('aria-checked', 'false'); });
        b.setAttribute('aria-checked', 'true');
      });
      el.wmSwatches.appendChild(b);
    });
  }
  buildWmSwatches();
  onLang(buildWmSwatches);

  /* watermark position */
  var WM_POS = ['tl', 'tc', 'tr', 'ml', 'mc', 'mr', 'bl', 'bc', 'br'];
  function buildWmPos() {
    el.wmPos.innerHTML = '';
    WM_POS.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pos';
      b.dataset.pos = p;
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', p === state.wmPos ? 'true' : 'false');
      b.setAttribute('aria-label', L('موقعیت {pos}', { pos: p }));
      b.addEventListener('click', function () {
        state.wmPos = p;
        $$('#wmPos .pos').forEach(function (x) { x.setAttribute('aria-checked', 'false'); });
        b.setAttribute('aria-checked', 'true');
      });
      el.wmPos.appendChild(b);
    });
  }
  buildWmPos();
  onLang(buildWmPos);

  /* size presets */
  function buildSizePresets() {
    var aw = el.outW.value, ah = el.outH.value;
    el.sizePresets.innerHTML = '';
    SIZE_PRESETS.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      if (String(p.w) === String(aw) && String(p.h) === String(ah)) b.classList.add('is-active');
      b.innerHTML = '<span>' + esc(L(p.label)) + '</span><small>' + esc(p.sub) + '</small>';
      b.addEventListener('click', function () {
        el.outW.value = p.w;
        el.outH.value = p.h;
        $$('#sizePresets .chip').forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
      });
      el.sizePresets.appendChild(b);
    });
  }
  buildSizePresets();
  onLang(buildSizePresets);
  [el.outW, el.outH].forEach(function (n) {
    n.addEventListener('input', function () {
      $$('#sizePresets .chip').forEach(function (x) { x.classList.remove('is-active'); });
    });
  });

  /* tone presets */
  function buildTones() {
    el.toneChips.innerHTML = '';
    TONES.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (t.id === state.tone ? ' is-active' : '');
      b.textContent = L(t.label);
      b.addEventListener('click', function () {
        state.tone = t.id;
        $$('#toneChips .chip').forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
      });
      el.toneChips.appendChild(b);
    });
  }
  buildTones();
  onLang(buildTones);

  /* rotate / flip */
  $$('[data-rotate]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.rotate = (state.rotate + (+b.dataset.rotate) + 360) % 360;
      $$('[data-rotate]').forEach(function (x) { x.classList.remove('is-active'); });
      b.classList.add('is-active');
      toast(L('چرخش {n} درجه', { n: faNum(state.rotate) }));
    });
  });
  $$('[data-flip]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.flip === 'h') state.flipH = !state.flipH; else state.flipV = !state.flipV;
      b.classList.toggle('is-active', b.dataset.flip === 'h' ? state.flipH : state.flipV);
    });
  });
  $('resetEdit').addEventListener('click', function () {
    state.rotate = 0; state.flipH = false; state.flipV = false; state.tone = 'none';
    ['brightness', 'contrast', 'saturate', 'blur', 'hue', 'sharpen'].forEach(function (id) { $(id).value = 100; });
    $('blur').value = 0; $('hue').value = 0; $('sharpen').value = 0;
    $$('[data-rotate], [data-flip]').forEach(function (x) { x.classList.remove('is-active'); });
    $$('#toneChips .chip').forEach(function (x, i) { x.classList.toggle('is-active', i === 0); });
    syncSliders();
    toast(L('ویرایش‌ها بازنشانی شد'));
  });

  /* features grid */
  function buildFeatures() {
    el.featureGrid.innerHTML = '';
    FEATURES.forEach(function (f, i) {
      var card = document.createElement('article');
      card.className = 'feature-card';
      card.style.animation = 'rise .5s cubic-bezier(.16,1,.3,1) both';
      card.style.animationDelay = (i * 40) + 'ms';
      card.innerHTML =
        '<div class="feature-ico"><svg width="22" height="22" aria-hidden="true"><use href="#' + f.i + '"/></svg></div>' +
        '<h3>' + esc(L(f.t)) + '</h3><p>' + esc(L(f.d)) + '</p>';
      el.featureGrid.appendChild(card);
    });
  }
  buildFeatures();
  onLang(buildFeatures);

  /* ------------------------------ file intake ----------------------------- */
  function isHeic(f) {
    return /\.(heic|heif|hif)$/i.test(f.name) || /image\/(heic|heif)/i.test(f.type || '');
  }
  function isGif(f) {
    return f.type === 'image/gif' || /\.gif$/i.test(f.name || '');
  }
  function addFiles(list) {
    showErr('');
    var ok = [], bad = [], svgs = [];
    for (var i = 0; i < list.length; i++) {
      var f = list[i];
      var isSvg = f.type === 'image/svg+xml' || /\.svg$/i.test(f.name || '');
      if (isSvg) svgs.push(f);
      else if ((f.type && f.type.indexOf('image/') === 0) || /\.(heic|heif|hif)$/i.test(f.name)) ok.push(f);
      else bad.push(f.name);
    }
    if (svgs.length) {
      svgLoadFile(svgs[0]);
      if (svgs.length > 1) toast(L('هر بار یک فایل SVG پردازش می‌شود'));
    }
    if (bad.length) showErr(L('فایل پشتیبانی‌نشده نادیده گرفته شد: {names}', { names: joinList(bad) }));
    var room = MAX_FILES - state.files.length;
    if (ok.length > room) {
      showErr(L('حداکثر {n} فایل در هر نوبت.', { n: faNum(MAX_FILES) }));
      ok = ok.slice(0, Math.max(0, room));
    }
    state.files = state.files.concat(ok);
    syncButtons();
    if (ok.length) toast(L('{n} فایل اضافه شد', { n: faNum(ok.length) }));
  }
  function syncButtons() {
    el.btnProcess.disabled = !state.files.length || state.busy;
    el.btnClear.disabled = (!state.files.length && !state.results.length) || state.busy;
    el.btnZip.disabled = !state.results.some(function (r) { return !r.error; }) || state.busy;
  }
  el.drop.addEventListener('click', function () { el.file.click(); });
  el.drop.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.file.click(); }
  });
  el.file.addEventListener('change', function () { addFiles(el.file.files); el.file.value = ''; });
  ['dragenter', 'dragover'].forEach(function (ev) {
    el.drop.addEventListener(ev, function (e) { e.preventDefault(); el.drop.classList.add('over'); });
  });
  ['dragleave', 'dragend', 'drop'].forEach(function (ev) {
    el.drop.addEventListener(ev, function (e) { e.preventDefault(); el.drop.classList.remove('over'); });
  });
  el.drop.addEventListener('drop', function (e) {
    if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files);
  });
  window.addEventListener('paste', function (e) {
    if (!e.clipboardData || !e.clipboardData.files || !e.clipboardData.files.length) return;
    var imgs = [];
    for (var i = 0; i < e.clipboardData.files.length; i++) {
      if (e.clipboardData.files[i].type.indexOf('image/') === 0) imgs.push(e.clipboardData.files[i]);
    }
    if (imgs.length) { e.preventDefault(); addFiles(imgs); }
  });

  /* -------------------------------- engine -------------------------------- */
  function decodeHeic(file, targetFormat) {
    return new Promise(function (res, rej) {
      if (typeof heic2any === 'undefined') {
        rej(new Error(L('کتابخانه رمزگشایی HEIC بارگذاری نشد.')));
        return;
      }
      var blob = file.slice(0, file.size, file.type || 'image/heic');
      var first = targetFormat === 'image/jpeg' ? 'image/jpeg' : 'image/png';
      var second = first === 'image/jpeg' ? 'image/png' : 'image/jpeg';
      var q = first === 'image/jpeg' ? 0.92 : 1;
      function attempt(t, quality) {
        return heic2any({ blob: blob, toType: t, quality: quality }).then(function (out) {
          var b = Array.isArray(out) ? out[0] : out;
          if (!b) throw new Error(L('خروجی خالی'));
          return b;
        });
      }
      attempt(first, q)
        .catch(function () { return attempt(second, 1); })
        .then(res)
        .catch(function (e) {
          rej(new Error(L('رمزگشایی {name} ناموفق بود ({msg})', {
            name: file.name,
            msg: (e && e.message ? e.message : L('HEIC پشتیبانی نمی‌شود'))
          })));
        });
    });
  }

  function loadImage(blob) {
    return new Promise(function (res, rej) {
      var url = URL.createObjectURL(blob);
      var img = new Image();
      img.onload = function () { URL.revokeObjectURL(url); res(img); };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        rej(new Error(L('فایل تصویری خوانده نشد یا خراب است.')));
      };
      img.src = url;
    });
  }

  function orientedSize(w, h, rot) {
    return (rot === 90 || rot === 270) ? { w: h, h: w } : { w: w, h: h };
  }

  function drawOriented(canvas, img, iw, ih, rot, flipH, flipV, filter) {
    var size = orientedSize(iw, ih, rot);
    canvas.width = size.w;
    canvas.height = size.h;
    var ctx = canvas.getContext('2d');
    ctx.filter = filter || 'none';
    ctx.save();
    if (rot === 90) { ctx.translate(0, iw); ctx.rotate(-Math.PI / 2); }
    else if (rot === 180) { ctx.translate(iw, ih); ctx.rotate(Math.PI); }
    else if (rot === 270) { ctx.translate(ih, 0); ctx.rotate(Math.PI / 2); }
    if (flipH || flipV) {
      ctx.translate(flipH ? iw / 2 : 0, flipV ? ih / 2 : 0);
      ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
      ctx.translate(flipH ? -iw / 2 : 0, flipV ? -ih / 2 : 0);
    }
    ctx.drawImage(img, 0, 0, iw, ih);
    ctx.restore();
    ctx.filter = 'none';
  }

  function toneFilters() {
    var t = state.tone;
    return {
      gray: t === 'mono' ? 1 : 0,
      sepia: t === 'sepia' ? 0.55 : 0,
      invert: t === 'invert' ? 1 : 0,
      extra: t === 'vivid' ? 'saturate(1.35) contrast(1.08)'
        : t === 'soft' ? 'brightness(1.08) saturate(.92)'
        : t === 'cinema' ? 'contrast(1.2) saturate(.88) sepia(.12)'
        : ''
    };
  }

  function buildFilter() {
    var t = toneFilters();
    var p = [];
    var br = +$('brightness').value, co = +$('contrast').value, sa = +$('saturate').value;
    var bl = +$('blur').value, hu = +$('hue').value;
    if (br !== 100) p.push('brightness(' + (br / 100) + ')');
    if (co !== 100) p.push('contrast(' + (co / 100) + ')');
    if (sa !== 100) p.push('saturate(' + (sa / 100) + ')');
    if (bl) p.push('blur(' + bl + 'px)');
    if (hu) p.push('hue-rotate(' + hu + 'deg)');
    if (t.gray) p.push('grayscale(' + t.gray + ')');
    if (t.sepia) p.push('sepia(' + t.sepia + ')');
    if (t.invert) p.push('invert(' + t.invert + ')');
    if (t.extra) p.push(t.extra);
    return p.length ? p.join(' ') : 'none';
  }

  function sharpenCanvas(canvas, amount) {
    if (!amount) return;
    var ctx = canvas.getContext('2d', { willReadFrequently: true });
    var w = canvas.width, h = canvas.height;
    if (!w || !h) return;
    var img = ctx.getImageData(0, 0, w, h);
    var src = img.data, dst = new Uint8ClampedArray(src.length);
    var a = Math.min(1.2, amount / 100 * 1.2);
    var k = [0, -a, 0, -a, 1 + 4 * a, -a, 0, -a, 0];
    for (var y = 1; y < h - 1; y++) {
      for (var x = 1; x < w - 1; x++) {
        var i = (y * w + x) * 4;
        for (var c = 0; c < 3; c++) {
          var s = src[i + c] * k[4]
            + src[i - 4 + c] * k[1] + src[i + 4 + c] * k[7]
            + src[i - w * 4 + c] * k[3] + src[i + w * 4 + c] * k[5]
            + src[i - w * 4 - 4 + c] * k[0] + src[i - w * 4 + 4 + c] * k[2]
            + src[i + w * 4 - 4 + c] * k[6] + src[i + w * 4 + 4 + c] * k[8];
          dst[i + c] = s < 0 ? 0 : s > 255 ? 255 : s;
        }
        dst[i + 3] = src[i + 3];
      }
    }
    img.data.set(dst);
    ctx.putImageData(img, 0, 0);
  }

  function computeGeometry(ow, oh) {
    var outW = +el.outW.value || 0;
    var outH = +el.outH.value || 0;
    var maxW = +el.cMaxW.value || 0;
    var fit = el.fitMode.value;

    if (outW && outH) {
      if (fit === 'stretch') return { tw: outW, th: outH, mode: 'stretch' };
      if (fit === 'contain') return { tw: outW, th: outH, mode: 'contain' };
      return { tw: outW, th: outH, mode: 'cover' };
    }
    if (outW && !outH) return { tw: outW, th: Math.max(1, Math.round(oh * outW / ow)), mode: 'exact' };
    if (outH && !outW) return { th: outH, tw: Math.max(1, Math.round(ow * outH / oh)), mode: 'exact' };

    var scale = 1;
    if (maxW) scale = Math.min(scale, maxW / ow);
    scale = Math.min(1, scale);
    return { tw: Math.max(1, Math.round(ow * scale)), th: Math.max(1, Math.round(oh * scale)), mode: 'scale' };
  }

  function applyWatermark(ctx, w, h) {
    var text = $('wmText').value.trim();
    if (!text) return;
    var fs = Math.max(9, (+$('wmSize').value / 100) * w);
    ctx.save();
    ctx.globalAlpha = Math.max(0.05, +$('wmOpacity').value / 100);
    ctx.font = '700 ' + fs + 'px Vazirmatn, sans-serif';
    ctx.fillStyle = state.wmColor;
    ctx.textBaseline = 'middle';
    var m = fs * 0.55;
    var pos = state.wmPos;
    var x, y, align = 'center', base = 'middle';
    if (pos === 'tl') { x = m; y = m; align = 'left'; base = 'top'; }
    else if (pos === 'tc') { x = w / 2; y = m; base = 'top'; }
    else if (pos === 'tr') { x = w - m; y = m; align = 'right'; base = 'top'; }
    else if (pos === 'ml') { x = m; y = h / 2; align = 'left'; }
    else if (pos === 'mc') { x = w / 2; y = h / 2; }
    else if (pos === 'mr') { x = w - m; y = h / 2; align = 'right'; }
    else if (pos === 'bl') { x = m; y = h - m; align = 'left'; base = 'bottom'; }
    else if (pos === 'bc') { x = w / 2; y = h - m; base = 'bottom'; }
    else { x = w - m; y = h - m; align = 'right'; base = 'bottom'; }
    ctx.textAlign = align;
    ctx.textBaseline = base;
    ctx.shadowColor = 'rgba(0,0,0,.35)';
    ctx.shadowBlur = Math.max(2, fs * 0.12);
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function encode(canvas, type, quality) {
    return new Promise(function (res) {
      canvas.toBlob(function (blob) { res(blob); }, type, quality);
    });
  }

  function applyTemplate(origName, idx, w, h, ext) {
    var tpl = (el.nameTpl.value || '{name}.{ext}').trim();
    var base = (origName || 'image').replace(/\.[^.]+$/, '');
    return tpl
      .replace(/\{name\}/g, base)
      .replace(/\{i\}/g, (idx + 1 < 10 ? '00' : idx + 1 < 100 ? '0' : '') + (idx + 1))
      .replace(/\{n\}/g, String(idx + 1))
      .replace(/\{w\}/g, String(w))
      .replace(/\{h\}/g, String(h))
      .replace(/\{ext\}/g, ext)
      .replace(/[\\/:*?"<>|]/g, '_');
  }

  function renderGeometry(img, iw, ih) {
    var oriented = orientedSize(iw, ih, state.rotate);
    var geo = computeGeometry(oriented.w, oriented.h);

    // مرحله ۱: چرخش و برگرداندن (بدون فیلتر — فیلتر در ابعاد نهایی اعمال می‌شود)
    var base = document.createElement('canvas');
    drawOriented(base, img, iw, ih, state.rotate, state.flipH, state.flipV, 'none');

    var srcW = base.width, srcH = base.height;
    var out = document.createElement('canvas');
    out.width = geo.tw; out.height = geo.th;
    var octx = out.getContext('2d');
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';
    octx.filter = buildFilter();

    // مرحله ۲: تغییر اندازه / برش / حاشیه
    if (geo.mode === 'cover') {
      var sc = Math.max(geo.tw / srcW, geo.th / srcH);
      var dw = Math.ceil(srcW * sc), dh = Math.ceil(srcH * sc);
      octx.drawImage(base, (geo.tw - dw) / 2, (geo.th - dh) / 2, dw, dh);
      return Promise.resolve({ canvas: out, srcW: srcW, srcH: srcH });
    }
    if (geo.mode === 'contain') {
      var sc2 = Math.min(geo.tw / srcW, geo.th / srcH);
      var dw2 = Math.max(1, Math.round(srcW * sc2)), dh2 = Math.max(1, Math.round(srcH * sc2));
      octx.fillStyle = state.bg;
      octx.fillRect(0, 0, geo.tw, geo.th);
      octx.drawImage(base, (geo.tw - dw2) / 2, (geo.th - dh2) / 2, dw2, dh2);
      return Promise.resolve({ canvas: out, srcW: srcW, srcH: srcH });
    }
    if (geo.mode === 'stretch') {
      octx.drawImage(base, 0, 0, geo.tw, geo.th);
      return Promise.resolve({ canvas: out, srcW: srcW, srcH: srcH });
    }

    // حالت scale: با pica برای کیفیت بهتر کوچک می‌کنیم
    var scaled = document.createElement('canvas');
    scaled.width = geo.tw; scaled.height = geo.th;
    var sctx = scaled.getContext('2d');
    sctx.imageSmoothingEnabled = true;
    sctx.imageSmoothingQuality = 'high';

    var rp = hasPica()
      ? pica().resize(base, scaled, { filter: 'mksher', quality: 3 })
          .catch(function () {
            sctx.drawImage(base, 0, 0, srcW, srcH, 0, 0, geo.tw, geo.th);
          })
      : (sctx.drawImage(base, 0, 0, srcW, srcH, 0, 0, geo.tw, geo.th), Promise.resolve());

    return rp.then(function () {
      octx.drawImage(scaled, 0, 0);
      return { canvas: out, srcW: srcW, srcH: srcH };
    });
  }

  function processStill(file, index) {
    var targetFormat = el.format.value === 'auto' ? 'image/webp' : el.format.value;
    var src = isHeic(file) ? decodeHeic(file, targetFormat) : Promise.resolve(file);

    return src
      .then(loadImage)
      .then(function (img) {
        var iw = img.naturalWidth || img.width;
        var ih = img.naturalHeight || img.height;
        if (!iw || !ih) throw new Error(L('تصویر ابعاد معتبر ندارد.'));
        return renderGeometry(img, iw, ih);
      })
      .then(function (r) {
        var octx = r.canvas.getContext('2d');
        octx.filter = 'none';
        sharpenCanvas(r.canvas, +$('sharpen').value);
        applyWatermark(octx, r.canvas.width, r.canvas.height);

        var quality = +el.quality.value / 100;
        var fmt = el.format.value;
        var tasks = [];

        if (fmt === 'auto' || el.smart.checked) {
          tasks.push(encode(r.canvas, 'image/webp', quality));
          tasks.push(encode(r.canvas, 'image/jpeg', quality));
        } else {
          tasks.push(encode(r.canvas, fmt, quality));
        }

        return Promise.all(tasks).then(function (blobs) {
          var best = blobs.filter(Boolean).sort(function (a, b) { return a.size - b.size; })[0];
          if (!best) throw new Error(L('کدگذاری ناموفق بود.'));
          var type = best.type || 'image/jpeg';
          var ext = type === 'image/webp' ? 'webp' : type === 'image/png' ? 'png' : 'jpg';
          return {
            origName: file.name,
            origSize: file.size,
            origFile: file,
            blob: best,
            type: type,
            ext: ext,
            srcW: r.srcW, srcH: r.srcH,
            w: r.canvas.width, h: r.canvas.height,
            outName: applyTemplate(file.name, index, r.canvas.width, r.canvas.height, ext),
            wasHeic: isHeic(file)
          };
        });
      });
  }

  /* --------------------------- GIF متحرک → WebP --------------------------- */
  function processOne(file, index, onProg) {
    if (el.gifAnim && el.gifAnim.checked && isGif(file)) return processGifAnim(file, index, onProg);
    return processStill(file, index);
  }

  function writeU24(a, off, v) {
    a[off] = v & 255;
    a[off + 1] = (v >> 8) & 255;
    a[off + 2] = (v >> 16) & 255;
  }

  function concatBytes(list) {
    var total = 0, i;
    for (i = 0; i < list.length; i++) total += list[i].length;
    var out = new Uint8Array(total), p = 0;
    for (i = 0; i < list.length; i++) { out.set(list[i], p); p += list[i].length; }
    return out;
  }

  function riffChunk(fourcc, data) {
    var out = new Uint8Array(8 + data.length + (data.length & 1));
    out[0] = fourcc.charCodeAt(0); out[1] = fourcc.charCodeAt(1);
    out[2] = fourcc.charCodeAt(2); out[3] = fourcc.charCodeAt(3);
    out[4] = data.length & 255; out[5] = (data.length >> 8) & 255;
    out[6] = (data.length >> 16) & 255; out[7] = (data.length >> 24) & 255;
    out.set(data, 8);
    return out;
  }

  /* ------------------------- رمزگشای GIF (GIF87a/89a) ---------------------- */
  function lzwDecode(minCode, src, pixelCount) {
    var out = new Uint8Array(pixelCount);
    var clearCode = 1 << minCode;
    var endCode = clearCode + 1;
    var prefix = new Int16Array(4096);
    var suffix = new Uint8Array(4096);
    var first = new Uint8Array(4096);
    var bitBuf = 0, bitCnt = 0, byteIdx = 0;
    var outPos = 0, next = 0, codeSize = 0, prev = -1, i;

    function resetDict() {
      for (i = 0; i < clearCode && i < 4096; i++) { prefix[i] = -1; suffix[i] = i; first[i] = i; }
      next = clearCode + 2;
      codeSize = minCode + 1;
      prev = -1;
    }
    resetDict();

    while (outPos < pixelCount) {
      while (bitCnt < codeSize) {
        if (byteIdx >= src.length) { outPos = pixelCount; break; }
        bitBuf |= src[byteIdx++] << bitCnt;
        bitCnt += 8;
      }
      if (bitCnt < codeSize) break;
      var code = bitBuf & ((1 << codeSize) - 1);
      bitBuf >>>= codeSize;
      bitCnt -= codeSize;

      if (code === endCode) break;
      if (code === clearCode) { resetDict(); continue; }
      if (code > next || (code === next && prev < 0)) break; // داده خراب
      var isKw = code === next; // حالت KwKwK: دنبالهٔ prev + اولین کاراکتر آن
      var entry = isKw ? prev : code;

      var len = 0, t = entry;
      while (t >= 0) { len++; t = prefix[t]; }
      var total = len + (isKw ? 1 : 0);
      if (outPos + total > pixelCount) break;
      var p = outPos + total;
      if (isKw) { p--; out[p] = first[entry]; }
      t = entry;
      while (t >= 0) { p--; out[p] = suffix[t]; t = prefix[t]; }
      outPos += total;

      if (prev >= 0 && next < 4096) {
        prefix[next] = prev;
        suffix[next] = first[entry];
        first[next] = first[prev];
        next++;
        if (next === (1 << codeSize) && codeSize < 12) codeSize++;
      }
      prev = code; // کدِ خروجی‌داده‌شده (در KwKwK برابر با کد تازه‌افزوده‌شده)
    }
    return out;
  }

  function deinterlace(indices, w, h) {
    var out = new Uint8Array(indices.length);
    var srcPos = 0;
    var passes = [[0, 8], [4, 8], [2, 4], [1, 2]];
    for (var p = 0; p < passes.length; p++) {
      for (var y = passes[p][0]; y < h; y += passes[p][1]) {
        if (srcPos + w <= indices.length) out.set(indices.subarray(srcPos, srcPos + w), y * w);
        srcPos += w;
      }
    }
    return out;
  }

  function parseGif(buf) {
    var d = new Uint8Array(buf), dv = new DataView(buf);
    if (d.length < 14 || d[0] !== 0x47 || d[1] !== 0x49 || d[2] !== 0x46)
      throw new Error(L('فایل انتخاب‌شده GIF معتبر نیست.'));
    var ver = String.fromCharCode(d[3], d[4], d[5]);
    if (ver !== '87a' && ver !== '89a') throw new Error(L('نسخه این GIF پشتیبانی نمی‌شود.'));
    var pos = 6;
    var width = dv.getUint16(pos, true); pos += 2;
    var height = dv.getUint16(pos, true); pos += 2;
    var packed = d[pos]; pos += 3; // پرچم‌ها + رنگ بک‌گراند + نسبت ابعاد
    var gct = null;
    if (packed & 0x80) {
      var gctLen = 3 * (2 << (packed & 7));
      if (pos + gctLen > d.length) throw new Error(L('جدول رنگ GIF خراب است.'));
      gct = d.subarray(pos, pos + gctLen);
      pos += gctLen;
    }
    if (!width || !height) throw new Error(L('ابعاد GIF معتبر نیست.'));

    var loop = 1, images = [], gce = null;
    while (pos < d.length) {
      var b = d[pos];
      if (b === 0x21) { // بلوک اکستنشن
        var label = d[pos + 1];
        pos += 2;
        if (label === 0xF9) { // کنترل انتقال (تأخیر/شفافیت/disposal)
          if (pos + 6 <= d.length && d[pos] >= 4) {
            gce = {
              disposal: (d[pos + 1] >> 2) & 7,
              delay: dv.getUint16(pos + 2, true),
              transparent: (d[pos + 1] & 1) ? d[pos + 4] : -1
            };
          }
          pos += 1 + d[pos];
          while (pos < d.length && d[pos] !== 0) pos += 1 + d[pos];
          if (pos < d.length) pos++;
        } else if (label === 0xFF && pos + 1 < d.length) { // افزونه برنامه (NETSCAPE برای حلقه)
          var asz = d[pos];
          var app = String.fromCharCode.apply(null, Array.prototype.slice.call(d.subarray(pos + 1, pos + 1 + asz)));
          pos += 1 + asz;
          var sub = null;
          while (pos < d.length && d[pos] !== 0) {
            var sl = d[pos];
            if (sub === null) sub = d.subarray(pos + 1, pos + 1 + sl);
            pos += 1 + sl;
          }
          if (pos < d.length) pos++;
          if (sub && sub.length >= 3 && sub[0] === 1 &&
              (app.indexOf('NETSCAPE') === 0 || app.indexOf('ANIMEXTS') === 0)) {
            loop = sub[1] | (sub[2] << 8);
          }
        } else {
          while (pos < d.length && d[pos] !== 0) pos += 1 + d[pos];
          if (pos < d.length) pos++;
        }
      } else if (b === 0x2C && pos + 10 <= d.length) { // توصیف تصویر
        var im = {
          left: dv.getUint16(pos + 1, true),
          top: dv.getUint16(pos + 3, true),
          iw: dv.getUint16(pos + 5, true),
          ih: dv.getUint16(pos + 7, true),
          interlace: !!(d[pos + 9] & 0x40),
          lct: null, minCode: 0, data: null,
          disposal: 0, delay: 0, transparent: -1
        };
        var ipacked = d[pos + 9];
        pos += 10;
        if (ipacked & 0x80) {
          var lctLen = 3 * (2 << (ipacked & 7));
          im.lct = d.subarray(pos, pos + lctLen);
          pos += lctLen;
        }
        im.minCode = d[pos]; pos++;
        var start = pos;
        while (pos < d.length && d[pos] !== 0) pos += 1 + d[pos];
        var end = pos;
        if (pos < d.length) pos++; // بایت پایان بلوک‌ها
        if (im.iw && im.ih) {
          var parts = [], p2 = start;
          while (p2 < end) { // بلوک‌های زیرداده با بایت اندازه از هم جدا می‌شوند
            var l2 = d[p2];
            parts.push(d.subarray(p2 + 1, p2 + 1 + l2));
            p2 += 1 + l2;
          }
          im.data = parts.length === 1 ? parts[0] : concatBytes(parts);
          if (gce) {
            im.disposal = gce.disposal;
            im.delay = gce.delay;
            im.transparent = gce.transparent;
            gce = null;
          }
          images.push(im);
        }
      } else if (b === 0x3B) { // پایان فایل
        break;
      } else {
        pos++;
      }
    }
    if (!images.length) throw new Error(L('فریمی در این GIF پیدا نشد.'));
    return { width: width, height: height, loop: loop, images: images, gct: gct };
  }

  /* ------------------- ترکیب فریم‌ها و خروجی WebP متحرک ------------------- */
  function clearGifRect(canvasData, W, H, r) {
    for (var y = r.top; y < r.top + r.ih; y++) {
      if (y < 0 || y >= H) continue;
      for (var x = r.left; x < r.left + r.iw; x++) {
        if (x < 0 || x >= W) continue;
        var di = (y * W + x) * 4;
        canvasData[di] = canvasData[di + 1] = canvasData[di + 2] = canvasData[di + 3] = 0;
      }
    }
  }

  function compositeGifFrame(canvasData, W, H, im, gct) {
    var pal = im.lct || gct;
    if (!pal || !im.data) return;
    var indices = lzwDecode(im.minCode, im.data, im.iw * im.ih);
    if (im.interlace) indices = deinterlace(indices, im.iw, im.ih);
    var trans = im.transparent;
    for (var y = 0; y < im.ih; y++) {
      var sy = im.top + y;
      if (sy < 0 || sy >= H) continue;
      for (var x = 0; x < im.iw; x++) {
        var idx = indices[y * im.iw + x];
        if (idx === trans) continue;
        var pi = idx * 3;
        if (pi + 2 >= pal.length) continue;
        var sx = im.left + x;
        if (sx < 0 || sx >= W) continue;
        var di = (sy * W + sx) * 4;
        canvasData[di] = pal[pi];
        canvasData[di + 1] = pal[pi + 1];
        canvasData[di + 2] = pal[pi + 2];
        canvasData[di + 3] = 255;
      }
    }
  }

  // هر فریم را روی بوم کامل ترکیب می‌کند و به onFrame می‌دهد (تا حافظه اشغال نشود)
  function renderGifFrames(gif, onFrame) {
    var W = gif.width, H = gif.height;
    var data = new Uint8ClampedArray(W * H * 4);
    var canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');
    var frameImg = ctx.createImageData(W, H);
    var saved = null, prev = null, count = 0;
    var chain = Promise.resolve();

    gif.images.forEach(function (im) {
      chain = chain.then(function () {
        if (prev) { // اجرای disposal فریم قبلی
          if (prev.disposal === 2) clearGifRect(data, W, H, prev);
          else if (prev.disposal === 3 && saved) data.set(saved);
        }
        if (im.disposal === 3) {
          if (!saved) saved = new Uint8ClampedArray(data.length);
          saved.set(data);
        }
        compositeGifFrame(data, W, H, im, gif.gct);
        prev = im;

        var delay = im.delay * 10;
        if (delay < 20) delay = 100; // مثل مرورگرها: تأخیر خیلی کوتاه → ۱۰۰ میلی‌ثانیه
        frameImg.data.set(data);
        ctx.putImageData(frameImg, 0, 0);
        count++;
        return onFrame(canvas, delay, count, gif.images.length);
      });
    });

    return chain.then(function () { return count; });
  }

  // استخراج بلوک‌های VP8/VP8L و ALPH از خروجی toBlob مرورگر
  function extractWebpFrame(buf) {
    var u8 = new Uint8Array(buf), dv = new DataView(buf);
    if (u8.length < 12 || u8[0] !== 0x52 || u8[1] !== 0x49 || u8[2] !== 0x46 || u8[3] !== 0x46 ||
        u8[8] !== 0x57 || u8[9] !== 0x45 || u8[10] !== 0x42 || u8[11] !== 0x50)
      throw new Error(L('خروجی WebP نامعتبر است.'));
    var pos = 12, alpha = null, vp8 = null, vp8l = null;
    while (pos + 8 <= u8.length) {
      var fcc = String.fromCharCode(u8[pos], u8[pos + 1], u8[pos + 2], u8[pos + 3]);
      var size = dv.getUint32(pos + 4, true);
      var start = pos + 8;
      if (start + size > u8.length) break;
      if (fcc === 'ALPH') alpha = u8.subarray(start, start + size);
      else if (fcc === 'VP8 ') vp8 = u8.subarray(start, start + size);
      else if (fcc === 'VP8L') vp8l = u8.subarray(start, start + size);
      pos = start + size + (size & 1);
    }
    if (!vp8 && !vp8l) throw new Error(L('کدگذاری WebP ناموفق بود.'));
    return { alpha: alpha, vp8: vp8, vp8l: vp8l };
  }

  // ساخت کانتینر WebP متحرک (VP8X + ANIM + ANMFها)
  function buildAnimatedWebP(frames, loop, w, h) {
    var hasAlpha = false, i;
    for (i = 0; i < frames.length; i++) if (frames[i].alpha) { hasAlpha = true; break; }

    var vp8x = new Uint8Array(10);
    vp8x[0] = 0x02 | (hasAlpha ? 0x10 : 0); // ANIM (+ ALPHA در صورت وجود)
    writeU24(vp8x, 4, w - 1);
    writeU24(vp8x, 7, h - 1);

    var anim = new Uint8Array(6); // بک‌گراند شفاف + تعداد حلقه
    anim[4] = loop & 255;
    anim[5] = (loop >> 8) & 255;

    var chunks = [riffChunk('VP8X', vp8x), riffChunk('ANIM', anim)];
    frames.forEach(function (fr) {
      var head = new Uint8Array(16);
      writeU24(head, 6, w - 1);
      writeU24(head, 9, h - 1);
      writeU24(head, 12, Math.max(1, Math.min(0xFFFFFF, fr.delay)));
      head[15] = 0x02; // بدون آمیختن + بدون پاک‌سازی: هر فریم کامل روی بوم می‌نشیند
      var body = [head];
      if (fr.alpha) body.push(riffChunk('ALPH', fr.alpha));
      body.push(riffChunk(fr.vp8l ? 'VP8L' : 'VP8 ', fr.vp8l || fr.vp8));
      chunks.push(riffChunk('ANMF', concatBytes(body)));
    });

    var bodyAll = concatBytes(chunks);
    var out = new Uint8Array(12 + bodyAll.length);
    out[0] = 0x52; out[1] = 0x49; out[2] = 0x46; out[3] = 0x46; // RIFF
    var riffSize = 4 + bodyAll.length;
    out[4] = riffSize & 255; out[5] = (riffSize >> 8) & 255;
    out[6] = (riffSize >> 16) & 255; out[7] = (riffSize >> 24) & 255;
    out[8] = 0x57; out[9] = 0x45; out[10] = 0x42; out[11] = 0x50; // WEBP
    out.set(bodyAll, 12);
    return new Blob([out], { type: 'image/webp' });
  }

  var MAX_GIF_FRAMES = 500;

  function processGifAnim(file, index, onProg) {
    var quality = +el.quality.value / 100;
    return file.arrayBuffer()
      .then(parseGif)
      .then(function (gif) {
        if (gif.images.length < 2) return processStill(file, index); // تک‌فریمی: مثل قبل
        if (gif.images.length > MAX_GIF_FRAMES)
          throw new Error(L('این گیف بیش از {n} فریم دارد و پشتیبانی نمی‌شود.', { n: faNum(MAX_GIF_FRAMES) }));
        if (gif.width * gif.height > 64000000)
          throw new Error(L('ابعاد این گیف برای پردازش در مرورگر بیش از حد بزرگ است.'));

        var encoded = [], outW = 0, outH = 0;
        return renderGifFrames(gif, function (frameCanvas, delay, n, total) {
          return renderGeometry(frameCanvas, frameCanvas.width, frameCanvas.height)
            .then(function (r) {
              outW = r.canvas.width; outH = r.canvas.height;
              var octx = r.canvas.getContext('2d');
              octx.filter = 'none';
              sharpenCanvas(r.canvas, +$('sharpen').value);
              applyWatermark(octx, r.canvas.width, r.canvas.height);
              return encode(r.canvas, 'image/webp', quality);
            })
            .then(function (blob) {
              if (!blob || blob.type !== 'image/webp')
                throw new Error(L('خروجی WebP متحرک در این مرورگر پشتیبانی نمی‌شود.'));
              return blob.arrayBuffer();
            })
            .then(function (buf) {
              var parts = extractWebpFrame(buf);
              encoded.push({ alpha: parts.alpha, vp8: parts.vp8, vp8l: parts.vp8l, delay: delay });
              if (onProg) onProg(n / total);
            });
        }).then(function () {
          var blob = buildAnimatedWebP(encoded, gif.loop, outW, outH);
          return {
            origName: file.name,
            origSize: file.size,
            origFile: file,
            blob: blob,
            type: 'image/webp',
            ext: 'webp',
            srcW: gif.width, srcH: gif.height,
            w: outW, h: outH,
            outName: applyTemplate(file.name, index, outW, outH, 'webp'),
            wasHeic: false
          };
        });
      });
  }

  /* ------------------------------- rendering ------------------------------ */
  function releaseUrls() {
    state.urls.forEach(function (u) { URL.revokeObjectURL(u); });
    state.urls = [];
  }

  function extractPalette(canvas, count) {
    var c = document.createElement('canvas');
    c.width = 64; c.height = 64;
    var ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(canvas, 0, 0, 64, 64);
    var data;
    try { data = ctx.getImageData(0, 0, 64, 64).data; } catch (e) { return []; }
    var buckets = {};
    for (var i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 20) continue;
      var key = (data[i] >> 4) + ',' + (data[i + 1] >> 4) + ',' + (data[i + 2] >> 4);
      var b = buckets[key] || { n: 0, r: 0, g: 0, b: 0 };
      b.n++; b.r += data[i]; b.g += data[i + 1]; b.b += data[i + 2];
      buckets[key] = b;
    }
    return Object.keys(buckets)
      .map(function (k) { return buckets[k]; })
      .sort(function (x, y) { return y.n - x.n; })
      .slice(0, count || 6)
      .map(function (b) {
        return '#' + [b.r, b.g, b.b].map(function (v) {
          return Math.round(v / b.n).toString(16).padStart(2, '0');
        }).join('');
      });
  }

  function render() {
    el.list.innerHTML = '';
    releaseUrls();

    var ok = 0, origTotal = 0, outTotal = 0, fail = 0;

    state.results.forEach(function (r, i) {
      var item = document.createElement('article');
      item.className = 'result-item';

      if (r.error) {
        fail++;
        item.innerHTML =
          '<div class="result-thumb"><svg width="24" height="24" aria-hidden="true"><use href="#i-alert"/></svg></div>' +
          '<div class="result-meta"><div class="result-name">' + esc(r.origName) + '</div>' +
          '<div class="result-sizes"><span style="color:var(--danger)">' + esc(r.error) + '</span></div></div>' +
          '<div class="result-actions"></div>';
        el.list.appendChild(item);
        return;
      }

      ok++;
      origTotal += r.origSize;
      outTotal += r.blob.size;

      var saved = r.origSize - r.blob.size;
      var pct = r.origSize ? (saved / r.origSize * 100) : 0;
      var cls = pct > 2 ? 'good' : (pct < -2 ? 'bad' : 'same');
      var url = URL.createObjectURL(r.blob);
      state.urls.push(url);
      r.url = url;
      var srcFmt = (r.origName.split('.').pop() || '').toUpperCase();
      var total = r.w * r.h;

      item.innerHTML =
        '<div class="result-thumb"><img src="' + url + '" alt="' + esc(L('پیش‌نمایش {name}', { name: r.outName })) + '"></div>' +
        '<div class="result-meta">' +
          '<div class="result-name">' + esc(r.outName) +
            (srcFmt ? '<span class="tag' + (r.wasHeic ? ' tag-heic' : '') + '">' + esc(srcFmt) + '</span>' : '') + '</div>' +
          '<div class="result-sizes">' +
            '<span>' + L('اصلی: ') + '<b>' + bytes(r.origSize) + '</b></span>' +
            '<span>' + L('خروجی: ') + '<b>' + bytes(r.blob.size) + '</b></span>' +
            '<span>' + L('تغییر: ') + '<span class="delta ' + cls + '">' + (pct >= 0 ? '▼' : '▲') + ' ' +
              Math.abs(pct).toFixed(1) + pctSym() + '</span></span>' +
            '<span>' + r.srcW + '×' + r.srcH + ' ← <b>' + r.w + '×' + r.h + '</b></span>' +
            '<span>' + r.ext.toUpperCase() + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="result-actions">' +
          '<a class="mini-btn primary" download="' + esc(r.outName) + '" href="' + url + '">' +
            '<svg width="15" height="15" aria-hidden="true"><use href="#i-download"/></svg>' + L('دانلود') + '</a>' +
          '<button class="mini-btn" data-compare="' + i + '" type="button">' +
            '<svg width="15" height="15" aria-hidden="true"><use href="#i-eye"/></svg>' + L('مقایسه') + '</button>' +
          '<button class="mini-btn icon" data-copy="' + i + '" type="button" aria-label="' + L('کپی در کلیپ‌بورد') + '">' +
            '<svg width="15" height="15" aria-hidden="true"><use href="#i-copy"/></svg></button>' +
        '</div>';

      item.querySelector('[data-compare]').addEventListener('click', function () { openCompare(i); });
      item.querySelector('[data-copy]').addEventListener('click', function () { copyResult(i); });
      el.list.appendChild(item);
    });

    el.results.hidden = state.results.length === 0;
    if (ok) {
      var savedPct = origTotal ? (1 - outTotal / origTotal) * 100 : 0;
      el.summary.innerHTML = L('{n} فایل موفق', { n: '<b>' + faNum(ok) + '</b>' }) +
        (fail ? ' · ' + L('{n} ناموفق', { n: '<b>' + faNum(fail) + '</b>' }) : '') +
        ' · ' + bytes(origTotal) + ' ← <b>' + bytes(outTotal) + '</b>';

      var mp = (origTotal && outTotal) ? (origTotal / outTotal) : 1;
      el.stats.innerHTML = '';
      [
        { k: L('تعداد فایل'), v: faNum(ok), c: '' },
        { k: L('حجم اولیه'), v: bytes(origTotal), c: '' },
        { k: L('حجم نهایی'), v: bytes(outTotal), c: '' },
        { k: L('میانگین فشرده‌سازی'), v: savedPct.toFixed(1) + pctSym(), c: savedPct > 0 ? 'good' : 'accent' }
      ].forEach(function (s) {
        var d = document.createElement('div');
        d.className = 'stat';
        d.innerHTML = '<div class="stat-k">' + esc(s.k) + '</div><div class="stat-v ' + s.c + '">' + esc(s.v) + '</div>';
        el.stats.appendChild(d);
      });
    } else {
      el.summary.textContent = '';
      el.stats.innerHTML = '';
    }
    syncButtons();
  }

  /* ------------------------------ processing ------------------------------ */
  el.btnProcess.addEventListener('click', function () {
    if (!state.files.length || state.busy) return;
    showErr('');
    state.results = [];
    state.busy = true;
    syncButtons();
    setProg(0, true);

    var done = 0;
    var chain = Promise.resolve();

    state.files.forEach(function (f, i) {
      chain = chain.then(function () {
        return processOne(f, i, function (frac) {
            setProg(((i + frac) / state.files.length) * 100, true);
          })
          .catch(function (e) { return { origName: f.name, error: e.message || String(e) }; })
          .then(function (r) {
            state.results.push(r);
            done++;
            setProg((done / state.files.length) * 100, true);
            render();
          });
      });
    });

    chain.then(function () {
      state.busy = false;
      setProg(100, false);
      syncButtons();
      var failed = state.results.filter(function (r) { return r.error; });
      if (failed.length) {
        showErr(L('{n} فایل پردازش نشد: {names}', {
          n: faNum(failed.length),
          names: joinList(failed.map(function (f) { return f.origName; }))
        }));
      } else {
        toast(L('پردازش {n} فایل کامل شد', { n: faNum(state.results.length) }));
      }
    });
  });

  el.btnClear.addEventListener('click', function () {
    state.files = [];
    state.results = [];
    render();
    showErr('');
    setProg(0, false);
    syncButtons();
    toast(L('همه چیز پاک شد'));
  });

  /* ------------------------------ copy to cb ------------------------------ */
  function copyResult(i) {
    var r = state.results[i];
    if (!r || r.error || !navigator.clipboard || !window.ClipboardItem) {
      toast(L('کپی در کلیپ‌بورد پشتیبانی نمی‌شود'));
      return;
    }
    var type = r.type === 'image/jpeg' ? 'image/png' : r.type;
    navigator.clipboard.write([new ClipboardItem({ [type]: r.blob })])
      .then(function () { toast(L('در کلیپ‌بورد کپی شد')); })
      .catch(function () { toast(L('کپی ناموفق بود')); });
  }

  /* ------------------------------ compare modal --------------------------- */
  var cmp = { beforeUrl: null };

  function makeBefore(file) {
    return (isHeic(file) ? decodeHeic(file, 'image/png') : Promise.resolve(file))
      .then(loadImage)
      .then(function (img) {
        var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
        var sc = Math.min(1, 1400 / Math.max(w, h));
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * sc));
        c.height = Math.max(1, Math.round(h * sc));
        var ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, c.width, c.height);
        return c.toDataURL('image/png');
      })
      .catch(function () { return ''; });
  }

  function applySplit(pct) {
    var before = $('cmpBefore'), bar = $('cmpBar');
    var rtl = document.documentElement.getAttribute('dir') === 'rtl';
    var hide = 100 - pct;
    before.style.clipPath = rtl ? 'inset(0 0 0 ' + hide + '%)' : 'inset(0 ' + hide + '% 0 0)';
    bar.style.insetInlineStart = pct + '%';
    bar.setAttribute('aria-valuenow', Math.round(pct));
  }

  function openCompare(i) {
    var r = state.results[i];
    if (!r || r.error) return;
    $('cmpAfter').src = r.url || '';
    $('cmpBefore').removeAttribute('src');
    $('palette').innerHTML = '<span class="palette-label">' + L('در حال استخراج پالت…') + '</span>';
    el.modal.hidden = false;
    document.body.style.overflow = 'hidden';
    applySplit(50);

    makeBefore(r.origFile).then(function (url) {
      if (el.modal.hidden) return;
      $('cmpBefore').src = url;
    });

    loadImage(r.blob).then(function (img) {
      if (el.modal.hidden) return;
      var c = document.createElement('canvas');
      c.width = img.naturalWidth; c.height = img.naturalHeight;
      c.getContext('2d').drawImage(img, 0, 0);
      var colors = extractPalette(c, 6);
      var wrap = $('palette');
      wrap.innerHTML = '';
      if (!colors.length) { wrap.innerHTML = '<span class="palette-label">' + L('پالتی یافت نشد') + '</span>'; return; }
      colors.forEach(function (hex) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'palette-swatch';
        b.style.background = hex;
        b.title = L('{hex} — کلیک برای کپی', { hex: hex });
        b.setAttribute('aria-label', L('کپی رنگ {hex}', { hex: hex }));
        b.addEventListener('click', function () {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(hex).then(function () { toast(L('{hex} کپی شد', { hex: hex })); });
          }
        });
        wrap.appendChild(b);
      });
      var lbl = document.createElement('span');
      lbl.className = 'palette-label';
      lbl.textContent = L('پالت رنگ غالب — برای کپی کلیک کنید');
      wrap.appendChild(lbl);
    }).catch(function () {});
  }

  function closeCompare() {
    el.modal.hidden = true;
    document.body.style.overflow = '';
    if (cmp.beforeUrl) { URL.revokeObjectURL(cmp.beforeUrl); cmp.beforeUrl = null; }
  }
  $$('[data-close]').forEach(function (n) { n.addEventListener('click', closeCompare); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !el.modal.hidden) closeCompare();
  });

  /* compare dragging */
  (function () {
    var box = $('compare'), bar = $('cmpBar');
    var dragging = false;

    function setPos(clientX) {
      var r = box.getBoundingClientRect();
      var ratio = (clientX - r.left) / r.width;
      ratio = Math.max(0, Math.min(1, ratio));
      var rtl = document.documentElement.getAttribute('dir') === 'rtl';
      applySplit(rtl ? (1 - ratio) * 100 : ratio * 100);
    }
    box.addEventListener('pointerdown', function (e) {
      dragging = true;
      try { box.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      setPos(e.clientX);
    });
    box.addEventListener('pointermove', function (e) { if (dragging) setPos(e.clientX); });
    box.addEventListener('pointerup', function () { dragging = false; });
    box.addEventListener('pointercancel', function () { dragging = false; });
    bar.addEventListener('keydown', function (e) {
      var cur = +bar.getAttribute('aria-valuenow');
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        var d = e.key === 'ArrowLeft' ? -4 : 4;
        applySplit(Math.max(0, Math.min(100, cur + d)));
      }
    });
  })();

  /* --------------------------------- SVG ---------------------------------- */
  var SVG_BG = [
    { v: 'transparent', n: 'شفاف' },
    { v: '#FFFFFF', n: 'سفید' },
    { v: '#000000', n: 'مشکی' },
    { v: '#FDF4E3', n: 'کرم' },
    { v: '#000727', n: 'سرمه‌ای' }
  ];

  var SAMPLE_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160" width="240" height="160">',
    '  <defs>',
    '    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0" stop-color="#5D9CC7"/>',
    '      <stop offset=".55" stop-color="#F9C059"/>',
    '      <stop offset="1" stop-color="#E0CEAC"/>',
    '    </linearGradient>',
    '  </defs>',
    '  <rect width="240" height="160" rx="28" fill="url(#g)"/>',
    '  <circle cx="80" cy="66" r="18" fill="#000727"/>',
    '  <path d="M38 126l38-40 24 24 20-18 44 34" fill="none" stroke="#000727"',
    '        stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
    '</svg>'
  ].join('\n');

  var svgState = {
    root: null, clean: '', img: null, url: null,
    bw: 0, bh: 0, bg: 'transparent', timer: null
  };

  var SVG_BAD = /^(script|foreignobject|iframe|object|embed|handler|audio|video|canvas|meta|link|base)$/i;

  function svgCleanAttrs(node) {
    if (!node.attributes) return;
    for (var i = node.attributes.length - 1; i >= 0; i--) {
      var a = node.attributes[i];
      var name = a.name.toLowerCase();
      var val = a.value || '';
      if (name.indexOf('on') === 0) { node.removeAttribute(a.name); continue; }
      if (name === 'href' || name === 'xlink:href' || name === 'src') {
        if (!/^(#|data:image\/)/i.test(val.trim())) node.removeAttribute(a.name);
        continue;
      }
      if (name === 'style' && /url\(\s*['"]?(https?:|\/\/)/i.test(val)) node.removeAttribute(a.name);
    }
  }

  function svgWalk(node) {
    var kids = Array.prototype.slice.call(node.childNodes);
    kids.forEach(function (n) {
      if (n.nodeType === 8) { n.parentNode.removeChild(n); return; }
      if (n.nodeType !== 1) return;
      var tag = n.nodeName.toLowerCase();
      if (SVG_BAD.test(tag)) { n.parentNode.removeChild(n); return; }
      if (tag === 'style') {
        n.textContent = n.textContent
          .replace(/@import[^;]+;?/gi, '')
          .replace(/url\(\s*['"]?(https?:|\/\/)[^)]*\)/gi, 'none');
      }
      if (tag === 'image') {
        var ih = n.getAttribute('href') || n.getAttribute('xlink:href') || '';
        if (ih && !/^data:image\//i.test(ih.trim())) { n.parentNode.removeChild(n); return; }
      }
      if (tag === 'use') {
        var uh = (n.getAttribute('href') || n.getAttribute('xlink:href') || '').trim();
        if (uh && uh.charAt(0) !== '#') { n.parentNode.removeChild(n); return; }
      }
      svgCleanAttrs(n);
      svgWalk(n);
    });
  }

  function svgMeasure(root) {
    var vbAttr = (root.getAttribute('viewBox') || '').trim();
    var vw = 0, vh = 0;
    if (vbAttr) {
      var p = vbAttr.split(/[\s,]+/).map(parseFloat);
      if (p.length === 4 && p[2] > 0 && p[3] > 0) { vw = p[2]; vh = p[3]; }
    }
    var rawW = root.getAttribute('width') || '';
    var rawH = root.getAttribute('height') || '';
    var w = rawW.indexOf('%') === -1 ? parseFloat(rawW) : 0;
    var h = rawH.indexOf('%') === -1 ? parseFloat(rawH) : 0;
    if (!(w > 0)) w = vw;
    if (!(h > 0)) h = vh;
    if (!(w > 0) && !(h > 0)) { w = 300; h = 150; }
    else if (!(w > 0)) w = h;
    else if (!(h > 0)) h = w;
    return { w: w, h: h };
  }

  function svgParse(text) {
    var src = String(text || '').trim();
    if (!src) throw new Error(L('کد SVG خالی است.'));
    var start = src.search(/<svg[\s>]/i);
    if (start < 0) throw new Error(L('تگ <svg> در کد پیدا نشد.'));
    var end = src.lastIndexOf('</svg>');
    src = end > start ? src.slice(start, end + 6) : src.slice(start);

    var doc = new DOMParser().parseFromString(src, 'image/svg+xml');
    if (doc.getElementsByTagName('parsererror').length) {
      throw new Error(L('کد SVG معتبر نیست — ساختار XML خراب است.'));
    }
    var root = doc.documentElement;
    if (!root || root.nodeName.toLowerCase() !== 'svg') {
      throw new Error(L('ریشه‌ی سند باید تگ <svg> باشد.'));
    }
    svgCleanAttrs(root);
    svgWalk(root);
    root.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

    var m = svgMeasure(root);
    return { root: root, w: m.w, h: m.h };
  }

  function svgOut() {
    var bw = svgState.bw, bh = svgState.bh;
    if (!(bw > 0) || !(bh > 0)) return null;
    var custom = parseInt(el.svgWidth.value, 10);
    var scale = parseInt(el.svgScale.value, 10) || 1;
    var w = custom > 0 ? custom : Math.round(bw * scale);
    w = Math.max(1, Math.min(12000, w));
    var h = Math.max(1, Math.round(w * bh / bw));
    // سقف ایمن برای حافظه‌ی canvas (حدود ۲۴ مگاپیکسل)
    var area = w * h;
    if (area > 24000000) {
      var k = Math.sqrt(24000000 / area);
      w = Math.max(1, Math.floor(w * k));
      h = Math.max(1, Math.floor(h * k));
    }
    return { w: w, h: h };
  }

  function svgMeta() {
    var o = svgOut();
    if (!o || !svgState.clean) { el.svgMeta.textContent = ''; return; }
    var size = 0;
    try { size = new Blob([svgState.clean]).size; } catch (e) { /* ignore */ }
    el.svgMeta.textContent = faNum(o.w) + ' × ' + faNum(o.h) + ' px · ' + bytes(size);
  }

  function svgFail(msg) {
    if (svgState.url) { URL.revokeObjectURL(svgState.url); svgState.url = null; }
    svgState.root = null; svgState.clean = ''; svgState.img = null;
    svgState.bw = 0; svgState.bh = 0;
    el.svgStage.classList.add('is-error');
    el.svgStage.innerHTML = '<p class="svg-empty">' + esc(msg) + '</p>';
    el.svgMeta.textContent = '';
    el.svgPng.disabled = true;
    el.svgSave.disabled = true;
    el.svgCopy.disabled = true;
  }

  function svgReset() {
    if (svgState.url) { URL.revokeObjectURL(svgState.url); svgState.url = null; }
    svgState.root = null; svgState.clean = ''; svgState.img = null;
    svgState.bw = 0; svgState.bh = 0;
    el.svgStage.classList.remove('is-error');
    el.svgStage.innerHTML = '<p class="svg-empty">' + L('هنوز کدی وارد نشده است') + '</p>';
    el.svgMeta.textContent = '';
    el.svgPng.disabled = true;
    el.svgSave.disabled = true;
    el.svgCopy.disabled = true;
  }

  function svgRender() {
    var code = el.svgCode.value;
    if (!code.trim()) { svgReset(); return; }

    var parsed;
    try {
      parsed = svgParse(code);
    } catch (e) {
      svgFail(e.message || L('کد SVG قابل خواندن نیست.'));
      return;
    }

    parsed.root.setAttribute('width', Math.round(parsed.w));
    parsed.root.setAttribute('height', Math.round(parsed.h));

    var ser;
    try {
      ser = new XMLSerializer().serializeToString(parsed.root);
    } catch (e) {
      svgFail(L('سریال‌سازی SVG ناموفق بود.'));
      return;
    }

    var blob = new Blob([ser], { type: 'image/svg+xml;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var img = new Image();

    img.onload = function () {
      if (svgState.url) URL.revokeObjectURL(svgState.url);
      svgState.url = url;
      svgState.img = img;
      svgState.root = parsed.root;
      svgState.clean = ser;
      svgState.bw = parsed.w;
      svgState.bh = parsed.h;

      el.svgStage.classList.remove('is-error');
      el.svgStage.innerHTML = '';
      var preview = document.createElement('img');
      preview.src = url;
      preview.alt = L('پیش‌نمایش SVG');
      el.svgStage.appendChild(preview);

      el.svgPng.disabled = false;
      el.svgSave.disabled = false;
      el.svgCopy.disabled = false;
      svgMeta();
    };

    img.onerror = function () {
      URL.revokeObjectURL(url);
      svgFail(L('این کد در مرورگر رندر نشد — ساختار SVG را بررسی کنید.'));
    };

    img.src = url;
  }

  function svgSafeName() {
    var n = (el.svgName.value || '').trim().replace(/\.(svg|png)$/i, '').replace(/[\\/:*?"<>|]/g, '_');
    return n || 'icon';
  }

  function svgDownload(blob, name) {
    var u = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = u;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(u); }, 5000);
  }

  function svgPngBlob(cb) {
    var o = svgOut();
    if (!o || !svgState.img) return;
    var c = document.createElement('canvas');
    c.width = o.w;
    c.height = o.h;
    var ctx = c.getContext('2d');
    if (svgState.bg !== 'transparent') {
      ctx.fillStyle = svgState.bg;
      ctx.fillRect(0, 0, o.w, o.h);
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(svgState.img, 0, 0, o.w, o.h);
    c.toBlob(function (b) { cb(b, o); }, 'image/png');
  }

  function svgLoadFile(file) {
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) { showErr(L('فایل SVG بزرگ‌تر از ۴ مگابایت است.')); return; }
    var fr = new FileReader();
    fr.onload = function () {
      el.svgCode.value = String(fr.result || '');
      el.svgName.value = (file.name || 'icon').replace(/\.svg$/i, '') || 'icon';
      selectTab('svg');
      svgRender();
      toast(L('فایل SVG بارگذاری شد'));
    };
    fr.onerror = function () { showErr(L('خواندن فایل SVG ناموفق بود.')); };
    fr.readAsText(file);
  }

  /* SVG background swatches */
  function buildSvgBg() {
    el.svgBg.innerHTML = '';
    SVG_BG.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', c.v === svgState.bg ? 'true' : 'false');
      b.setAttribute('aria-label', L('پس‌زمینه {name}', { name: L(c.n) }));
      b.title = L(c.n);
      if (c.v === 'transparent') {
        b.classList.add('swatch-clear');
        b.style.background = 'repeating-conic-gradient(#c9c9d6 0% 25%, #ffffff 0% 50%) 50% / 12px 12px';
      } else {
        b.style.background = c.v;
      }
      b.addEventListener('click', function () {
        svgState.bg = c.v;
        $$('#svgBg .swatch').forEach(function (x) { x.setAttribute('aria-checked', 'false'); });
        b.setAttribute('aria-checked', 'true');
      });
      el.svgBg.appendChild(b);
    });
  }
  buildSvgBg();
  onLang(buildSvgBg);

  /* SVG inputs */
  el.svgCode.addEventListener('input', function () {
    clearTimeout(svgState.timer);
    svgState.timer = setTimeout(svgRender, 420);
  });
  el.svgScale.addEventListener('change', svgMeta);
  el.svgWidth.addEventListener('input', svgMeta);

  el.svgPick.addEventListener('click', function () { el.svgFile.click(); });
  el.svgFile.addEventListener('change', function () {
    svgLoadFile(el.svgFile.files && el.svgFile.files[0]);
    el.svgFile.value = '';
  });
  el.svgSample.addEventListener('click', function () {
    el.svgCode.value = SAMPLE_SVG;
    el.svgName.value = 'gradient-badge';
    svgRender();
    toast(L('نمونه بارگذاری شد'));
  });
  el.svgWipe.addEventListener('click', function () {
    el.svgCode.value = '';
    svgReset();
    el.svgCode.focus();
  });

  [el.svgCode, el.svgStage].forEach(function (node) {
    node.addEventListener('dragover', function (e) { e.preventDefault(); });
    node.addEventListener('drop', function (e) {
      e.preventDefault();
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) svgLoadFile(f);
    });
  });

  el.svgPng.addEventListener('click', function () {
    if (!svgState.img) return;
    svgPngBlob(function (b, o) {
      if (!b) { showErr(L('ساخت PNG ناموفق بود.')); return; }
      svgDownload(b, svgSafeName() + '.png');
      toast(L('PNG آماده شد — {wh}', { wh: faNum(o.w) + '×' + faNum(o.h) }));
    });
  });

  el.svgSave.addEventListener('click', function () {
    if (!svgState.root) return;
    var o = svgOut();
    if (!o) return;
    var clone = svgState.root.cloneNode(true);
    clone.setAttribute('width', o.w);
    clone.setAttribute('height', o.h);
    var text = '<?xml version="1.0" encoding="UTF-8"?>\n' +
      new XMLSerializer().serializeToString(clone);
    svgDownload(new Blob([text], { type: 'image/svg+xml;charset=utf-8' }), svgSafeName() + '.svg');
    toast(L('SVG آماده شد — {wh}', { wh: faNum(o.w) + '×' + faNum(o.h) }));
  });

  el.svgCopy.addEventListener('click', function () {
    if (!svgState.clean) return;
    var text = svgState.clean;

    function legacy() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }

    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      toast(legacy() ? L('کد SVG کپی شد') : L('کپی در این مرورگر پشتیبانی نمی‌شود'));
      return;
    }
    navigator.clipboard.writeText(text)
      .then(function () { toast(L('کد SVG کپی شد')); })
      .catch(function () {
        toast(legacy() ? L('کد SVG کپی شد') : L('کپی ناموفق بود'));
      });
  });

  /* --------------------------------- ZIP ---------------------------------- */
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(u8) {
    var c = 0xFFFFFFFF;
    for (var i = 0; i < u8.length; i++) c = CRC_TABLE[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function makeZip(entries) {
    var enc = new TextEncoder();
    var now = new Date();
    var time = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xFFFF;
    var date = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xFFFF;
    var parts = [], central = [], offset = 0;

    entries.forEach(function (entry) {
      var nameBytes = enc.encode(entry.name);
      var data = entry.data;
      var crc = crc32(data);

      var lh = new Uint8Array(30 + nameBytes.length);
      var lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true); lv.setUint16(10, time, true); lv.setUint16(12, date, true);
      lv.setUint32(14, crc, true); lv.setUint32(18, data.length, true); lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true); lv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);

      var ch = new Uint8Array(46 + nameBytes.length);
      var cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 0x031E, true); cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true); cv.setUint16(10, 0, true); cv.setUint16(12, time, true);
      cv.setUint16(14, date, true); cv.setUint32(16, crc, true); cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true); cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true); cv.setUint16(32, 0, true); cv.setUint16(34, 0, true); cv.setUint16(36, 0, true);
      cv.setUint32(38, (0o100644 << 16) >>> 0, true); cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);

      parts.push(lh, data);
      central.push(ch);
      offset += lh.length + data.length;
    });

    var cdSize = 0;
    for (var i = 0; i < central.length; i++) cdSize += central[i].length;
    var eocd = new Uint8Array(22);
    var ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true); ev.setUint16(4, 0, true); ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true); ev.setUint16(10, entries.length, true);
    ev.setUint32(12, cdSize, true); ev.setUint32(16, offset, true); ev.setUint16(20, 0, true);

    var all = parts.concat(central, [eocd]);
    var total = 0;
    for (var j = 0; j < all.length; j++) total += all[j].length;
    var out = new Uint8Array(total);
    var p = 0;
    for (var q = 0; q < all.length; q++) { out.set(all[q], p); p += all[q].length; }
    return new Blob([out], { type: 'application/zip' });
  }

  el.btnZip.addEventListener('click', function () {
    var ok = state.results.filter(function (r) { return !r.error; });
    if (!ok.length) return;
    var label = el.btnZip.innerHTML;
    el.btnZip.disabled = true;
    el.btnZip.textContent = L('در حال ساخت…');
    Promise.all(ok.map(function (r) {
      return r.blob.arrayBuffer().then(function (buf) {
        return { name: r.outName, data: new Uint8Array(buf) };
      });
    })).then(function (entries) {
      var blob = makeZip(entries);
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'pixelkit-' + ok.length + '-files.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      toast(L('ZIP آماده شد ({size})', { size: bytes(blob.size) }));
    }).catch(function (e) {
      showErr(L('ساخت ZIP ناموفق بود: {msg}', { msg: e.message || e }));
    }).then(function () {
      el.btnZip.innerHTML = label;
      syncButtons();
    });
  });

  /* ------------------------------ shortcuts ------------------------------- */
  document.addEventListener('keydown', function (e) {
    var meta = e.ctrlKey || e.metaKey;
    if (meta && e.key.toLowerCase() === 'o') { e.preventDefault(); el.file.click(); }
    if (meta && e.key === 'Enter') { e.preventDefault(); if (!el.btnProcess.disabled) el.btnProcess.click(); }
  });

  /* --------------------------- language re-render ------------------------- */
  onLang(syncSliders);
  onLang(render);
  onLang(function () {
    /* applyStatic may have rewritten the <output id="svgMeta"> node */
    el.svgMeta = $('svgMeta');
    if (el.svgCode.value.trim()) svgRender(); else svgReset();
  });

  /* ------------------------------ init ------------------------------------ */
  syncSliders();
  syncButtons();
  selectTab('convert');
  applyAccent(state.accent);

  /* --------------------------- service worker ----------------------------- */
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* بدون SW هم کار می‌کند */ });
    });
  }
})();
