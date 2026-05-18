# Salla Page Builder v2 — منشئ صفحات الهبوط لمتجر سلة

> **SaaS متكامل** لإنشاء صفحات هبوط احترافية لمتاجر سلة بمحرر Drag & Drop مرئي، مكتبة قوالب عربية، وتكامل كامل مع Salla API.

---

## 📋 فهرس المحتويات

- [نظرة عامة](#نظرة-عامة)
- [التقنيات](#التقنيات)
- [هيكل المشروع](#هيكل-المشروع)
- [إعداد التطوير محلياً](#إعداد-التطوير-محلياً)
- [المتغيرات البيئية](#المتغيرات-البيئية)
- [الـ API](#الـ-api)
- [النشر على Railway](#النشر-على-railway)
- [لـ AI Agents و المطورين](#لـ-ai-agents-و-المطورين)
- [حالة المشروع الحالية](#حالة-المشروع-الحالية)
- [الخطوات التالية](#الخطوات-التالية)

---

## نظرة عامة

تطبيق SaaS يُمكّن تجار منصة **سلة** من إنشاء صفحات هبوط (Landing Pages) احترافية بأنفسهم — بدون الحاجة لمطور أو مصمم. التطبيق يتكامل مباشرة مع Salla API عبر OAuth 2.0 لقراءة منتجات المتجر وإدراجها تلقائياً في الصفحات.

### المميزات الرئيسية

- **محرر Drag & Drop** — GrapesJS مع 7 Blocks عربية مخصصة
- **تكامل مع سلة** — OAuth دخول، قراءة المنتجات، ربط مباشر
- **منتج صالح للـ SaaS** — متعدد المستأجرين (multi-tenant)، كل تاجر يرى صفحاته فقط
- **واجهة عربية كاملة** — RTL، خطوط عربية، تسميات بالعربية
- **تحليلات و Heatmaps** — تتبع المشاهدات، النقرات، التمرير
- **نشر الصفحات** — الصفحات المنشورة تُعرض للزوار عبر `/api/v1/pages/render/:slug`

---

## التقنيات

| الطبقة | التقنية | ملاحظات |
|--------|---------|---------|
| **الواجهة الأمامية** | React 19 + TypeScript + Vite | SPA مع React Router |
| **المحرر** | GrapesJS 0.22 | محرر WYSIWYG مرئي |
| **التنسيق** | Tailwind CSS 3 | تصميم داكن، RTL |
| **الخادم** | Node.js + Express + TypeScript | REST API |
| **ORM** | Prisma | PostgreSQL |
| **قاعدة البيانات** | PostgreSQL 15 | Railway plugin أو Docker |
| **المصادقة** | JWT + Salla OAuth 2.0 | Salla Partner Portal |
| **التخزين** | محلي (public/uploads/) | جاهز للتوسع لـ S3/MinIO |
| **التشغيل** | Docker & Docker Compose | Railway-ready |

---

## هيكل المشروع

```
salla-page-builder-v2/
│
├── backend/                          # الخادم — Node.js + Express + Prisma
│   ├── src/
│   │   ├── index.ts                  # نقطة الدخول — Express server على PORT 3001
│   │   ├── lib/prisma.ts             # Singleton PrismaClient
│   │   ├── middleware/auth.ts        # JWT middleware — يتحقق من التوكن ويربط المستخدم
│   │   ├── config/
│   │   │   ├── s3.ts                 # S3/MinIO config (للتخزين)
│   │   │   └── salla.ts             # Salla API constants
│   │   └── routes/
│   │       ├── index.ts              # يجمع كل المسارات تحت /api/v1
│   │       ├── salla.ts              # OAuth: redirect + callback مع Salla
│   │       ├── auth.ts               # GET /me — بيانات المستخدم الحالي
│   │       ├── pages.ts              # CRUD الصفحات + render العام
│   │       ├── templates.ts          # قوالب جاهزة
│   │       ├── elements.ts           # عناصر/Blocks
│   │       ├── products.ts           # منتجات التاجر من Salla API
│   │       ├── assets.ts             # رفع الصور
│   │       ├── analytics.ts          # تتبع الأحداث + heatmaps
│   │       └── app-functions.ts      # Salla App Functions webhook
│   ├── prisma/
│   │   └── schema.prisma             # مخطط قاعدة البيانات — 8 جداول
│   ├── public/uploads/               # الصور المرفوعة محلياً
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile                    # Dockerfile للإنتاج (node:20-alpine)
│
├── frontend/                         # الواجهة — React + Vite + GrapesJS
│   ├── src/
│   │   ├── main.tsx                  # مدخل React
│   │   ├── App.tsx                   # Router: /login, /dashboard, /pages, /editor/:id, /templates, /settings
│   │   ├── types/index.ts            # TypeScript interfaces (Page, Template, User, etc.)
│   │   ├── api/
│   │   │   ├── client.ts            # Axios instance — baseURL + JWT interceptor
│   │   │   ├── pages.ts             # getPages, getPage, createPage, updatePage, deletePage
│   │   │   ├── templates.ts         # getTemplates, getTemplate
│   │   │   ├── elements.ts          # getElements
│   │   │   └── analytics.ts         # getPageAnalytics, getHeatmapData
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx        # "تسجيل الدخول بحساب سلة" — redirect لـ OAuth
│   │   │   ├── OAuthCallback.tsx    # يستقبل token من Salla، يحفظه، يروح لـ dashboard
│   │   │   ├── Dashboard.tsx        # لوحة تحكم — إحصائيات + آخر الصفحات
│   │   │   ├── PagesList.tsx        # قائمة الصفحات — كروت مع create/edit/delete
│   │   │   ├── PageEditor.tsx       # ⭐ المحرر — GrapesJS + sidebar + toolbar
│   │   │   ├── TemplatesList.tsx    # معرض القوالب
│   │   │   └── Settings.tsx         # إعدادات المستخدم
│   │   ├── components/
│   │   │   ├── Layout/
│   │   │   │   ├── DashboardLayout.tsx  # هيكل الصفحات الداخلية (sidebar + topbar + content)
│   │   │   │   └── Sidebar.tsx          # قائمة جانبية: لوحة التحكم، صفحاتي، القوالب، الإعدادات
│   │   │   └── Editor/
│   │   │       ├── CustomBlocks.ts      # تعريف الـ 7 Blocks العربية
│   │   │       ├── EditorToolbar.tsx    # شريط أدوات المحرر: حفظ، نشر، معاينة
│   │   │       └── SallaProductPicker.tsx  # منتقي منتجات سلة داخل المحرر
│   │   ├── utils/helpers.ts         # formatDate, formatNumber, slugify
│   │   └── index.css                # Tailwind directives + GrapesJS تنسيقات
│   ├── package.json
│   ├── vite.config.ts               # Vite + proxy لـ /api → localhost:3001
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── tsconfig.json
│   ├── nginx.conf                    # Nginx config للإنتاج (SPA routing)
│   └── Dockerfile                    # Multi-stage build (node:20-alpine → nginx:alpine)
│
├── .env.example                      # المتغيرات البيئية المطلوبة
├── railway.json                      # Railway deployment config
└── .gitignore
```

---

## إعداد التطوير محلياً

### المتطلبات

- Node.js 20+
- PostgreSQL (محلي أو Docker)
- npm

### تشغيل قاعدة البيانات (Docker)

```bash
docker run -d --name salla-pg \
  -e POSTGRES_USER=salla_user \
  -e POSTGRES_PASSWORD=salla_pass \
  -e POSTGRES_DB=salla_page_builder \
  -p 5432:5432 \
  postgres:15-alpine
```

### إعداد الـ Backend

```bash
cd backend
cp .env.example .env
# عدّل DATABASE_URL في .env لو مش localhost
npm install
npx prisma migrate dev --name init   # ينشئ الجداول
npm run dev                           # يشغل على http://localhost:3001
```

### إعداد الـ Frontend

```bash
cd frontend
cp .env.example .env                  # VITE_API_URL=http://localhost:3001
npm install
npm run dev                           # يشغل على http://localhost:5173
```

### فتح التطبيق

1. افتح `http://localhost:5173`
2. اضغط "تسجيل الدخول بحساب سلة" — هيحولك لـ Salla OAuth
3. بعد تسجيل الدخول، هترجع للـ Dashboard
4. اضغط "إنشاء صفحة جديدة" — هيدخلك على المحرر

> **ملاحظة:** OAuth يحتاج Salla Partner App (Client ID + Secret) حقيقي. للتطوير المحلي بدون Salla، استخدم `/api/v1/auth/salla` مع بيانات وهمية.

---

## المتغيرات البيئية

انسخ `.env.example` إلى `.env` واملأ القيم:

| المتغير | الوصف | مطلوب؟ |
|---------|-------|--------|
| `SALLA_CLIENT_ID` | Client ID من Salla Partner Portal | ✅ للإنتاج |
| `SALLA_CLIENT_SECRET` | Client Secret من Salla Partner Portal | ✅ للإنتاج |
| `SALLA_REDIRECT_URI` | `http://localhost:3001/api/v1/auth/salla/callback` | ✅ |
| `DATABASE_URL` | `postgresql://salla_user:salla_pass@localhost:5432/salla_page_builder` | ✅ |
| `JWT_SECRET` | أي string عشوائي طويل | ✅ |
| `PORT` | منفذ الخادم (افتراضي: 3001) | لا |
| `NODE_ENV` | `development` أو `production` | لا |
| `FRONTEND_URL` | رابط الواجهة (لـ CORS) | ✅ |

---

## الـ API

كل المسارات تحت `/api/v1`. الـ API يرجع JSON دائماً.

### المصادقة (Auth)

| المسار | الطريقة | المصادقة | الوصف |
|--------|---------|----------|-------|
| `/auth/salla` | GET | لا | توجيه لصفحة تسجيل دخول سلة |
| `/auth/salla/callback` | GET | لا | OAuth callback — يستقبل code، يصدر JWT |
| `/auth/me` | GET | JWT | بيانات المستخدم الحالي |

### الصفحات (Pages)

| المسار | الطريقة | المصادقة | الوصف |
|--------|---------|----------|-------|
| `/pages` | GET | JWT | قائمة صفحات المستخدم |
| `/pages` | POST | JWT | إنشاء صفحة جديدة `{name, slug, templateId?}` |
| `/pages/:id` | GET | JWT | تفاصيل صفحة |
| `/pages/:id` | PUT | JWT | تحديث صفحة `{htmlContent, cssContent, jsContent, status, metadata?, gjs_data?}` |
| `/pages/:id` | DELETE | JWT | حذف صفحة |
| `/pages/render/:slug` | GET | لا 🔓 | عرض الصفحة المنشورة كـ HTML كامل (للزوار) |

### القوالب والعناصر

| المسار | الطريقة | المصادقة | الوصف |
|--------|---------|----------|-------|
| `/templates` | GET | JWT | قائمة القوالب النشطة |
| `/templates/:id` | GET | JWT | تفاصيل قالب |
| `/elements` | GET | JWT | قائمة العناصر النشطة |

### المنتجات (من سلة)

| المسار | الطريقة | المصادقة | الوصف |
|--------|---------|----------|-------|
| `/products` | GET | JWT | منتجات التاجر `?page=1&per_page=20&keyword=` |
| `/products/:id` | GET | JWT | تفاصيل منتج |

### التحليلات (Analytics)

| المسار | الطريقة | المصادقة | الوصف |
|--------|---------|----------|-------|
| `/analytics/track` | POST | لا 🔓 | تسجيل حدث (pageview, click, conversion) |
| `/analytics/heatmap` | POST | لا 🔓 | تسجيل بيانات heatmap |
| `/analytics/pages/:pageId` | GET | JWT | إحصائيات صفحة |
| `/analytics/heatmap/:pageId` | GET | JWT | بيانات heatmap صفحة |

### الأصول (Assets)

| المسار | الطريقة | المصادقة | الوصف |
|--------|---------|----------|-------|
| `/assets` | GET | JWT | قائمة صور المستخدم |
| `/assets` | POST | JWT | رفع صورة (multipart: `file`) |
| `/assets/:id` | DELETE | JWT | حذف صورة |

### فحص الصحة

| المسار | الطريقة | المصادقة | الوصف |
|--------|---------|----------|-------|
| `/health` | GET | لا | `{ "status": "ok", "timestamp": "..." }` |

---

## النشر على Railway

### هيكل Railway

يستخدم المشروع خدمتين على Railway:

1. **Backend** — Dockerfile من `backend/Dockerfile`
2. **Frontend** — Dockerfile من `frontend/Dockerfile`، يُبنى static ويُخدم عبر Nginx
3. **PostgreSQL** — Railway plugin (يُضاف تلقائياً)

### خطوات النشر

1. تأكد من تثبيت Railway CLI:
   ```bash
   npm install -g @railway/cli
   railway login
   ```

2. من مجلد المشروع، ارفع الخدمات:
   ```bash
   # الـ Backend
   railway up --service backend
   
   # الـ Frontend  
   railway up --service frontend
   ```

3. أضف PostgreSQL plugin من لوحة تحكم Railway

4. اضبط المتغيرات البيئية في Railway Dashboard (شاهد قسم المتغيرات أعلاه)

5. استخدم `DATABASE_URL` المُولَّد تلقائياً من PostgreSQL plugin

### ملف `railway.json`

```json
{
  "build": { "builder": "DOCKERFILE", "dockerfilePath": "backend/Dockerfile" },
  "deploy": {
    "startCommand": "npx prisma migrate deploy && node dist/index.js",
    "healthcheckPath": "/api/v1/health",
    "restartPolicyType": "ON_FAILURE",
    "numReplicas": 1
  }
}
```

---

## قاعدة البيانات — Prisma Schema

8 جداول رئيسية:

| الجدول | الوصف |
|--------|-------|
| `User` | تجار سلة — `sallaMerchantId` (unique), `email`, `accessToken`, `refreshToken` |
| `LandingPage` | الصفحات — `name`, `slug` (unique), `htmlContent`, `cssContent`, `jsContent`, `status` (DRAFT/PUBLISHED), `metadata` (JSON) |
| `Template` | قوالب جاهزة — `name`, `htmlContent`, `category`, `isBuiltIn` |
| `Element` | عناصر/Blocks قابلة لإعادة الاستخدام |
| `Asset` | الصور المرفوعة — مرتبطة بـ `userId` |
| `PageAnalytics` | أحداث التحليلات — `eventType`, `sessionId`, `value` |
| `HeatmapData` | بيانات الخرائط الحرارية — `xCoordinate`, `yCoordinate`, `scrollDepth` |
| `Integration` | تكاملات خارجية — `serviceName`, `apiKey`, `settings` (JSON) |

---

## لـ AI Agents والمطورين

### هيكل الـ API response

كل استجابة تتبع هذا الشكل:

```json
// نجاح — صفحة واحدة
{ "page": { "id": "...", "name": "...", ... } }

// نجاح — قائمة
{ "pages": [...], "pagination": { "page": 1, "limit": 20, "total": 50, "totalPages": 3 } }

// خطأ
{ "error": "رسالة الخطأ", "code": "ERROR_CODE" }
```

### تدفق المصادقة

```
1. المتصفح → GET /api/v1/auth/salla
2. إعادة توجيه → accounts.salla.sa/oauth2/auth
3. المستخدم يسجل دخول سلة
4. إعادة توجيه → /api/v1/auth/salla/callback?code=xxx
5. الخادم يبادل code بـ access_token من سلة
6. الخادم يجيب بيانات التاجر من سلة
7. الخادم يعمل upsert للمستخدم في قاعدة البيانات
8. الخادم يصدر JWT ويرسله للـ frontend
9. الـ frontend يخزن JWT في localStorage
10. كل طلب بعد كده يحمل `Authorization: Bearer <JWT>`
```

### تدفق المحرر (Page Editor)

```
1. المستخدم يضغط "إنشاء صفحة" → POST /api/v1/pages {name, slug}
2. المستخدم يدخل المحرر → GET /api/v1/pages/:id
3. GrapesJS يُهيأ مع البيانات الموجودة
4. كل تعديل يُخزن في localStorage (استرجاع عند crash)
5. المستخدم يضغط "حفظ" → PUT /api/v1/pages/:id {htmlContent, cssContent, jsContent, metadata: {gjsData}}
6. المستخدم يضغط "نشر" → PUT /api/v1/pages/:id {status: "PUBLISHED"}
7. الصفحة تصبح متاحة للزوار → GET /api/v1/pages/render/:slug
```

### تدفق عرض الصفحة للزائر

```
1. الزائر يزور GET /api/v1/pages/render/:slug
2. الخادم يبحث عن الصفحة المنشورة بهذا slug
3. لو لقاها: يرجع HTML كامل مع CSS + JS + tracking script
4. tracking script يرسل pageview + click heatmap للـ analytics endpoints
```

### Blocks المحرر الجاهزة (CustomBlocks.ts)

| الـ ID | الاسم العربي | الفئة |
|--------|-------------|-------|
| `hero-section` | 🏠 قسم البطل | أقسام |
| `product-card` | 🛍️ بطاقة منتج | منتجات |
| `countdown-timer` | ⏱️ عداد تنازلي | عناصر |
| `testimonials` | 💬 آراء العملاء | أقسام |
| `features-grid` | ⭐ مميزات المنتج | أقسام |
| `cta-section` | 📢 دعوة للإجراء | عناصر |
| `lead-form` | 📋 نموذج بيانات | نماذج |

---

## حالة المشروع الحالية

### ✅ مكتمل

- [x] Backend كامل — كل الـ routes والمiddleware و Prisma schema
- [x] Frontend كامل — كل الصفحات والمكونات والمحرر
- [x] OAuth flow مع Salla
- [x] GrapesJS Editor مع 7 Blocks عربية
- [x] Public page rendering مع tracking
- [x] تحليلات و Heatmaps
- [x] Docker & Railway config
- [x] TypeScript types متسقة بين الـ frontend والـ backend
- [x] Frontend build ناجح ✅

### 🔧 يحتاج تكملة

- [ ] ربط Salla Partner Portal حقيقي (Client ID + Secret)
- [ ] Seed data للقوالب الجاهزة
- [ ] Cloudinary/S3 للتخزين (حالياً تخزين محلي)
- [ ] Stripe/Paddle للدفع والاشتراكات
- [ ] نظام الأدوار والصلاحيات (Roles/Permissions)
- [ ] اختبارات وحدات وتكامل
- [ ] CI/CD pipeline

---

## سكربتات مفيدة

```bash
# تشغيل الـ backend في وضع التطوير
cd backend && npm run dev

# تشغيل الـ frontend في وضع التطوير
cd frontend && npm run dev

# بناء الـ frontend للإنتاج
cd frontend && npm run build

# إنشاء migration جديد بعد تعديل schema.prisma
cd backend && npx prisma migrate dev --name <وصف_التغيير>

# تشغيل الـ seed data
cd backend && npx ts-node prisma/seed.ts

# فتح Prisma Studio (واجهة رسومية لقاعدة البيانات)
cd backend && npx prisma studio

# بناء وتشغيل كل الخدمات عبر Docker
docker compose up -d
```

---

## المساهمة والتطوير

1. اعمل fork للمشروع
2. اعمل branch للميزة: `git checkout -b feature/اسم-الميزة`
3. اعمل commit للتغييرات
4. ارفع للـ branch: `git push origin feature/اسم-الميزة`
5. افتح Pull Request

---

## الترخيص

MIT License — انسخ، عدّل، استخدم بحرية.

---

## روابط مهمة

- [Salla Partner Portal](https://salla.partners) — لتسجيل التطبيق والحصول على OAuth credentials
- [Salla API Docs](https://docs.salla.dev) — وثائق Salla API
- [GrapesJS Docs](https://grapesjs.com/docs/) — وثائق محرر GrapesJS
- [Prisma Docs](https://www.prisma.io/docs) — وثائق Prisma ORM
- [Railway Docs](https://docs.railway.app) — وثائق Railway للنشر

---

> **آخر تحديث:** 18 مايو 2026
> **Commit:** `6409407` — 65 ملف، 7,365 سطر
