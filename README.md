# كشكول | KASHKOOL — متجر إلكتروني

واجهة متجر عربية RTL بألوان الأخضر والبيج، مبنية بـ Next.js وSupabase.

## ما الذي يتضمنه؟
- أقسام العناية الصحية والأدوات المنزلية والمشروبات.
- عرض المنتجات والصور والأسعار والبحث والتصنيف.
- سلة مشتريات وتأكيد الطلب.
- الدفع عند الاستلام.
- إنشاء حساب وتسجيل الدخول عبر Supabase Auth.
- لوحة إدارة على `/admin`: المنتجات، رفع الصور، المخزون، الطلبات، حالات الطلب، الشحن والعروض.
- قاعدة بيانات PostgreSQL وسياسات وصول RLS.

## التشغيل محلياً
1. ثبّت Node.js 20 أو أحدث.
2. أنشئ مشروعاً في https://supabase.com .
3. من Supabase SQL Editor شغّل محتوى `supabase/schema.sql`.
4. من Storage أنشئ bucket باسم `product-images` واجعله Public لعرض صور المنتجات.
5. انسخ `.env.example` إلى `.env.local` وأدخل Project URL و anon/public key من إعدادات Supabase.
6. نفّذ:
   ```bash
   npm install
   npm run dev
   ```
7. افتح `http://localhost:3000`.

## تفعيل حساب المدير
1. أنشئ حساباً من واجهة المتجر.
2. من Supabase Authentication انسخ UUID الخاص بالحساب.
3. نفّذ في SQL Editor:
   ```sql
   insert into public.admins(user_id) values ('ضع-UUID-الحساب-هنا');
   ```
4. سجّل الدخول بهذا الحساب ثم افتح `http://localhost:3000/admin`.

## النشر المجاني على Cloudflare Pages (Static Export)
1. ارفع محتويات المشروع إلى مستودع GitHub.
2. افتح https://dash.cloudflare.com/ ثم Workers & Pages → Create → Pages → Connect to Git.
3. اختر مستودع `kashkool-store`.
4. اختر Framework preset: Next.js (Static HTML Export) إن ظهر، أو None.
5. Build command: `npm run build`، وBuild output directory: `out`.
6. أضف متغيري البيئة `NEXT_PUBLIC_SUPABASE_URL` و `NEXT_PUBLIC_SUPABASE_ANON_KEY` في إعدادات البناء.
7. اضغط Save and Deploy. سيعطيك Cloudflare نطاقاً فرعياً مجانياً على `pages.dev`؛ جرّب حجز `kashkool.pages.dev`، فالاسم ليس مضمون التوفر.
8. في Supabase Authentication → URL Configuration أضف رابط Pages المنشور إلى Site URL وRedirect URLs.

ملاحظة: هذا المشروع يستخدم تصدير Next.js ثابتاً (`output: export`) حتى يمكن نشر الواجهة على Pages. قاعدة البيانات والمصادقة وتخزين الصور تظل مستضافة على Supabase. لا توجد وظائف Next.js server-side في هذا النمط.

## ملاحظات إطلاق مهمة
- هذه نسخة تأسيسية قابلة للتشغيل والتطوير، وليست موقعاً منشوراً أو مربوطاً بحساب استضافة بعد.
- لا تضع Service Role Key في المتصفح. استخدم anon/public key فقط.
- قبل استقبال طلبات حقيقية، أضف تحققاً خادمياً للأسعار والمخزون وإجراءً ذرياً لإنشاء الطلب وخصم الكميات؛ لا تعتمد على إجمالي السعر المرسل من المتصفح في بيئة إنتاج.
- أضف صفحات سياسة الخصوصية والاسترجاع والشحن ووسائل التواصل وبيانات النشاط التجاري قبل الإطلاق.
- تكلفة الشحن الافتراضية 45 ج.م ويمكن تعديلها من لوحة الإدارة.
