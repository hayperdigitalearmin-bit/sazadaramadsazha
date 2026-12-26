# راه‌اندازی ورود مدیر — Daramadsazha

## وضعیت فعلی
- مسیر پنل مدیر: `/admin`
- ورود ایمیل/رمز عبور موجود است.
- دکمه ورود Google به رابط مدیر اضافه شده است؛ برای فعال‌شدن واقعی باید Google Provider در Supabase تنظیم شود.
- پس از هر روش ورود، فقط حسابی که `profiles.role = 'admin'` دارد وارد پنل می‌شود. حساب عادی به‌صورت خودکار مدیر نمی‌شود.
- هیچ رمز عبور، کلید خصوصی یا کلید سرویس نباید در چت یا کد سمت مرورگر قرار گیرد.

## فعال‌سازی Google OAuth
1. در Google Cloud Console یک OAuth Client از نوع Web application بساز.
2. Authorized redirect URI را روی این آدرس قرار بده:
   `https://tnpxthlwdqlnpaxufbrd.supabase.co/auth/v1/callback`
3. در Supabase Dashboard → Authentication → Providers → Google، Provider را فعال و Client ID و Client Secret را در همان پنل امن وارد کن.
4. در Authentication → URL Configuration، آدرس‌های بازگشت مجاز را برای محیط آزمایشی و دامنه تولیدی نهایی ثبت کن. دامنه تولیدی تا زمان رفع DNS و اتصال Vercel تأییدشده نیست؛ از آدرس ing.ng به‌عنوان مقصد OAuth اپ استفاده نکن، چون فعلاً صفحه پرداخت/هدایت ing.ng است نه اپ Next.js.
5. با Google وارد `/admin` شو. اگر حساب هنوز نقش مدیر ندارد، ابتدا حساب را بساز و سپس شناسه کاربر را در مسیر امن مدیر پایگاه داده به نقش `admin` ارتقا بده. این ارتقا نباید از مرورگر یا با سیاست عمومی قابل‌نوشتن باشد.

## ورود با ChatGPT
OpenAI قابلیت «Sign in with ChatGPT» را برای وب‌سایت‌ها مستند کرده، اما در حال حاضر دسترسی تجاری آن محدود به شرکای منتخب/دوره آزمایشی است و به OAuth Client ID ثبت‌شده، callback دقیق و تأیید OpenAI نیاز دارد. تا دریافت مجوز و Client ID واقعی، دکمه فعال یا مسیر جعلی ایجاد نمی‌کنیم. راهنما: https://developers.openai.com/siwc/website

## وضعیت استقرار
پیش‌نمایش Vercel قبلی پشت SSO است و دامنه `daramadsaza.ing.ng` هنوز به Vercel متصل/تأیید نشده است. ابتدا اتصال DNS و دسترسی عمومی محیط تولید باید حل شود؛ سپس آدرس دقیق تولید به فهرست مجاز OAuth اضافه شود.
