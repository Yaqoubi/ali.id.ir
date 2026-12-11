# Persian Fonts Skill (`persian-fonts-skill`)

**آدرس پایه‌ی استقرار (`BASE_URL`):** `https://ali.id.ir/apps/font-skill/`

اسکیل سبک و استاندارد برای جایگزینی فونت پیش‌فرض خروجی‌های آموزشی هوش مصنوعی (به‌جای Vazirmatn) با ترکیب **لاله‌زار (تیترها)** و **میخک (متن بدنه)**. معلمان کافی است لینک زیر را ابتدای پرامپت خود بگذارند:

> محتوای `https://ali.id.ir/apps/font-skill/llm.txt` را مطالعه کن

## ساختار پوشه
- `llm.txt`: دستورالعمل فشرده و خودبسنده برای مدل‌های هوش مصنوعی.
- `css/fonts.css` و `css/v1/fonts.css`: فایل‌های CSS با آدرس مطلق، متغیرها و کلاس‌های آماده (`.fa-heading` و `.fa-body`).
- `css/mikhak.css` و `css/lalezar.css`: فایل‌های تفکیکی برای بارگذاری هر فونت به‌صورت جداگانه.
- `fonts/`: ۴ فایل WOFF2 ساب‌ست‌شده (`Mikhak-Regular`, `Mikhak-Medium`, `Mikhak-Bold`, `Lalezar-Regular`).
- `examples/worksheet-example.html`: کاربرگ تعاملی نمونه (علوم — چرخه‌ی آب).
- `LICENSES/`: متن کامل مجوز SIL OFL 1.1 و جدول منابع رسمی.
- `_headers` و `.htaccess`: تنظیمات CORS، `Content-Type` و کش مرورگر.
- `build/build_fonts.py`: اسکریپت ساخت/ساب‌ست فونت‌ها و تولید خودکار CSSها بر اساس `BASE_URL`.

## تغییر آدرس پایه (BASE_URL)
برای تغییر دامنه یا مسیر استقرار، فقط متغیر `BASE_URL` را در بالای `build/build_fonts.py` ویرایش کنید و اسکریپت را اجرا کنید (و لینک‌های `llm.txt` و `examples/worksheet-example.html` را هم‌راستا کنید):

```bash
python3 build/build_fonts.py
```

## راهنمای آپلود روی سرور
1. تمام محتویات پوشه‌ی `persian-fonts-skill/` (به‌جز پوشه‌ی `build/` که اختیاری است) را داخل مسیر `/apps/font-skill/` روی هاست `ali.id.ir` آپلود کنید.
2. در هاست Apache (مانند cPanel/DirectAdmin) فایل `.htaccess` به‌صورت خودکار اعمال می‌شود؛ در Cloudflare Pages یا Netlify فایل `_headers` فعال می‌شود.
3. اگر Nginx دارید، معادل همین هدرها (`Access-Control-Allow-Origin: *`، `Cache-Control: public, max-age=31536000, immutable` برای `fonts/` و `font/woff2`) را در بلوک `location /apps/font-skill/` اضافه کنید.
4. پس از آپلود، این سه آدرس را در مرورگر یا با `curl -I` بررسی کنید:
   - `https://ali.id.ir/apps/font-skill/llm.txt`
   - `https://ali.id.ir/apps/font-skill/css/v1/fonts.css`
   - `https://ali.id.ir/apps/font-skill/examples/worksheet-example.html`
