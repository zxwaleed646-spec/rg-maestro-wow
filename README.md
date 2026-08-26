# RG MAESTRO — PUBG Mobile WOW

واجهة esports متعددة الصفحات مبنية بـ **React + Vite + Tailwind CSS**، وتستخدم هوية Tactical Broadcast مع فيديو Hero، طبقات Safe Zone، صفحة بث مباشر، محادثة تفاعلية محلية، تسجيل بطولة، جدول مباريات، الفرق، ولوحة الترتيب.

## التشغيل على جهازك

ثبّت Node.js 20 أو أحدث ثم نفّذ الأوامر التالية من مجلد المشروع:

```bash
pnpm install
pnpm dev
```

افتح الرابط الذي يظهره Vite في الطرفية. لفحص المشروع قبل التسليم استخدم:

```bash
pnpm check
pnpm build
```

## رفع المشروع إلى GitHub

أنشئ مستودعًا فارغًا في GitHub ثم نفّذ من جذر المشروع:

```bash
git init
git add .
git commit -m "Build RG MAESTRO tactical broadcast site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

استبدل `YOUR-USERNAME` و`YOUR-REPOSITORY` ببيانات مستودعك. لا ترفع مجلد `node_modules` أو الأسرار؛ ملف `.gitignore` موجود لحمايتهما.

## النشر على GitHub Pages

أضف الملف `.github/workflows/deploy-pages.yml` الموجود في المشروع، ثم ارفع التعديل:

```bash
git add .github/workflows/deploy-pages.yml
git commit -m "Add GitHub Pages deployment"
git push
```

بعدها افتح إعدادات المستودع في GitHub ثم **Settings → Pages** واختر **GitHub Actions** كمصدر النشر. كل عملية Push إلى `main` ستشغّل البناء وتنشر المجلد الثابت الناتج من `dist/public`.

| الإعداد | القيمة |
|---|---|
| Framework | Vite / React |
| Build command | `pnpm build` |
| Published directory | `dist/public` |
| Node version | `20` أو أحدث |
| Entry fallback | `404.html` يتم إنشاؤه تلقائيًا من `index.html` |

## تشغيل الصفحات على GitHub Pages

المشروع يستخدم مسارات داخلية مثل `/tournament` و`/live`. لأن GitHub Pages لا يشغّل خادمًا لإعادة توجيه المسارات، يقوم Workflow بنسخ `dist/public/index.html` إلى `dist/public/404.html` حتى تعمل الصفحات عند فتح الرابط مباشرة أو بعد التحديث.

## المزايا الحالية

صفحة `/` تعرض فيديو الخلفية الأصلي مع particles وscanlines وSafe Zone Ring وعداد المباراة وشريط الحالة. صفحة `/tournament` تحتوي على تفاصيل البطولة والقوانين ونموذج تسجيل مع تحقق فوري ورفع لوقو الفريق وحالة نجاح متحركة. صفحة `/live` تحتوي على واجهة بث تفاعلية وقنوات محادثة ورسائل وتفاعلات. صفحات `/teams` و`/matches` و`/standings` تعرض الوحدات والجدول والترتيب مع فلاتر وتفاصيل تشغيلية. صفحة `/application-status` تعرض نتيجة الطلب، و`/control` مخصصة للإدارة لقبول أو رفض الفرق.

التسجيل والقرارات الآن **مربوطة بالخادم وقاعدة البيانات**. أما محادثة LIVE فهي واجهة تفاعلية محلية في هذه المرحلة؛ تحويلها إلى محادثة متعددة المستخدمين يحتاج خدمة Realtime منفصلة.

## الأصول المرئية

الأصول الكبيرة لا تُحفظ داخل `client/public`. يتم استدعاؤها من تخزين المشروع، وتشمل فيديو الخلفية، crest RG MAESTRO، خلفية الخريطة، وصورة البث.

## مرجع GitHub

إرشادات GitHub Pages الرسمية: [GitHub Pages documentation](https://docs.github.com/en/pages).

## النسخة Full‑Stack والبيانات

بعد ترقية المشروع، أصبحت الطلبات تُحفظ في قاعدة بيانات MySQL/TiDB عبر tRPC. الجداول الأساسية هي `tournaments` و`teams` و`applications` و`applicationStatusHistory`. يتم رفع لوقو الفريق إلى التخزين الآمن، بينما تحفظ قاعدة البيانات `logoKey` و`logoUrl` فقط.

يجب ضبط المتغيرات التالية على الخادم، ولا تضعها داخل GitHub أو داخل ملفات الواجهة:

| المتغير | الاستخدام |
|---|---|
| `DATABASE_URL` | اتصال قاعدة بيانات MySQL/TiDB |
| `DISCORD_WEBHOOK_URL` | إرسال إشعار عند تقديم الطلب أو قبول/رفض الفريق |
| `JWT_SECRET` | توقيع جلسة الدخول |
| `VITE_OAUTH_PORTAL_URL` | بوابة تسجيل الدخول |

لتجهيز الجداول استخدم من بيئة المشروع:

```bash
pnpm install
pnpm drizzle-kit generate
pnpm db:push
```

توجد لوحة الإدارة على `/control`، وهي محمية بحساب admin. بعد تسجيل الدخول يستطيع المدير رؤية الطلبات، إضافة ملاحظة، ثم الضغط على **APPROVE** أو **REJECT**. القرار يُحفظ في قاعدة البيانات ويُرسل إلى Discord، بينما يستطيع قائد الفريق متابعة طلبه من `/application-status` باستخدام رقم المتابعة والبريد.

## تشغيل المشروع من GitHub

GitHub مناسب لحفظ الكود وتشغيل CI/CD. بعد رفع المستودع، شغّل المشروع محليًا عبر `pnpm install` ثم `pnpm dev`، أو اربطه باستضافة Node/Full‑Stack تدعم متغيرات البيئة وقاعدة البيانات. استخدم إعدادات البناء `pnpm build` والتشغيل `pnpm start`.

**تنبيه مهم:** GitHub Pages يشغّل ملفات الواجهة الثابتة فقط، ولا يشغّل Express أو tRPC أو قاعدة بيانات أو Discord Webhook. لذلك استخدم GitHub Pages للواجهة التجريبية فقط، أما النسخة التي تستقبل طلبات حقيقية فشغّلها على استضافة Full‑Stack، مع إبقاء الكود في GitHub وربط النشر التلقائي من فرع `main`. لا ترفع ملف `.env` أو رابط Discord إلى المستودع.

## لوحة التحكم والأعضاء

تتضمن `/control` ثلاثة أقسام: مراجعة طلبات التسجيل، إنشاء وتعديل البطولات، وسجل الأعضاء. كل تسجيل دخول ناجح عبر Manus OAuth يُحفظ تلقائيًا في جدول `users` بدور `user` افتراضيًا. يستطيع المدير تغيير الدور إلى `admin` أو إعادته إلى `user` من قسم **MEMBERS & ROLES**، مع حماية حساب مالك المشروع من التخفيض.

تتضمن إعدادات البطولة الاسم، الرابط المختصر، النبذة، الداعم، المعلق، السعة، الحالة، وتاريخ البداية. البطولة المفتوحة تظهر تلقائيًا في صفحة البطولة، ويُحدّث عدد الفرق المعتمدة من الطلبات المحفوظة في قاعدة البيانات.

يوجد ملف `.github/workflows/ci.yml` لتشغيل `pnpm check` و`pnpm test` و`pnpm build` تلقائيًا مع كل Push أو Pull Request إلى `main`. احفظ أسرار التشغيل في Secrets الخاصة ببيئة الاستضافة، وليس داخل مستودع GitHub.
