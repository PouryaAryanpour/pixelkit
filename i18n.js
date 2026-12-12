/* ============================================================================
   PixelKit — i18n (fa / en)
   Central dictionary keyed by the normalized Persian source text.
   - t(key, vars?)        → translate a string (returns the source in fa)
   - applyStatic()        → translate all [data-i18n*] nodes in the DOM
   - applyLang(lang)      → switch language (html lang/dir + DOM + storage)
   - onLangChange(cb)     → subscribe to language switches
   Loaded before app.js; applyStatic() is idempotent.
   ========================================================================= */
(function () {
  'use strict';

  var LANG_KEY = 'pk-lang';

  /* --------------------------- English dictionary -------------------------- */
  /* Keys are the normalized Persian source (whitespace collapsed + trimmed).  */
  /* Values may contain {placeholders} substituted by t(key, vars).            */
  var EN = {
    /* ---- document / meta ---- */
    'PixelKit — تبدیل HEIC، SVG به PNG و فشرده‌سازی تصویر در مرورگر':
      'PixelKit — HEIC & SVG to PNG conversion and image compression in your browser',
    'تبدیل GIF متحرک به WebP، تبدیل HEIC به JPG/PNG/WebP، تبدیل کد SVG به PNG و SVG، فشرده‌سازی، تغییر اندازه، چرخش، فیلتر و واترمارک — همه در مرورگر. بدون آپلود، بدون سرور، بدون حساب کاربری.':
      'Animated GIF to WebP, HEIC to JPG/PNG/WebP, SVG code to PNG and SVG, compress, resize, rotate, filter and watermark — all in your browser. No upload, no server, no account.',
    'تبدیل heic, heic به jpg, svg به png, تبدیل svg, کد svg, فشرده سازی تصویر, کم حجم کردن عکس, تبدیل عکس آنلاین, واترمارک عکس, تغییر اندازه عکس, image compressor, heic converter, svg converter, webp converter':
      'heic converter, heic to jpg, svg to png, svg converter, svg code, image compressor, compress photo, online image converter, watermark image, resize image, image compressor, heic converter, svg converter, webp converter',
    'PixelKit — تبدیل HEIC، SVG به PNG و فشرده‌سازی تصویر':
      'PixelKit — HEIC & SVG to PNG conversion and image compression',
    'همه‌چیز سمت مرورگر: تبدیل HEIC، GIF متحرک به WebP و SVG، فشرده‌سازی، تغییر اندازه، فیلتر و واترمارک. بدون آپلود.':
      'All in your browser: HEIC, animated GIF to WebP and SVG conversion, compression, resize, filter and watermark. No upload.',
    'همه‌چیز سمت مرورگر. بدون آپلود، بدون سرور، بدون حساب کاربری.':
      'All in your browser. No upload, no server, no account.',

    /* ---- header / nav ---- */
    'پرش به ابزار': 'Skip to the tool',
    'استودیوی تصویر در مرورگر': 'Image studio in your browser',
    'ابزار': 'Tools',
    'امکانات': 'Features',
    'حریم خصوصی': 'Privacy',
    'سؤالات': 'FAQ',
    'رنگ برند': 'Brand color',
    'تغییر رنگ برند': 'Change brand color',
    'روشن / تاریک': 'Light / Dark',
    'تغییر حالت روشن و تاریک': 'Toggle light and dark mode',
    'باز کردن منو': 'Open menu',
    'بستن منو': 'Close menu',
    'English': 'فارسی',
    'تغییر زبان': 'Change language',

    /* ---- hero ---- */
    '<svg width="15" height="15" aria-hidden="true"><use href="#i-bolt-off"/></svg> ۱۰۰٪ داخل مرورگر — بدون یک بایت آپلود':
      '<svg width="15" height="15" aria-hidden="true"><use href="#i-bolt-off"/></svg> 100% in your browser — not a single byte uploaded',
    '۱۰۰٪ داخل مرورگر — بدون یک بایت آپلود':
      '100% in your browser — not a single byte uploaded',
    'تصویرت را <span class="grad-text">حرفه‌ای</span> کن.<br>همین حالا، همین‌جا.':
      'Make your images <span class="grad-text">professional</span>.<br>Right now, right here.',
    'تصویرت را حرفه‌ای کن. همین حالا، همین‌جا.':
      'Make your images professional. Right now, right here.',
    'تبدیل <b>HEIC</b> و کد <b>SVG</b>، فشرده‌سازی تا <b>۹۰٪</b>، تغییر اندازه، چرخش، فیلتر رنگ و واترمارک — همه در مرورگر شما، بدون سرور، بدون حساب کاربری، بدون واترمارک.':
      'Convert <b>HEIC</b> and <b>SVG</b> code, compress up to <b>90%</b>, resize, rotate, color filters and watermark — all in your browser, no server, no account, no watermark.',
    'تبدیل HEIC و کد SVG ، فشرده‌سازی تا ۹۰٪ ، تغییر اندازه، چرخش، فیلتر رنگ و واترمارک — همه در مرورگر شما، بدون سرور، بدون حساب کاربری، بدون واترمارک.':
      'Convert HEIC and SVG code, compress up to 90%, resize, rotate, color filters and watermark — all in your browser, no server, no account, no watermark.',
    '<svg width="18" height="18" aria-hidden="true"><use href="#i-upload"/></svg> شروع کنید':
      '<svg width="18" height="18" aria-hidden="true"><use href="#i-upload"/></svg> Get started',
    'شروع کنید': 'Get started',
    '<svg width="18" height="18" aria-hidden="true"><use href="#i-sparkle"/></svg> چه کارهایی می‌کند؟':
      '<svg width="18" height="18" aria-hidden="true"><use href="#i-sparkle"/></svg> What can it do?',
    'چه کارهایی می‌کند؟': 'What can it do?',
    '<svg width="15" height="15" aria-hidden="true"><use href="#i-lock"/></svg> بدون آپلود':
      '<svg width="15" height="15" aria-hidden="true"><use href="#i-lock"/></svg> No upload',
    'بدون آپلود': 'No upload',
    '<svg width="15" height="15" aria-hidden="true"><use href="#i-shield"/></svg> حذف خودکار EXIF و GPS':
      '<svg width="15" height="15" aria-hidden="true"><use href="#i-shield"/></svg> EXIF and GPS removed automatically',
    'حذف خودکار EXIF و GPS': 'EXIF and GPS removed automatically',
    '<svg width="15" height="15" aria-hidden="true"><use href="#i-zap"/></svg> پردازش دسته‌ای تا ۵۰ فایل':
      '<svg width="15" height="15" aria-hidden="true"><use href="#i-zap"/></svg> Batch processing up to 50 files',
    'پردازش دسته‌ای تا ۵۰ فایل': 'Batch processing up to 50 files',
    '<svg width="15" height="15" aria-hidden="true"><use href="#i-zip"/></svg> خروجی ZIP':
      '<svg width="15" height="15" aria-hidden="true"><use href="#i-zip"/></svg> ZIP output',
    'خروجی ZIP': 'ZIP output',

    /* ---- tabs / tool ---- */
    'تبدیل': 'Convert',
    'فشرده‌سازی': 'Compress',
    'اندازه': 'Resize',
    'ویرایش': 'Edit',
    'واترمارک': 'Watermark',
    'SVG': 'SVG',
    'تبدیل HEIC': 'HEIC convert',
    'تبدیل GIF متحرک به WebP': 'Animated GIF to WebP',
    'کد SVG به PNG و SVG': 'SVG code to PNG and SVG',
    'اندازه‌های آماده شبکه‌های اجتماعی': 'Social media size presets',
    'برش، کشیدن و تغییر نسبت': 'Crop, fit and aspect ratio',
    'چرخش و برگرداندن': 'Rotate and flip',
    'فیلتر رنگ و شارپ': 'Color filters and sharpen',
    'واترمارک متنی': 'Text watermark',
    'فایل‌ها را اینجا رها کنید': 'Drop your files here',
    'HEIC · JPG · PNG · WebP · AVIF · GIF · SVG — تا <b>۵۰ فایل</b> هم‌زمان':
      'HEIC · JPG · PNG · WebP · AVIF · GIF · SVG — up to <b>50 files</b> at once',
    'HEIC · JPG · PNG · WebP · AVIF · GIF · SVG — تا ۵۰ فایل هم‌زمان':
      'HEIC · JPG · PNG · WebP · AVIF · GIF · SVG — up to 50 files at once',
    'کلیک کنید یا <kbd>فایل انتخاب کنید</kbd>':
      'Click or <kbd>choose files</kbd>',
    'فرمت خروجی': 'Output format',
    'خودکار — سبک‌ترین نتیجه': 'Auto — lightest result',
    'JPG — سازگاری کامل': 'JPG — maximum compatibility',
    'WebP — کوچک‌ترین حجم': 'WebP — smallest size',
    'PNG — بدون افت کیفیت': 'PNG — lossless quality',
    'پس‌زمینه شفافیت': 'Transparency background',
    'JPG شفافیت ندارد؛ بخش‌های شفاف با این رنگ پر می‌شوند.':
      'JPG has no transparency; transparent areas are filled with this color.',
    'کیفیت': 'Quality',
    'کیفیت خروجی': 'Output quality',
    'انتخاب هوشمند فرمت': 'Smart format choice',
    'برای هر فایل سبک‌ترین خروجی بین WebP و JPG انتخاب می‌شود':
      'For each file the lightest of WebP and JPG is picked',
    'گیف‌های چندفریمی با حفظ انیمیشن، تأخیر فریم‌ها و شفافیت تبدیل می‌شوند؛ خروجی همیشه WebP متحرک است. گیف تک‌فریمی مثل قبل پردازش می‌شود.':
      'Multi-frame GIFs are converted keeping animation, frame delays and transparency; the output is always animated WebP. Single-frame GIFs are processed as before.',
    'اندازه‌های کوچک‌تر دست‌نخورده می‌مانند.':
      'Smaller sizes are left untouched.',
    'حالت خودکار بین WebP و JPG مقایسه می‌کند و کوچک‌تر را نگه می‌دارد.':
      'Auto mode compares WebP and JPG and keeps the smaller one.',
    'پیش‌تنظیم‌های آماده': 'Ready-made presets',
    'نحوه تطبیق': 'Fit mode',
    'پر کردن و برش مرکزی': 'Fill and center crop',
    'جا دادن کامل با حاشیه': 'Fit entirely with letterboxing',
    'کشیدن بدون تغییر نسبت': 'Stretch without keeping ratio',
    'فقط محدودسازی (بدون تغییر نسبت)': 'Limit only (keep ratio)',
    'عرض': 'Width',
    'ارتفاع': 'Height',
    'فقط عرض / فقط ارتفاع': 'Width only / height only',
    '۱× — اندازه اصلی': '1× — original size',
    '۲× — دو برابر': '2× — double',
    '۳× — سه برابر': '3× — triple',
    '۴× — چهار برابر': '4× — quadruple',
    'مقیاس': 'Scale',
    'عرض دقیق': 'Exact width',
    'پس‌زمینه PNG': 'PNG background',
    'شفاف': 'Transparent',
    'پیش‌نمایش زنده': 'Live preview',
    'دانلود PNG': 'Download PNG',
    'دانلود SVG': 'Download SVG',
    'کپی کد SVG': 'Copy SVG code',
    'پاک کردن': 'Clear',
    'متن واترمارک': 'Watermark text',
    'متن دلخواه روی خروجی': 'Custom text on the output',
    'اندازه': 'Size',
    'موقعیت': 'Position',
    'چپ بالا': 'Top left',
    'وسط بالا': 'Top center',
    'راست بالا': 'Top right',
    'وسط چپ': 'Middle left',
    'وسط': 'Center',
    'وسط راست': 'Middle right',
    'چپ پایین': 'Bottom left',
    'وسط پایین': 'Bottom center',
    'راست پایین': 'Bottom right',
    'رنگ': 'Color',
    'شفافیت': 'Opacity',
    'پیش‌نمایش': 'Preview',
    'افزودن واترمارک': 'Add watermark',
    'روشنایی': 'Brightness',
    'کنتراست': 'Contrast',
    'اشباع': 'Saturation',
    'محو‌شدگی': 'Blur',
    'تغییر فام': 'Hue shift',
    'شارپ': 'Sharpen',
    'اصلی': 'Original',
    'سیاه‌وسفید': 'Black & white',
    'سپیا': 'Sepia',
    'پررنگ': 'Vivid',
    'روشن': 'Bright',
    'سینمایی': 'Cinematic',
    'معکوس': 'Invert',
    'بازنشانی': 'Reset',
    'چرخش ۹۰ درجه': 'Rotate 90°',
    'برگرداندن افقی': 'Flip horizontal',
    'برگرداندن عمودی': 'Flip vertical',
    'برش آزاد': 'Free crop',
    'نسبت': 'Ratio',
    'آزاد': 'Free',
    'مربع': 'Square',
    '۱۶:۹': '16:9',
    '۴:۳': '4:3',
    '۳:۲': '3:2',
    'پردازش': 'Process',
    'دانلود همه (ZIP)': 'Download all (ZIP)',
    'دانلود': 'Download',
    'حذف': 'Remove',
    'شروع': 'Start',
    'سفید': 'White',
    'مشکی': 'Black',
    'سرمه‌ای': 'Navy',
    'طلایی': 'Gold',
    'کرم': 'Cream',
    'سرمه‌ای و طلایی': 'Navy & gold',

    /* ---- sections ---- */
    'امکانات': 'Features',
    'هر فایل، در همان لحظه، روی همان دستگاه.': 'Every file, in the moment, on the same device.',
    'حریم خصوصی': 'Privacy',
    'فایل‌های شما اینترنت را ترک نمی‌کنند.': 'Your files never leave the internet.',
    'سؤالات متداول': 'Frequently asked questions',
    'همه‌چیزی که باید بدانید.': 'Everything you need to know.',
    'اگر SVG شما از &lt;image href="https://…"&gt; استفاده می‌کند، تصویر داخلی اضافه می‌شود تا خروجی تنها باشد.':
      'If your SVG uses &lt;image href="https://…"&gt;, the image is inlined so the output stays self-contained.',

    /* ---- results / dynamic ---- */
    'پردازش': 'Processing',
    'نتایج': 'Results',
    'دانلود همه': 'Download all',
    'در صف': 'Queued',
    'در حال پردازش': 'Processing',
    'آماده': 'Ready',
    'خطا': 'Error',
    'بدون تغییر': 'No change',
    'کوچک‌تر شد': 'Got smaller',
    'بزرگ‌تر شد': 'Got larger',
    'فایل‌ها': 'Files',
    'حجم اصلی': 'Original size',
    'حجم خروجی': 'Output size',
    'صرفه‌جویی': 'Saved',
    'زمان': 'Time',
    'کپی شد': 'Copied',
    'کپی نشد': 'Could not copy',
    'همه شد': 'All done',
    'خطا در پردازش': 'Processing error',
    'فایل پشتیبانی نمی‌شود': 'File not supported',
    'فایل خراب است': 'File is corrupted',
    'حجم فایل از حد مجاز بیشتر است': 'File exceeds the allowed size',
    'فرمت خروجی را انتخاب کنید': 'Choose an output format',
    'متن واترمارک را وارد کنید': 'Enter a watermark text',
    'کد SVG معتبر نیست': 'Invalid SVG code',
    'برای چرخش ابتدا تصویری انتخاب کنید': 'Select an image before rotating',
    'برای برش ابتدا تصویری انتخاب کنید': 'Select an image before cropping',
    'برای فیلتر ابتدا تصویری انتخاب کنید': 'Select an image before filtering',
    'برای واترمارک ابتدا تصویری انتخاب کنید': 'Select an image before watermarking',
    'برای تغییر اندازه ابتدا تصویری انتخاب کنید': 'Select an image before resizing',
    'برای تبدیل ابتدا فایلی انتخاب کنید': 'Select a file before converting',
    'برای فشرده‌سازی ابتدا تصویری انتخاب کنید': 'Select an image before compressing',
    'حداکثر ۵۰ فایل': 'Up to 50 files',
    'فقط فایل تصویری': 'Image files only',
    'فقط GIF متحرک': 'Animated GIF only',
    'فقط فایل SVG': 'SVG files only',
    'فقط فایل HEIC': 'HEIC files only',

    /* ---- aria labels built in JS ---- */
    'رنگ ': 'Color ',
    'موقعیت ': 'Position ',
    'کیفیت ': 'Quality ',

    /* ---- footer ---- */
    'همه‌چیز سمت مرورگر. بدون آپلود، بدون سرور، بدون حساب کاربری.':
      'All in your browser. No upload, no server, no account.',
    'ساخته‌شده با عشق و بدون سرور.': 'Made with love and no server.',
    'کد منبع': 'Source code',
    'بازگشت به بالا': 'Back to top',

    'ناوبری اصلی':
      'Main navigation',
    'انتخاب رنگ برند':
      'Choose brand color',
    'تنظیمات پردازش':
      'Processing settings',
    'انتخاب یا رها کردن فایل‌های تصویری':
      'Choose or drop image files',
    'کلیک کنید یا <kbd>Ctrl</kbd>+<kbd>V</kbd> را بزنید · فایل SVG به تب کد منتقل می‌شود':
      'Click or press <kbd>Ctrl</kbd>+<kbd>V</kbd> · SVG files go to the Code tab',
    'کیفیت <output class="val" id="qv" for="quality">۸۰</output>':
      'Quality <output class="val" id="qv" for="quality">80</output>',
    'رنگ پس‌زمینه':
      'Background color',
    'کیفیت <output class="val" id="cqv" for="cQuality">۷۵</output>':
      'Quality <output class="val" id="cqv" for="cQuality">75</output>',
    'حداکثر عرض <output class="val" id="cwv" for="cMaxW">۱۶۰۰</output><span class="unit">px</span>':
      'Max width <output class="val" id="cwv" for="cMaxW">1600</output><span class="unit">px</span>',
    'اندازه‌های آماده':
      'Size presets',
    'عرض <span class="unit">px</span>':
      'Width <span class="unit">px</span>',
    'ارتفاع <span class="unit">px</span>':
      'Height <span class="unit">px</span>',
    'اگر عرض یا ارتفاع خالی باشد، آن بعد دست‌نخورده می‌ماند.':
      'If width or height is left empty, that dimension stays unchanged.',
    'چرخش ۹۰ درجه به چپ':
      'Rotate 90° left',
    'چرخش ۹۰ درجه به راست':
      'Rotate 90° right',
    'بازنشانی ویرایش‌ها':
      'Reset edits',
    'چرخش‌های ۹۰ درجه‌ای و برگرداندن، بدون افت کیفیت انجام می‌شود.':
      '90° rotations and flips are done without quality loss.',
    'شارپ <output class="val" id="shv" for="sharpen">۰</output>':
      'Sharpen <output class="val" id="shv" for="sharpen">0</output>',
    'افزایش وضوح لبه‌ها پس از کوچک‌سازی.':
      'Boosts edge clarity after downscaling.',
    'روشنایی <output class="val" id="brv" for="brightness">۱۰۰</output>':
      'Brightness <output class="val" id="brv" for="brightness">100</output>',
    'کنتراست <output class="val" id="cov" for="contrast">۱۰۰</output>':
      'Contrast <output class="val" id="cov" for="contrast">100</output>',
    'اشباع رنگ <output class="val" id="sav" for="saturate">۱۰۰</output>':
      'Color saturation <output class="val" id="sav" for="saturate">100</output>',
    'محو‌شدگی <output class="val" id="blv" for="blur">۰</output>':
      'Blur <output class="val" id="blv" for="blur">0</output>',
    'تغییر فام <output class="val" id="huv" for="hue">۰</output><span class="unit">°</span>':
      'Hue shift <output class="val" id="huv" for="hue">0</output><span class="unit">°</span>',
    'حالت رنگی':
      'Color mode',
    'مثلاً نام برند یا سایت':
      'e.g. your brand or site',
    'اندازه <output class="val" id="wmSizeV" for="wmSize">۴</output><span class="unit">٪ عرض</span>':
      'Size <output class="val" id="wmSizeV" for="wmSize">4</output><span class="unit">% of width</span>',
    'شفافیت <output class="val" id="wmOpacityV" for="wmOpacity">۶۰</output><span class="unit">٪</span>':
      'Opacity <output class="val" id="wmOpacityV" for="wmOpacity">60</output><span class="unit">%</span>',
    'رنگ متن':
      'Text color',
    'رنگ متن واترمارک':
      'Watermark text color',
    'موقعیت واترمارک':
      'Watermark position',
    'کد SVG':
      'SVG code',
    '<svg width="15" height="15" aria-hidden="true"><use href="#i-upload"/></svg>بارگذاری فایل':
      '<svg width="15" height="15" aria-hidden="true"><use href="#i-upload"/></svg>Upload file',
    '<svg width="15" height="15" aria-hidden="true"><use href="#i-sparkle"/></svg>نمونه':
      '<svg width="15" height="15" aria-hidden="true"><use href="#i-sparkle"/></svg>Sample',
    '<svg width="15" height="15" aria-hidden="true"><use href="#i-trash"/></svg>پاک کردن':
      '<svg width="15" height="15" aria-hidden="true"><use href="#i-trash"/></svg>Clear',
    'کد را پیست کنید، فایل <code>.svg</code> را رها کنید، یا با <kbd>Ctrl</kbd>+<kbd>V</kbd> بچسبانید.':
      'Paste the code, drop a <code>.svg</code> file, or hit <kbd>Ctrl</kbd>+<kbd>V</kbd>.',
    'پیش‌نمایش <span class="unit" id="svgMeta" aria-live="polite"></span>':
      'Preview <span class="unit" id="svgMeta" aria-live="polite"></span>',
    'هنوز کدی وارد نشده است':
      'No code entered yet',
    'پیش‌نمایش روی شطرنجی شفافیت نمایش داده می‌شود. کد پاک‌سازی می‌شود: اسکریپت، رویداد و ارجاع خارجی حذف می‌شوند.':
      'The preview is shown on a transparency checkerboard. The code is sanitized: scripts, event handlers and external references are removed.',
    'مقیاس خروجی':
      'Output scale',
    '۲× — رتینا':
      '2× — retina',
    '۳×':
      '3×',
    '۴×':
      '4×',
    'مقیاس روی ابعاد پایه‌ی SVG اعمال می‌شود.':
      'The scale applies to the SVG base size.',
    'عرض دقیق <span class="unit">px</span>':
      'Exact width <span class="unit">px</span>',
    'خودکار':
      'Auto',
    'خالی بگذارید تا از ابعاد اصلی × مقیاس استفاده شود.':
      'Leave empty to use the original size × scale.',
    'رنگ پس‌زمینه خروجی PNG':
      'PNG output background color',
    'برای PNG بدون پس‌زمینه، «شفاف» را انتخاب کنید.':
      'For a background-free PNG, pick “Transparent”.',
    'نام فایل خروجی':
      'Output file name',
    'پسوند بر اساس فرمت انتخابی اضافه می‌شود.':
      'The extension is added based on the chosen format.',
    '<svg width="17" height="17" aria-hidden="true"><use href="#i-download"/></svg>دانلود PNG':
      '<svg width="17" height="17" aria-hidden="true"><use href="#i-download"/></svg>Download PNG',
    '<svg width="17" height="17" aria-hidden="true"><use href="#i-file-svg"/></svg>دانلود SVG':
      '<svg width="17" height="17" aria-hidden="true"><use href="#i-file-svg"/></svg>Download SVG',
    '<svg width="17" height="17" aria-hidden="true"><use href="#i-copy"/></svg>کپی کد':
      '<svg width="17" height="17" aria-hidden="true"><use href="#i-copy"/></svg>Copy code',
    '<svg width="18" height="18" aria-hidden="true"><use href="#i-sparkle"/></svg> پردازش':
      '<svg width="18" height="18" aria-hidden="true"><use href="#i-sparkle"/></svg> Process',
    '<svg width="18" height="18" aria-hidden="true"><use href="#i-zip"/></svg> دانلود ZIP':
      '<svg width="18" height="18" aria-hidden="true"><use href="#i-zip"/></svg> Download ZIP',
    '<svg width="18" height="18" aria-hidden="true"><use href="#i-trash"/></svg> پاک کردن':
      '<svg width="18" height="18" aria-hidden="true"><use href="#i-trash"/></svg> Clear',
    'نام خروجی':
      'Output name',
    'نتایج پردازش':
      'Processing results',
    '<svg width="15" height="15" aria-hidden="true"><use href="#i-sparkle"/></svg> امکانات':
      '<svg width="15" height="15" aria-hidden="true"><use href="#i-sparkle"/></svg> Features',
    'یک جعبه‌ابزار کامل، بدون یک بایت آپلود':
      'A complete toolbox, without a single byte uploaded',
    'همه‌چیز با Canvas API و دو کتابخانه سبک متن‌باز انجام می‌شود. فایل شما از دستگاه خودتان خارج نمی‌شود.':
      'Everything runs with the Canvas API and two lightweight open-source libraries. Your file never leaves your device.',
    'حریم خصوصی، نه شعار':
      'Privacy, not a slogan',
    '<b>بدون آپلود.</b> فایل با <code>FileReader</code> خوانده و در مرورگر رمزگشایی می‌شود. هیچ درخواست خروجی وجود ندارد — در تب Network مرورگر می‌توانید مطمئن شوید.':
      '<b>No upload.</b> The file is read with <code>FileReader</code> and decoded in the browser. There are no outgoing requests — check the browser’s Network tab to be sure.',
    '<b>بدون درخواست خارجی.</b> فونت، کتابخانه‌ها و اسکریپت‌ها همگی محلی‌اند؛ حتی فایل‌های تکراری از CDN هم دریافت نمی‌شود.':
      '<b>No external requests.</b> Fonts, libraries and scripts are all local; not even duplicate files are fetched from a CDN.',
    '<b>EXIF و GPS حذف می‌شود.</b> خروجی از نو کدگذاری می‌شود؛ موقعیت مکانی، مدل دوربین و زمان عکس منتقل نمی‌شوند.':
      '<b>EXIF and GPS are stripped.</b> The output is re-encoded; location, camera model and capture time are not carried over.',
    '<b>بدون ذخیره‌سازی.</b> چیزی روی دیسک نوشته نمی‌شود و با بستن تب همه‌چیز پاک می‌شود.':
      '<b>Nothing is stored.</b> Nothing is written to disk and everything is gone when the tab closes.',
    '<b>بدون حساب، تبلیغ و ردیابی.</b> بدون کوکی، بدون فونت‌سنج، بدون آنالیز.':
      '<b>No account, ads or tracking.</b> No cookies, no fingerprinting, no analytics.',
    '<b>کار offline.</b> پس از اولین بازدید، ابزار بدون اینترنت هم کار می‌کند.':
      '<b>Works offline.</b> After the first visit, the tool works without internet.',
    '<svg width="15" height="15" aria-hidden="true"><use href="#i-info"/></svg> راهنما':
      '<svg width="15" height="15" aria-hidden="true"><use href="#i-info"/></svg> Guide',
    'سؤالات پرتکرار':
      'Frequently asked questions',
    'آیا فایل‌های من روی سرور آپلود می‌شوند؟':
      'Are my files uploaded to a server?',
    '<b>نه.</b> تمام پردازش — از رمزگشایی HEIC تا واترمارک و کدگذاری — داخل مرورگر شما انجام می‌شود. ابزار حتی فایل اسکریپت یا فونت خارجی هم بارگذاری نمی‌کند، پس تنها درخواست‌های شبکه، خودِ صفحه هستند.':
      '<b>No.</b> All processing — from decoding HEIC to watermarking and encoding — happens inside your browser. The tool does not even load external scripts or fonts, so the only network requests are the page itself.',
    'HEIC را چگونه به JPG تبدیل کنم؟':
      'How do I convert HEIC to JPG?',
    'فایل‌های <code>.heic</code> یا <code>.heif</code> را در کادر ابزار رها کنید، در تب «تبدیل» فرمت خروجی را روی JPG بگذارید، کیفیت را تنظیم کنید و «پردازش» را بزنید.':
      'Drop your <code>.heic</code> or <code>.heif</code> files on the tool area, set the output format to JPG in the Convert tab, adjust the quality and hit “Process”.',
    'گیف متحرک (GIF) را چگونه به WebP تبدیل کنم؟':
      'How do I convert an animated GIF to WebP?',
    'فایل <code>.gif</code> را در کادر ابزار رها کنید و در تب «تبدیل» سوئیچ <b>«تبدیل GIF متحرک به WebP»</b> را روشن بگذارید (پیش‌فرض روشن است). انیمیشن، تأخیر فریم‌ها، شفافیت و حلقه پخش حفظ می‌شود و خروجی با پسوند <code>.webp</code> متحرک خواهد بود — بدون آپلود و کاملاً داخل مرورگر.':
      'Drop a <code>.gif</code> file on the tool area and keep the <b>“Animated GIF to WebP”</b> switch on in the Convert tab (on by default). Animation, frame delays, transparency and loop count are preserved and the output with a <code>.webp</code> extension will be animated — no upload, entirely in the browser.',
    'کد SVG را چگونه به PNG تبدیل کنم؟':
      'How do I convert SVG code to PNG?',
    'تب <b>«SVG»</b> را باز کنید، کد <code>&lt;svg&gt;</code> را در کادر پیست کنید یا فایل <code>.svg</code> را روی همان کادر رها کنید. پیش‌نمایش بلافاصله ساخته می‌شود. سپس مقیاس (۱× تا ۴×)، عرض دقیق و پس‌زمینه PNG را انتخاب کنید و یکی از دو خروجی را بگیرید:':
      'Open the <b>SVG</b> tab, paste the <code>&lt;svg&gt;</code> code into the box or drop a <code>.svg</code> file on it. The preview appears instantly. Then pick a scale (1× to 4×), an exact width and a PNG background, and grab one of the two outputs:',
    '• <b>دانلود PNG</b> — تصویر بیت‌مپ با ابعاد دلخواه و پس‌زمینه شفاف، سفید، مشکی یا هر رنگ دیگر.<br>• <b>دانلود SVG</b> — همان فایل، پاک‌سازی‌شده از اسکریپت و ارجاع خارجی، با ابعاد خروجی روی <code>width</code> و <code>height</code> و حفظ <code>viewBox</code>.':
      '• <b>Download PNG</b> — a bitmap image at your chosen size with a transparent, white, black or any other background.<br>• <b>Download SVG</b> — the same file, cleaned of scripts and external references, with the output size on <code>width</code> and <code>height</code> and the <code>viewBox</code> preserved.',
    'اگر SVG شما از <code>&lt;image href="https://…"&gt;</code> یا <code>&lt;use href="https://…"&gt;</code> استفاده می‌کند، آن ارجاع حذف می‌شود؛ تصاویر باید به‌صورت <code>data:</code> داخل فایل جاسازی شده باشند. متن نیز با فونت‌های سیستمی رندر می‌شود، چون فونت وب داخل تصویر SVG بارگذاری نمی‌شود.':
      'If your SVG uses <code>&lt;image href="https://…"&gt;</code> or <code>&lt;use href="https://…"&gt;</code>, that reference is removed; images must be embedded as <code>data:</code> inside the file. Text is rendered with system fonts, because web fonts are not loaded inside SVG images.',
    'چقدر می‌توانم حجم عکس‌ها را کم کنم؟':
      'How much can I shrink my photos?',
    'روی عکس‌های معمولی آیفون، تبدیل به JPG با کیفیت ۷۵ تا ۸۰ به‌همراه محدود کردن حداکثر عرض، حجم فایل را <b>۶۰ تا ۹۰ درصد</b> کم می‌کند بدون تفاوت محسوس. اگر کمترین حجم را می‌خواهید، تب «فشرده‌سازی» با فرمت خودکار را انتخاب کنید.':
      'On typical iPhone photos, converting to JPG at quality 75–80 with a max-width limit cuts the file size by <b>60 to 90 percent</b> with no visible difference. If you want the smallest size, choose the Compress tab with the auto format.',
    'پیش‌تنظیم‌های اندازه برای چه شبکه‌هایی هستند؟':
      'Which networks are the size presets for?',
    'اینستاگرام (مربع، استوری، پست عمودی)، یوتیوب (بنر و تامبنیل)، X، لینکدین، پینترست، تلگرام، واتساپ، اشتراک‌گذاری، Full HD و 4K. کافی است یکی را انتخاب کنید تا عرض و ارتفاع خودکار پر شوند؛ می‌توانید بعداً دستی تغییرشان دهید.':
      'Instagram (square, story, portrait post), YouTube (banner and thumbnail), X, LinkedIn, Pinterest, Telegram, WhatsApp, sharing, Full HD and 4K. Just pick one and width and height are filled in automatically; you can change them manually later.',
    'تفاوت حالت‌های «پر کردن»، «جا دادن» و «کشیدن» چیست؟':
      'What is the difference between Fill, Fit and Stretch?',
    '<b>پر کردن و برش</b> تصویر را بدون تغییر نسبت آن‌قدر بزرگ می‌کند تا کادر را پر کند و اضافه‌ها از مرکز بریده می‌شود — مناسب آواتار و پست مربعی. <b>جا دادن</b> کل تصویر را نگه می‌دارد و حاشیه می‌گذارد. <b>کشیدن</b> تصویر را دقیقاً به ابعاد خواسته‌شده می‌کشد. <b>محدودسازی</b> فقط اندازه را کوچک می‌کند بدون برش یا کش.':
      '<b>Fill and crop</b> scales the image without changing its ratio until it covers the frame and trims the excess from the center — great for avatars and square posts. <b>Fit</b> keeps the whole image and adds letterboxing. <b>Stretch</b> pulls the image exactly to the requested size. <b>Limit</b> only shrinks the size, without cropping or stretching.',
    'اطلاعات مکان‌نمایی عکس من چه می‌شود؟':
      'What happens to my photo’s location metadata?',
    'خروجی از نو کدگذاری می‌شود و هیچ داده EXIF منتقل نمی‌شود؛ مختصات GPS، مدل دوربین و زمان عکس در فایل نهایی باقی نمی‌مانند.':
      'The output is re-encoded and no EXIF data is carried over; GPS coordinates, camera model and capture time do not remain in the final file.',
    'آیا می‌توانم چند فایل را هم‌زمان پردازش کنم؟':
      'Can I process several files at once?',
    'بله، حداکثر <b>۵۰ فایل</b> در هر نوبت. هر فایل نتیجه، اندازه و میزان کاهش خودش را نشان می‌دهد و می‌توانید همه را جداگانه یا به‌صورت یک <b>ZIP</b> دانلود کنید.':
      'Yes, up to <b>50 files</b> per run. Each file shows its own result, size and savings, and you can download them individually or as one <b>ZIP</b>.',
    'پالت رنگ و پیش‌نمایش قبل/بعد چه کار می‌کنند؟':
      'What do the color palette and the before/after preview do?',
    'پالت، رنگ‌های غالب تصویر را استخراج می‌کند تا بتوانید هماهنگ از آن‌ها استفاده کنید. نمای «مقایسه» یک دسته‌کشیدنی بین نسخه اصلی و خروجی است تا دقیقاً ببینید چه چیزی تغییر کرده است.':
      'The palette extracts the dominant colors of the image so you can use them in harmony. The Compare view is a draggable split between the original and the output so you can see exactly what changed.',
    'آیا رایگان است؟':
      'Is it free?',
    'بله. بدون حساب کاربری، بدون واترمارک، بدون محدودیت حجم و بدون نسخه پولی. کاملاً ایستا اجرا می‌شود.':
      'Yes. No account, no watermark, no size limit and no paid tier. It runs completely static.',
    'ساخته‌شده برای کسانی که فقط به یک ابزار سریع و بی‌طرفیت نیاز دارند · بدون سرور، بدون ذخیره‌سازی، بدون ردیابی':
      'Built for people who just need a fast, unbiased tool · no server, no storage, no tracking',
    'مقایسه قبل و بعد':
      'Before / after comparison',
    'بستن':
      'Close',
    'خروجی پردازش‌شده':
      'Processed output',
    'تصویر اصلی':
      'Original image',
    'دسته‌کشیدن مقایسه':
      'Drag to compare',
    'خروجی':
      'Output',

    'اینستاگرام مربع':
      'Instagram square',
    'اینستاگرام استوری':
      'Instagram story',
    'اینستاگرام پست':
      'Instagram post',
    'یوتیوب تامبنیل':
      'YouTube thumbnail',
    'یوتیوب بنر':
      'YouTube banner',
    'X (توییتر)':
      'X (Twitter)',
    'لینکدین':
      'LinkedIn',
    'پینترست':
      'Pinterest',
    'تلگرام':
      'Telegram',
    'واتساپ':
      'WhatsApp',
    'تبدیل HEIC و HEIF':
      'HEIC and HEIF conversion',
    'فرمت‌های آیفون و مک را به JPG، PNG یا WebP تبدیل کنید — با رمزگشایی کامل در مرورگر.':
      'Convert iPhone and Mac formats to JPG, PNG or WebP — fully decoded in the browser.',
    'گیف‌های چندفریمی را با حفظ انیمیشن، تأخیر فریم‌ها و شفافیت به WebP متحرک تبدیل کنید — کاملاً در مرورگر.':
      'Convert multi-frame GIFs to animated WebP keeping animation, frame delays and transparency — entirely in the browser.',
    'کد SVG را پیست کنید یا فایل .svg را رها کنید؛ پیش‌نمایش زنده، خروجی PNG با مقیاس دلخواه و نسخه SVG پاک‌سازی‌شده.':
      'Paste SVG code or drop a .svg file; live preview, PNG output at any scale and a sanitized SVG copy.',
    'فشرده‌سازی هوشمند':
      'Smart compression',
    'کیفیت و ابعاد را تنظیم کنید؛ حالت خودکار سبک‌ترین خروجی بین WebP و JPG را انتخاب می‌کند.':
      'Tune quality and size; auto mode picks the lightest output between WebP and JPG.',
    'از اینستاگرام و یوتیوب تا لینکدین و پینترست؛ یک کلیک و ابعاد دقیق.':
      'From Instagram and YouTube to LinkedIn and Pinterest; one click, exact dimensions.',
    'پر کردن و برش مرکزی، جا دادن با حاشیه یا کشیدن بدون تغییر نسبت.':
      'Fill and center crop, fit with letterboxing or stretch without changing the ratio.',
    'چرخش ۹۰ درجه‌ای و آینه‌ای، بدون افت کیفیت و بدون تغییر نسبت تصویر.':
      '90° rotations and flips, without quality loss or changing the aspect ratio.',
    'روشنایی، کنتراست، اشباع، محو‌شدگی، تغییر فام، سیاه‌وسفید و سپیا.':
      'Brightness, contrast, saturation, blur, hue shift, black & white and sepia.',
    'متن دلخواه با اندازه، رنگ، شفافیت و موقعیت‌های مختلف روی خروجی.':
      'Custom text with size, color, opacity and various positions on the output.',
    'استخراج پالت رنگ':
      'Color palette extraction',
    'رنگ‌های غالب تصویر را بیرون بکشید تا از آن‌ها در طراحی استفاده کنید.':
      'Pull the dominant colors out of the image to use in your designs.',
    'یک دسته‌کشیدنی بین تصویر اصلی و خروجی، برای دیدن دقیق تغییرات.':
      'A draggable split between the original and the output to see exactly what changed.',
    'حذف EXIF و GPS':
      'EXIF and GPS removal',
    'خروجی از نو کدگذاری می‌شود؛ موقعیت مکانی و مشخصات دوربین منتقل نمی‌شود.':
      'The output is re-encoded; location and camera info are not carried over.',
    'خروجی ZIP دسته‌ای':
      'Batch ZIP output',
    'تا ۵۰ فایل را یک‌جا پردازش کنید و همه را در یک فایل فشرده بگیرید.':
      'Process up to 50 files at once and get them all in one archive.',
    'بدون آپلود، بدون ردیابی':
      'No upload, no tracking',
    'نه کوکی، نه فونت‌سنج، نه آنالیز. حتی فونت و اسکریپت‌ها هم محلی‌اند.':
      'No cookies, no fingerprinting, no analytics. Even fonts and scripts are local.',
    'بیشترین کیفیت — فایل بزرگ‌تر':
      'Highest quality — larger file',
    'تقریباً بدون افت کیفیت — پیشنهاد ما':
      'Almost no quality loss — our pick',
    'کیفیت خوب و حجم به‌مراتب کمتر':
      'Good quality, much smaller file',
    'کمترین حجم — کمی افت کیفیت':
      'Smallest size — slight quality loss',
    'کیفیت بالا':
      'High quality',
    'تعادل خوب برای وب':
      'Good balance for the web',
    'فشرده‌سازی شدید':
      'Heavy compression',
    'کمترین حجم؛ پشتیبانی در همه مرورگرهای امروزی و اپ‌ها.':
      'Smallest size; supported by all modern browsers and apps.',
    'بدون افت کیفیت؛ مناسب گرافیک، لوگو و شفافیت — حجم بزرگ‌تر.':
      'No quality loss; great for graphics, logos and transparency — larger file.',
    'برای هر فایل سبک‌ترین خروجی انتخاب می‌شود.':
      'The lightest output is picked for each file.',
    'بهترین گزینه برای ایمیل، Word، Photoshop و هر دستگاهی.':
      'Best for email, Word, Photoshop and any device.',
    'چرخش {n} درجه':
      'Rotated {n}°',
    'ویرایش‌ها بازنشانی شد':
      'Edits reset',
    'هر بار یک فایل SVG پردازش می‌شود':
      'Only one SVG file is processed at a time',
    'فایل پشتیبانی‌نشده نادیده گرفته شد: {names}':
      'Unsupported files skipped: {names}',
    'حداکثر {n} فایل در هر نوبت.':
      'Up to {n} files per run.',
    '{n} فایل اضافه شد':
      'Added {n}',
    'کتابخانه رمزگشایی HEIC بارگذاری نشد.':
      'The HEIC decoding library failed to load.',
    'خروجی خالی':
      'Empty output',
    'رمزگشایی {name} ناموفق بود ({msg})':
      'Failed to decode {name} ({msg})',
    'HEIC پشتیبانی نمی‌شود':
      'HEIC is not supported',
    'فایل تصویری خوانده نشد یا خراب است.':
      'The image could not be read or is corrupted.',
    'تصویر ابعاد معتبر ندارد.':
      'The image has no valid dimensions.',
    'کدگذاری ناموفق بود.':
      'Encoding failed.',
    'فایل انتخاب‌شده GIF معتبر نیست.':
      'The selected GIF is not valid.',
    'نسخه این GIF پشتیبانی نمی‌شود.':
      'This GIF version is not supported.',
    'جدول رنگ GIF خراب است.':
      'The GIF color table is corrupted.',
    'ابعاد GIF معتبر نیست.':
      'Invalid GIF dimensions.',
    'فریمی در این GIF پیدا نشد.':
      'No frames found in this GIF.',
    'خروجی WebP نامعتبر است.':
      'The WebP output is invalid.',
    'کدگذاری WebP ناموفق بود.':
      'WebP encoding failed.',
    'این گیف بیش از {n} فریم دارد و پشتیبانی نمی‌شود.':
      'This GIF has more than {n} frames and is not supported.',
    'ابعاد این گیف برای پردازش در مرورگر بیش از حد بزرگ است.':
      'This GIF is too large to process in the browser.',
    'خروجی WebP متحرک در این مرورگر پشتیبانی نمی‌شود.':
      'Animated WebP output is not supported in this browser.',
    'پیش‌نمایش {name}':
      'Preview of {name}',
    'اصلی: ':
      'Original: ',
    'خروجی: ':
      'Output: ',
    'تغییر: ':
      'Change: ',
    '٪':
      '%',
    'دانلود':
      'Download',
    'مقایسه':
      'Compare',
    'کپی در کلیپ‌بورد':
      'Copy to clipboard',
    '{n} فایل موفق':
      '{n} succeeded',
    '{n} ناموفق':
      '{n} failed',
    'تعداد فایل':
      'Files',
    'حجم اولیه':
      'Original size',
    'حجم نهایی':
      'Final size',
    'میانگین فشرده‌سازی':
      'Average compression',
    '{n} فایل پردازش نشد: {names}':
      '{n} failed: {names}',
    'پردازش {n} فایل کامل شد':
      'Finished processing {n}',
    'همه چیز پاک شد':
      'Everything cleared',
    'کپی در کلیپ‌بورد پشتیبانی نمی‌شود':
      'Clipboard copy is not supported',
    'در کلیپ‌بورد کپی شد':
      'Copied to clipboard',
    'کپی ناموفق بود':
      'Copy failed',
    'در حال استخراج پالت…':
      'Extracting palette…',
    'پالتی یافت نشد':
      'No palette found',
    '{hex} — کلیک برای کپی':
      '{hex} — click to copy',
    'کپی رنگ {hex}':
      'Copy color {hex}',
    '{hex} کپی شد':
      '{hex} copied',
    'پالت رنگ غالب — برای کپی کلیک کنید':
      'Dominant colors — click to copy',
    'کد SVG خالی است.':
      'The SVG code is empty.',
    'تگ <svg> در کد پیدا نشد.':
      'No <svg> tag found in the code.',
    'کد SVG معتبر نیست — ساختار XML خراب است.':
      'Invalid SVG code — broken XML structure.',
    'ریشه‌ی سند باید تگ <svg> باشد.':
      'The document root must be an <svg> tag.',
    'کد SVG قابل خواندن نیست.':
      'The SVG code cannot be read.',
    'سریال‌سازی SVG ناموفق بود.':
      'SVG serialization failed.',
    'پیش‌نمایش SVG':
      'SVG preview',
    'این کد در مرورگر رندر نشد — ساختار SVG را بررسی کنید.':
      'This code did not render — check the SVG structure.',
    'فایل SVG بزرگ‌تر از ۴ مگابایت است.':
      'The SVG file is larger than 4 MB.',
    'فایل SVG بارگذاری شد':
      'SVG file loaded',
    'خواندن فایل SVG ناموفق بود.':
      'Reading the SVG file failed.',
    'پس‌زمینه {name}':
      'Background {name}',
    'نمونه بارگذاری شد':
      'Sample loaded',
    'ساخت PNG ناموفق بود.':
      'PNG creation failed.',
    'PNG آماده شد — {wh}':
      'PNG ready — {wh}',
    'SVG آماده شد — {wh}':
      'SVG ready — {wh}',
    'کد SVG کپی شد':
      'SVG code copied',
    'کپی در این مرورگر پشتیبانی نمی‌شود':
      'Copy is not supported in this browser',
    'در حال ساخت…':
      'Building…',
    'ZIP آماده شد ({size})':
      'ZIP ready ({size})',
    'ساخت ZIP ناموفق بود: {msg}':
      'Failed to build ZIP: {msg}',
    '۰':
      '0',
    'شفاف':
      'Transparent',
    'رنگ {name}':
      'Color {name}',
    'موقعیت {pos}':
      'Position {pos}',
    'رنگ متن واترمارک {hex}':
      'Watermark text color {hex}',
    '،':
      ', ',
  };


  /* --------------------------- JSON-LD (en) ------------------------------- */
  var LD = {
    'software': JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      'name': 'PixelKit',
      'url': 'https://pouryaaryanpour.github.io/pixelkit/',
      'applicationCategory': 'MultimediaApplication',
      'applicationSubCategory': 'Image Converter',
      'operatingSystem': 'Any',
      'browserRequirements': 'Requires JavaScript',
      'inLanguage': 'en',
      'description': 'HEIC/HEIF and SVG conversion, image compression fully client-side; includes resize, rotate, filters and watermark.',
      'softwareVersion': '1.0.0',
      'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD' },
      'featureList': [
        'HEIC/HEIF to JPG, PNG and WebP conversion',
        'Animated GIF to animated WebP with animation and frame delays preserved',
        'SVG code to PNG at any scale with a sanitized SVG output',
        'JPG, PNG, WebP, AVIF and GIF compression',
        'Resize with social media presets',
        'Rotate, flip, center crop and aspect ratio changes',
        'Color filters, blur and sharpen',
        'Text watermark with custom position and opacity',
        'Dominant color palette extraction',
        'Before/after comparison with a draggable split',
        'ZIP output for batch processing',
        '100% private — no upload'
      ]
    }, null, 2),
    'faq': JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': [
        { '@type': 'Question', 'name': 'Are my files uploaded to a server?',
          'acceptedAnswer': { '@type': 'Answer', 'text': 'No. All processing — decoding HEIC, resizing, filtering, watermarking and encoding — happens inside your browser. There are no outgoing requests and even fonts and scripts are not loaded from a CDN.' } },
        { '@type': 'Question', 'name': 'How do I convert HEIC to JPG?',
          'acceptedAnswer': { '@type': 'Answer', 'text': 'Drop your heic or heif files on the tool area, set the output format to JPG, adjust the quality and hit Process. You can download the results individually or as a ZIP.' } },
        { '@type': 'Question', 'name': 'How do I convert SVG code to PNG?',
          'acceptedAnswer': { '@type': 'Answer', 'text': 'Open the SVG tab and paste the code into the box or drop a .svg file on it. The preview appears immediately; then pick the scale, exact width and background and hit Download PNG or Download SVG.' } },
        { '@type': 'Question', 'name': 'How much can I shrink my photos?',
          'acceptedAnswer': { '@type': 'Answer', 'text': 'On typical iPhone photos, converting to JPG at quality 75 to 80 with a max-width limit reduces the file size by 60 to 90 percent with no visible difference. WebP output is usually smaller than both other formats.' } },
        { '@type': 'Question', 'name': 'Is location metadata removed from my photos?',
          'acceptedAnswer': { '@type': 'Answer', 'text': 'Yes. The output is re-encoded and no EXIF or GPS data is carried over; location and camera info do not remain in the final file.' } },
        { '@type': 'Question', 'name': 'Can I process several files at once?',
          'acceptedAnswer': { '@type': 'Answer', 'text': 'Yes, up to 50 files per run. Each file shows its own result and savings and you can download them all as a single ZIP file.' } },
        { '@type': 'Question', 'name': 'Is the tool free?',
          'acceptedAnswer': { '@type': 'Answer', 'text': 'Yes. No account, no watermark, no size limit and no paid tier. It runs completely static and free.' } }
      ]
    }, null, 2)
  };

  /* ------------------------------- state --------------------------------- */
  var lang = 'fa';
  var listeners = [];

  function detect() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'fa' || saved === 'en') return saved;
    } catch (e) { /* private mode */ }
    var nav = (navigator.language || 'fa').toLowerCase();
    return nav.indexOf('en') === 0 ? 'en' : 'fa';
  }

  function normalize(s) {
    return String(s)
      .replace(/[\u00a0\u1680\u180e\u2000-\u200a\u202f\u205f\u3000\ufeff]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isEn() { return lang === 'en'; }

  /* -------------------------------- t() ---------------------------------- */
  function lookup(key) {
    if (Object.prototype.hasOwnProperty.call(EN, key)) return EN[key];
    var k = normalize(key);
    if (Object.prototype.hasOwnProperty.call(EN, k)) return EN[k];
    return null;
  }

  function t(key, vars) {
    var out;
    if (isEn()) {
      out = lookup(key);
      if (out === null) out = normalize(key);
    } else {
      out = key;
    }
    if (vars) {
      out = out.replace(/\{(\w+)\}/g, function (m, name) {
        return vars[name] !== undefined ? vars[name] : m;
      });
    }
    return out;
  }

  /* --------------------------- apply attributes --------------------------- */
  function applyAttrs(root) {
    var nodes = root.querySelectorAll('[data-i18n-aria-label],[data-i18n-title],[data-i18n-content],[data-i18n-placeholder],[data-i18n-alt]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.hasAttribute('data-i18n-aria-label')) el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria-label')));
      if (el.hasAttribute('data-i18n-title')) el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
      if (el.hasAttribute('data-i18n-content')) el.setAttribute('content', t(el.getAttribute('data-i18n-content')));
      if (el.hasAttribute('data-i18n-placeholder')) el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
      if (el.hasAttribute('data-i18n-alt')) el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
    }
  }

  /* ------------------------- apply text / html ---------------------------- */
  function applyStatic(root) {
    root = root || document;

    /* JSON-LD blocks */
    var lds = root.querySelectorAll('script[type="application/ld+json"][data-i18n-ld]');
    for (var q = 0; q < lds.length; q++) {
      var sc = lds[q];
      if (sc._pkFa === undefined) sc._pkFa = sc.textContent;
      var ldKey = sc.getAttribute('data-i18n-ld');
      sc.textContent = (isEn() && LD[ldKey]) ? LD[ldKey] : sc._pkFa;
    }

    /* HTML-bearing nodes first (they may contain nested data-i18n nodes). */
    var htmlNodes = root.querySelectorAll('[data-i18n-html]');
    for (var i = 0; i < htmlNodes.length; i++) {
      var el = htmlNodes[i];
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
      /* re-attach svgMeta reference used by the SVG preview label */
      if (el.svgMeta) {
        var svgEl = el.querySelector('svg[aria-hidden]');
        if (svgEl) el.svgMeta = svgEl;
      }
    }

    var textNodes = root.querySelectorAll('[data-i18n]:not([data-i18n-html])');
    for (var j = 0; j < textNodes.length; j++) {
      var te = textNodes[j];
      te.textContent = t(te.getAttribute('data-i18n'));
    }

    applyAttrs(root);
  }

  /* ------------------------------ applyLang ------------------------------- */
  function applyLang(next) {
    if (next !== 'fa' && next !== 'en') next = 'fa';
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }

    var html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'fa' ? 'rtl' : 'ltr');

    applyStatic(document);

    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](lang); } catch (e) { /* keep going */ }
    }
  }

  function onLangChange(cb) {
    if (typeof cb === 'function') listeners.push(cb);
  }

  function getLang() { return lang; }

  /* ------------------------------- init ---------------------------------- */
  function init() {
    applyLang(detect());
    var btn = document.getElementById('langBtn');
    if (btn && !btn._pkBound) {
      btn._pkBound = true;
      btn.addEventListener('click', function () {
        applyLang(lang === 'fa' ? 'en' : 'fa');
      });
    }
  }

  window.PK = window.PK || {};
  window.PK.t = t;
  window.PK.applyLang = applyLang;
  window.PK.applyStatic = applyStatic;
  window.PK.onLangChange = onLangChange;
  window.PK.getLang = getLang;
  window.PK.lang = function () { return lang; };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
