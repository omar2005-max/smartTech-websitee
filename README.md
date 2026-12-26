# SmartTech — موقع شركة خدمات تقنية وبرمجية

مشروع فردي لمادة **تصميم الويب (Web Design)** — تنفيذ برمجي لتصميم Figma المعتمد والمسلّم.
الموقع عربي RTL بخط **Cairo**، تصميم فاتح نظيف، أزرق مؤسسي، وفوتر كحلي داكن.

- **البريد:** info@smarttech.com (عمر محمد عمر)
- **الموقع:** صنعاء، اليمن
- **تصميم:** عمر محمد عمر

## التشغيل

> ⚠️ **مهم:** النوافذ المنبثقة تُحمّل محتواها بـ **Ajax**، وAjax لا يعمل عند فتح الصفحات
> مباشرة من القرص (`file://`) بسبب حماية المتصفح. شغّل الموقع عبر خادم محلي:

```bash
# من جذر المشروع
python -m http.server 8000
# ثم افتح: http://localhost:8000
```

أو استخدم إضافة **Live Server** في VS Code، أو انشر المشروع على **GitHub Pages**
(ملف `index.html` في الجذر يحوّل تلقائيًا إلى `html/index.html`).

## هيكل المشروع

```
smarttech/
├── index.html            تحويل إلى html/index.html (لـ GitHub Pages)
├── html/
│   ├── index.html        الرئيسية (واجهة + معرض أعمالنا + خدماتنا التقنية)
│   ├── services.html     خدماتنا المتكاملة (6 خدمات)
│   ├── about.html        من نحن + جدول إنجازاتنا بالأرقام
│   ├── contact.html      تواصل معنا (نموذج + معلومات + أيقونات اجتماعية)
│   ├── auth.html         تسجيل الدخول وإنشاء حساب جنبًا إلى جنب
│   └── partials/         محتوى النوافذ المنبثقة المحمّل بـ Ajax
│       ├── service-web.html / service-mobile.html / service-uiux.html
│       ├── service-cloud.html / service-ai.html / service-security.html
│       └── success.html  نافذة «تم إرسال طلبك بنجاح!»
├── css/
│   ├── style.css         الهوية والمكونات والهيدر الثابت والفوتر
│   └── responsive.css    Media Queries عند 992 / 768 / 576
├── js/
│   ├── main.js           Toast + ظل الهيدر + الرابط النشط + قائمة الجوال
│   ├── validation.js     التحقق من نماذج الدخول والحساب والتواصل
│   └── modals.js         تحميل محتوى النافذتين بـ Ajax
├── images/               hero-illustration / about-illustration / portfolio-dashboard
├── videos/               مجلد الفيديوهات التعريفية
└── slider/engine1/       ملفات سلايدر معرض أعمالنا (WowSlider)
```

## ملاحظة عن WowSlider

محرك WowSlider الرسمي يُولّد من تطبيق WowSlider لسطح المكتب، وهو غير متوفر في بيئة
التطوير التي بُني فيها هذا المشروع. لذلك كُتبت ملفات `slider/engine1/`
(`style.css` + `wowslider.js` + `script.js`) **بنفس بنية وأسماء WowSlider القياسية**
(`#wowslider-container1` / `.ws_images` / `.ws_bullets` / `.ws_next` / `.ws_prev`)
مع أسهم ونقاط وتشغيل تلقائي ودعم لمس.

**لاستبدالها بالملفات المولّدة رسميًا:** ولّد السلايدر من تطبيق WowSlider، ثم انسخ
مجلدَي `engine1` و`data1` الناتجين إلى `slider/`، وحدّث روابط الصور في
`html/index.html` — دون الحاجة لتغيير بنية HTML.

## خريطة المتطلبات الـ14

| # | المتطلب | مكانه في المشروع |
|---|---|---|
| 1 | تصميم Figma لكل الصفحات قبل الكود | جاهز ومسلّم للدكتورة |
| 2 | مجلدات منظمة ومنفصلة | `html / css / js / images / videos / slider` |
| 3 | وسوم HTML5 دلالية | `header / nav / main / section / article / aside / figure / footer` في كل الصفحات |
| 4 | عناصر HTML متنوعة | عناوين وفقرات وقوائم `ul/ol` وجدول «إنجازاتنا بالأرقام» في `about.html` |
| 5 | 5 صفحات مترابطة + تواصل بـ Font Awesome | 5 صفحات (6 واجهات) وأيقونات اجتماعية في `contact.html` |
| 6 | Sign Up / Login مع Validation | `auth.html` + `js/validation.js` |
| 7 | شريط صور WowSlider | «معرض أعمالنا» في الرئيسية + `slider/engine1/` |
| 8 | CSS Grid / Flexbox | Grid لبطاقات الخدمات، Flexbox للهيدر والفوتر والبطاقات |
| 9 | تصميم متجاوب Media Queries | `css/responsive.css` عند 992 و768 و576 |
| 10 | Toast Notification | مكتبة Toastify في النماذج وأخطاء Ajax |
| 11 | نافذتان Modal بـ Ajax | تفاصيل الخدمة + نجاح الإرسال من `html/partials/` |
| 12 | إطار Bootstrap | Bootstrap 5.3 RTL عبر CDN في كل الصفحات |
| 13 | مكتبة jQuery | jQuery 3.7 عبر CDN: Ajax والتحقق والهيدر والسلايدر |
| 14 | رفع كامل على GitHub | يُرفع هذا المجلد كاملًا إلى المستودع |

## المكتبات المستخدمة (CDN + بديل محلي)

- Bootstrap 5.3.3 (RTL) — jsDelivr
- jQuery 3.7.1 — code.jquery.com
- Font Awesome 6.5.2 — cdnjs
- Toastify-js — jsDelivr
- خط Cairo — Google Fonts

> **يعمل بدون إنترنت أيضًا:** توجد نسخ محلية من نفس المكتبات داخل
> `css/vendor/` و`js/vendor/`. إذا تعذّر تحميل أي مكتبة من الـCDN
> (مثلًا عند انقطاع الإنترنت) تُحمّل النسخة المحلية تلقائيًا،
> فيستمر تسجيل الدخول وباقي الموقع في العمل عبر Live Server.

> **قاعدة كلمة المرور في نماذج الدخول وإنشاء الحساب:**
> 8 أحرف على الأقل، وتحتوي على حرف ورقم على الأقل
> (مثال صحيح: `Test1234`).
