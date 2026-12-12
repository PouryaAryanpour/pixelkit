<div dir="rtl">

# PixelKit

<div align="center">

**استودیوی تصویر در مرورگر** — تبدیل HEIC و SVG، فشرده‌سازی، تغییر اندازه، فیلتر و واترمارک، بدون یک بایت آپلود.

[نشانی زنده](https://pouryaaryanpour.github.io/pixelkit/)

</div>

---

## چه کاری انجام می‌دهد

| قابلیت | توضیح |
|---|---|
| تبدیل HEIC / HEIF | رمزگشایی کامل فرمت‌های آیفون و مک به JPG، PNG یا WebP |
| تبدیل GIF متحرک → WebP | حفظ انیمیشن، تأخیر فریم‌ها، شفافیت و حلقه پخش؛ پردازش کاملاً سمت مرورگر |
| کد SVG → PNG / SVG | پیست کد یا رها کردن فایل `.svg`، پیش‌نمایش زنده، خروجی PNG با مقیاس و پس‌زمینه دلخواه و SVG پاک‌سازی‌شده |
| فشرده‌سازی | کنترل کیفیت و ابعاد؛ حالت خودکار سبک‌ترین خروجی بین WebP و JPG را انتخاب می‌کند |
| تغییر اندازه | ۱۲ پیش‌تنظیم شبکه‌های اجتماعی + عرض/ارتفاع دلخواه |
| برش و کشش | پر کردن و برش مرکزی، جا دادن با حاشیه، یا کشیدن بدون تغییر نسبت |
| چرخش و برگرداندن | چرخش ۹۰ درجه‌ای و آینه‌ای بدون افت کیفیت |
| فیلتر | روشنایی، کنتراست، اشباع، محو‌شدگی، فام، سیاه‌وسفید، سپیا، معکوس + شارپ الگوریتمی |
| واترمارک | متن با اندازه، رنگ، شفافیت و ۹ موقعیت مختلف |
| پالت رنگ | استخراج رنگ‌های غالب تصویر با یک کلیک کپی |
| مقایسه | دسته‌کشیدنی بین تصویر اصلی و خروجی |
| پردازش دسته‌ای | تا ۵۰ فایل در هر نوبت، با خروجی ZIP |
| حذف EXIF / GPS | خروجی از نو کدگذاری می‌شود؛ داده مکانی منتقل نمی‌شود |
| نام‌گذاری | قالب‌های `{name}` `{n}` `{i}` `{w}` `{h}` `{ext}` |
| آفلاین | پس از اولین بازدید، بدون اینترنت هم کار می‌کند (Service Worker) |
| تم و رنگ برند | ۸ پالت رنگی + حالت روشن و تاریک، ذخیره‌شده در `localStorage` |

## حریم خصوصی

- **بدون آپلود.** تمام پردازش داخل مرورگر انجام می‌شود.
- **بدون درخواست خارجی.** فونت، کتابخانه‌ها و اسکریپت‌ها همگی محلی‌اند.
- **بدون ذخیره‌سازی، بدون کوکی، بدون آنالیز، بدون حساب کاربری.**

## اجرای محلی

هیچ build step یا سروری لازم نیست:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## ساختار

```
.
├── index.html          # صفحه اصلی + JSON-LD
├── style.css           # دیزاین‌سیستم (توکن‌محور، RTL، واکنش‌گرا)
├── i18n.js             # دوزبانه: فارسی و انگلیسی (دیکشنری مرکزی)
├── app.js              # موتور پردازش، رابط کاربری، سازنده ZIP
├── sw.js               # Service Worker (کار آفلاین)
├── manifest.json       # PWA manifest
├── robots.txt
├── sitemap.xml
├── 404.html
├── fonts/
│   └── Vazirmatn.woff2 # فونت متغیر، خودمیزبان
├── icons/
│   ├── icon.svg
│   └── icon-maskable.svg
└── vendor/
    ├── heic2any.min.js # رمزگشایی HEIC (MIT)
    └── pica.min.js     # بازنمونه‌برداری با کیفیت بالا (MIT)
```

## استک

- [heic2any](https://github.com/catdad-express/heic2any) — رمزگشایی HEIC/HEIF (MIT)
- [pica](https://github.com/nodeca/pica) — بازنمونه‌برداری تصویر (MIT)
- [Vazirmatn](https://github.com/rastikerdar/vazirmatn) — فونت فارسی متغیر (OFL)
- Canvas API — کدگذاری، فیلتر و شارپ الگوریتمی
- سازنده ZIP داخلی (روش store، بدون وابستگی)

## میان‌برهای صفحه‌کلید

| کلید | کار |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>V</kbd> | چسباندن تصویر از کلیپ‌بورد |
| <kbd>Ctrl</kbd>+<kbd>O</kbd> | باز کردن انتخاب فایل |
| <kbd>Ctrl</kbd>+<kbd>Enter</kbd> | شروع پردازش |
| <kbd>Esc</kbd> | بستن پنجره مقایسه |

## مجوز

MIT

</div>

---

<div dir="ltr">

# PixelKit

<div align="center">

**Image studio in your browser** — HEIC & SVG conversion, compression, resize, filter and watermark, without uploading a single byte.

[Live site](https://pouryaaryanpour.github.io/pixelkit/)

**English · فارسی** — use the language button in the header (auto-detected from your browser, saved in `localStorage`).

</div>

---

## What it does

| Feature | Description |
|---|---|
| HEIC / HEIF conversion | Full decode of iPhone & Mac formats to JPG, PNG or WebP |
| Animated GIF → WebP | Keeps animation, frame delays, transparency and loop count; fully client-side |
| SVG code → PNG / SVG | Paste code or drop a `.svg` file, live preview, PNG at any scale/background, cleaned SVG |
| Compression | Quality & size control; auto mode picks the lighter of WebP vs JPG |
| Resize | 12 social-media presets + custom width/height |
| Crop & fit | Fill & center-crop, fit with letterbox, or stretch to exact size |
| Rotate & flip | 90° rotation and mirroring, quality-preserving |
| Filters | Brightness, contrast, saturation, blur, hue, B&W, sepia, invert + algorithmic sharpen |
| Watermark | Text with size, color, opacity and 9 positions |
| Color palette | Extract dominant colors, one-click copy |
| Compare | Draggable slider between original and output |
| Batch processing | Up to 50 files per run, with ZIP export |
| EXIF / GPS removal | Output is re-encoded; location data never leaks |
| Naming | Templates `{name}` `{n}` `{i}` `{w}` `{h}` `{ext}` |
| Offline | Works without internet after the first visit (Service Worker) |
| Theme & brand color | 8 palettes + light/dark mode, saved in `localStorage` |

## Privacy

- **No upload.** Everything runs inside your browser.
- **No external requests.** Fonts, libraries and scripts are all local.
- **No storage, no cookies, no analytics, no account.**

## Run locally

No build step or server required:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Structure

```
.
├── index.html          # main page + JSON-LD
├── style.css           # token-based design system (RTL, responsive)
├── i18n.js             # bilingual dictionary (fa / en)
├── app.js              # processing engine, UI, ZIP builder
├── sw.js               # Service Worker (offline)
├── manifest.json       # PWA manifest
├── robots.txt
├── sitemap.xml
├── 404.html
├── fonts/
│   └── Vazirmatn.woff2 # self-hosted variable font
├── icons/
│   ├── icon.svg
│   └── icon-maskable.svg
└── vendor/
    ├── heic2any.min.js # HEIC decoding (MIT)
    └── pica.min.js     # high-quality resampling (MIT)
```

## Stack

- [heic2any](https://github.com/catdad-express/heic2any) — HEIC/HEIF decoding (MIT)
- [pica](https://github.com/nodeca/pica) — image resampling (MIT)
- [Vazirmatn](https://github.com/rastikerdar/vazirmatn) — Persian variable font (OFL)
- Canvas API — encoding, filters and algorithmic sharpening
- Built-in ZIP builder (store method, no dependencies)

## Keyboard shortcuts

| Key | Action |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>V</kbd> | Paste image from clipboard |
| <kbd>Ctrl</kbd>+<kbd>O</kbd> | Open file picker |
| <kbd>Ctrl</kbd>+<kbd>Enter</kbd> | Start processing |
| <kbd>Esc</kbd> | Close compare modal |

## License

MIT

</div>
