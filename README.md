# ماركت العباسي — Cloudflare Pages

## محتويات المشروع
- `index.html`: صفحة العملاء ولوحة التحكم.
- `functions/api/config.js`: قراءة بيانات الصفحة.
- `functions/api/admin.js`: حفظ البيانات وتغيير الرقم السري.
- `wrangler.toml`: إعداد ربط Cloudflare KV.

## النشر على Cloudflare Pages
1. فك ضغط الملف وارفع المجلد إلى GitHub، أو ارفعه كمشروع Direct Upload في Cloudflare Pages.
2. في Cloudflare افتح Workers & Pages ثم أنشئ Pages project واربط مستودع GitHub.
3. اجعل Build command فارغاً، وBuild output directory هو `.`.
4. من إعدادات المشروع افتح Settings > Functions > KV namespace bindings.
5. أضف binding باسم `STORE` واربطه بـ KV Namespace جديد (مثلاً `market-alabbasi-data`).
6. أعد نشر المشروع بعد إضافة الربط.

## لوحة التحكم
افتح رابط الموقع ثم اضغط «لوحة التحكم».
الرقم السري الأولي: `242001`.
غيّره من داخل لوحة التحكم بعد أول دخول.

## ملاحظات مهمة
- البيانات تحفظ في Cloudflare KV وتظهر لكل الزوار عند إعادة تحميل الصفحة، ويظل رابط QR نفسه كما هو.
- يجب إعداد KV binding باسم `STORE`؛ من دونه لن تعمل عمليات الحفظ وتغيير الرقم السري.
- عنوان InstaPay الافتراضي المدرج هو `kiqef@instapay`. زر InstaPay ينسخ العنوان ويفتح الموقع الرسمي؛ لا ينفذ التحويل تلقائياً ولا يملأ المبلغ داخل التطبيق.
- صورة العرض تُضاف كرابط صورة مباشر. استخدم رابطاً عاماً ينتهي عادةً بامتداد صورة مثل jpg أو png أو webp.
- راجع بيانات الموقع ورقم InstaPay قبل نشر QR على نطاق واسع.
