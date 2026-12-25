# ماركت العباسي - Cloudflare Pages

## الملفات
- `index.html`: واجهة الموقع ولوحة التحكم.
- `functions/api/config.js`: قراءة إعدادات المتجر.
- `functions/api/admin.js`: حفظ الإعدادات.
- يجب إنشاء KV Namespace وربطه بالمشروع باسم `STORE`.

## إعداد Cloudflare (مرة واحدة)
1. من لوحة Cloudflare افتح **Storage & databases** ثم **Workers KV** (قد يظهر الاسم KV).
2. اضغط **Create namespace** وأنشئ مساحة باسم `market-alabbasi-store`.
3. ارجع إلى **Workers & Pages** وافتح مشروع Pages الخاص بالموقع.
4. افتح **Settings** ثم **Bindings** ثم **Add** أو **Add binding**.
5. اختر **KV Namespace**، واجعل Variable name أو Binding name هو `STORE`، واختر namespace `market-alabbasi-store`، ثم Save.
6. افتح **Deployments** ثم أعد نشر آخر deployment (Retry deployment أو Create deployment).

## لوحة التحكم
افتح الموقع واضغط «لوحة التحكم». الرقم السري الابتدائي: `123455`.

## مهم
InstaPay handle هو `kiqef@instapay`. الصفحة تنسخ الحساب وتفتح موقع InstaPay؛ المستخدم يكمل التحويل داخل التطبيق بنفسه. لا يتم تنفيذ تحويل تلقائي.
