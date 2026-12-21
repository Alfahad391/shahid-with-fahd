# شاهد مع الفهد

موقع فهد لمسلسلات وبرامج رمضان: طاش ما طاش (أفضل 5 حلقات من كل جزء من 1 إلى 5) وحلقات برنامج نادينا.

## إضافة حلقة جديدة
افتح `data/clips.json` وأضف سطرًا في القسم المناسب:

```json
{ "title": "اسم الحلقة", "youtube": "رمز-الفيديو" }
```

رمز الفيديو هو الجزء اللي بعد `v=` في رابط يوتيوب. مثال: `https://www.youtube.com/watch?v=FUKKYQuLmns` ← رمزه `FUKKYQuLmns`.

## تشغيل الموقع على جهازك
```bash
npm install
npm run dev
```
وافتح http://localhost:3000

## النشر على GitHub Pages
1. ارفع المشروع لمستودع على GitHub (فرع `main`).
2. انقل ملف `github-pages-deploy.yml` إلى المسار `.github/workflows/deploy.yml` (أو من صفحة المستودع: Add file ← Create new file، واكتب الاسم `.github/workflows/deploy.yml` والصق محتوى الملف).
3. في المستودع: Settings ← Pages ← Source اختر **GitHub Actions**.
4. كل ما ترفع تعديل، يُبنى الموقع وينشر تلقائيًا على `https://<اسمك>.github.io/<اسم-المستودع>/`.
