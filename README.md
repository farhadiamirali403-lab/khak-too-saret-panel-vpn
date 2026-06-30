# ⚡ خاک تو سرت (Khak Too Saret)

## پنل مدیریت VPN و پراکسی حرفه‌ای

**سازنده:** امیر علی فرهادی (Amir Ali Farhadi)  
**نسخه:** 2.0.0

---

## 🚀 راه‌اندازی سریع

### پیش‌نیازها
- [Node.js](https://nodejs.org/) v18+
- حساب [Cloudflare](https://cloudflare.com)

### نصب و استقرار

```bash
# 1. کلون کردن پروژه
git clone <your-repo-url>
cd khak-too-saret

# 2. نصب وابستگی‌ها
npm install

# 3. ورود به Cloudflare
npx wrangler login

# 4. ایجاد دیتابیس D1
npx wrangler d1 create khak-too-saret-db
# کپی کردن database_id و جایگزینی در wrangler.toml

# 5. ایجاد KV Namespace
npx wrangler kv namespace create KV
# کپی کردن namespace id و جایگزینی در wrangler.toml

# 6. ایجاد R2 Bucket
npx wrangler r2 bucket create khak-too-saret-backups

# 7. راه‌اندازی اولیه دیتابیس
npx wrangler d1 execute khak-too-saret-db --file=schema.sql

# 8. استقرار
npm run deploy
```

### یا از اسکریپت ویندوز استفاده کنید:
```cmd
deploy.bat
```

---

## 🔐 اطلاعات ورود پیش‌فرض

| فیلد | مقدار |
|------|-------|
| نام کاربری | `admin` |
| رمز عبور | `admin123` |

> ⚠️ **حتماً رمز عبور را پس از اولین ورود تغییر دهید!**

---

## 📋 ویژگی‌ها

### ✅ پیاده‌سازی شده
- سیستم احراز هویت با رمز عبور
- احراز هویت دو مرحله‌ای (TOTP)
- Session Management با JWT
- Rate Limiting پیشرفته
- داشبورد مدیریت با نمودارهای تعاملی
- مدیریت کامل کاربران (CRUD)
- سیستم تگ‌گذاری کاربران
- جستجو و فیلتر پیشرفته
- خروجی CSV از لیست کاربران
- مدیریت نودهای چندگانه
- تست سلامت نودها
- سیستم اشتراک‌گذاری چندفرمتی:
  - Base64 (V2Ray, Shadowrocket)
  - YAML (Clash, Stash)
  - JSON (Sing-box)
  - NodeList
- لینک اشتراک اختصاصی برای هر کاربر
- لینک یکبارمصرف
- QR Code برای اشتراک
- سیستم تیکت پشتیبانی
- لاگ‌گیری کامل فعالیت‌ها
- نوتیفیکیشن‌ها
- سیستم بکاپ
- تنظیمات امنیتی
- ربات تلگرام (تنظیمات)
- سیستم مالی و کدهای تfidf
- مستندات API
- PWA (قابل نصب روی موبایل)
- Service Worker برای آفلاین
- تم تاریک با افکت پارتیکل
- طراحی ریسپانسیو
- رمزگذاری رمزهای عبور (SHA-256)

### 🔄 در حال توسعه
- اتصال به درگاه‌های پرداخت (Zarinpal, PayPing)
- ارسال ایمیل (SMTP)
- ارسال SMS (Kavenegar)
- Web Push Notifications
- Web3 Wallet Integration
- بکاپ خودکار
- نقشه جهانی کاربران
- بازی‌های کوچک
- سیستم امتیازدهی

---

## 🏗️ معماری

```
┌─────────────────────────────────────┐
│         Cloudflare Worker           │
│  ┌───────────┐  ┌───────────────┐  │
│  │  Frontend │  │  API Routes   │  │
│  │  (HTML/CSS│  │  (JSON)       │  │
│  │   /JS)    │  │               │  │
│  └───────────┘  └───────┬───────┘  │
│                         │          │
│  ┌──────────────────────┴────────┐ │
│  │      D1 Database (SQLite)     │ │
│  └───────────────────────────────┘ │
│  ┌───────────┐  ┌───────────────┐  │
│  │  KV Cache │  │   R2 Storage  │  │
│  └───────────┘  └───────────────┘  │
└─────────────────────────────────────┘
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | ورود به پنل |
| POST | `/api/auth/logout` | خروج از پنل |
| GET | `/api/dashboard/stats` | آمار داشبورد |
| GET | `/api/users` | لیست کاربران |
| POST | `/api/users` | ایجاد کاربر |
| GET | `/api/users/:id` | اطلاعات کاربر |
| PUT | `/api/users/:id` | ویرایش کاربر |
| DELETE | `/api/users/:id` | حذف کاربر |
| GET | `/api/nodes` | لیست نودها |
| POST | `/api/nodes` | ایجاد نود |
| DELETE | `/api/nodes/:id` | حذف نود |
| POST | `/api/nodes/:id/health` | بررسی سلامت نود |
| GET | `/api/sub/:token` | دریافت اشتراک |
| GET | `/api/tickets` | لیست تیکت‌ها |
| GET | `/api/logs` | لاگ‌ها |
| POST | `/api/settings` | ذخیره تنظیمات |

---

## 🛡️ امنیت

- رمزهای عبور با SHA-256 رمزگذاری می‌شوند
- Session Token تصادفی با انقضای ۲۴ ساعته
- Rate Limiting: حداکثر ۱۰۰ درخواست در دقیقه
- قفل حساب پس از ۵ تلاش ناموفق (۵ دقیقه)
- CORS Headers
- SQL Injection Protection با Parameterized Queries

---

## 📜 لایسنس

MIT License - امیر علی فرهادی
