# بورتفوليو محمد مبارك — Mohamed Mobark

موقع شخصي static (HTML + CSS + JavaScript فقط، من غير أي build step) جاهز للنشر على GitHub Pages.

## اللي جوه

```
index.html                     الصفحة الوحيدة
styles.css          التصميم كامل
main.js              تبديل اللغة + حركات الظهور + قائمة التنقل النشطة
favicon.svg             أيقونة الموقع
*.png          كروت تصميم المشاريع (1600×1000)
```

الأقسام: hero، نبذة، مهارات، مشاريع (٥ كروت)، تواصل.

## كروت المشاريع

الخمس صور دي كروت تصميم اتعملت مخصوص للبورتفوليو — جرافيك، مش سكرين شوت
للتطبيقات نفسها، ومفيش فيها أي واجهة مزيفة أو داتا حقيقية. كل كرت فيه اسم
المشروع وسطر وصف والتقنيات، ومكتوب عليه «project card · not a screenshot».

كل كرت له مسار ثابت. لو حبيت تحط سكرين شوت حقيقي بعدين، حطه بنفس الاسم بالظبط:

| المشروع | الملف |
| --- | --- |
| Coca Safety System | `coca-safety.png` |
| MERN E-commerce | `ecommerce.png` |
| SMS Dashboard | `sms-dashboard.png` |
| Admin Dashboard | `admin-dashboard.png` |
| NOX Personal Brand | `nox.png` |

مقاس مناسب: 1600×1000 (16:10). التفاصيل في `README.txt`.
لو الصورة مش موجودة، الصفحة بتعرض بلوك تصميم بدل أيقونة الصورة المكسورة.

## النشر على GitHub Pages

### الطريقة الأولى: من الموقع (من غير أي أوامر)

1. اعمل repository جديد اسمه `portfolio` (Public) على github.com/mohamedmobark3773.
2. من صفحة الـ repo: **Add file → Upload files**، واسحب محتويات مجلد `portfolio` كلها (مش المجلد نفسه): `index.html`، `README.md`، و`assets/`.
3. **Commit changes**.
4. **Settings → Pages** → تحت *Build and deployment*: Source = **Deploy from a branch**، Branch = **main**، Folder = **/ (root)** → **Save**.
5. استنى دقيقة، واللينك بيظهر في أعلى نفس الصفحة (هيبقى على شكل
   `https://<اسم-اليوزر>.github.io/<اسم-الريبو>/`).

### الطريقة الثانية: من الترمنال

```bash
cd portfolio
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/mohamedmobark3773/portfolio.git
git push -u origin main
```

بعدها من **Settings → Pages** اختار Branch = `main` و Folder = `/ (root)` واعمل Save.

### لو عايز اللينك يبقى `mohamedmobark3773.github.io` من غير `/portfolio`

سمّي الـ repo `mohamedmobark3773.github.io` بدل `portfolio`، واللينك هيبقى على اسم اليوزر بس من غير أي suffix.

## ملاحظات

- **اللغة:** فيه زرار EN/العربية في الهيدر. الإنجليزي هو الافتراضي، والاختيار بيتحفظ في المتصفح. عايز تجبر لغة معينة في اللينك؟ زوّد `?lang=ar` أو `?lang=en`.
- **الخطوط:** بتتحمّل من Google Fonts (Bricolage Grotesque + Instrument Sans + JetBrains Mono + IBM Plex Sans Arabic). لو عايز الموقع يشتغل أوفلاين بالكامل، نزّل الخطوط في `assets/fonts/` وحدّث `@font-face` في الـCSS.
- **تعديل المحتوى:** كل حاجة في `index.html`. النصوص العربية موجودة في attributes اسمها `data-ar` جنب النص الإنجليزي، فتعديل أي سطر بيبقى في نفس المكان.
- **الدومين المخصص:** لو ربطت دومين، زوّد ملف اسمه `CNAME` فيه الدومين، ومن Settings → Pages فعّل Custom domain.
- كل الحقائق في الصفحة (المشاريع، الشهادات، التعليم، التواصل) مأخوذة من الـCV. مفيش أي حاجة مضافة من برّه.
