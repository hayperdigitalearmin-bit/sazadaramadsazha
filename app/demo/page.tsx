const services = [
  ["✦", "طراحی و توسعه وب‌سایت", "وب‌سایت شرکتی، فروشگاهی و صفحات فرود"],
  ["▣", "طراحی اپلیکیشن", "اپلیکیشن‌های موبایل و وب"],
  ["⌘", "ربات و مینی‌اپ تلگرام", "ربات‌های اختصاصی و اتوماسیون"],
  ["◈", "طراحی و ساخت بازی", "از ایده و نمونه‌سازی تا توسعه"],
  ["♫", "تولید موسیقی و آهنگ", "ساخت آهنگ، تنظیم و میکس"],
  ["♪", "ساخت موزیک‌ویدئو", "سناریو، تولید و تدوین خلاقانه"],
  ["▶", "تولید و تدوین ویدئو", "تیزر، معرفی محصول و محتوای تصویری"],
  ["✧", "طراحی گرافیک و هویت بصری", "لوگو، هویت برند و محتوای گرافیکی"],
  ["◎", "بازاریابی و تبلیغات", "برنامه رشد و جذب مشتری"],
  ["⌖", "مشاوره تخصصی", "مشاوره فنی و کسب‌وکار"],
  ["⇄", "راهکارهای پرداخت", "بررسی روش‌های پرداخت و یکپارچه‌سازی"]
];

export default function DemoPage() {
  return (
    <main className="site fa demo-site" dir="rtl">
      <div className="space-glow glow-one" />
      <div className="space-glow glow-two" />
      <header className="topbar wrap">
        <a className="brand" href="#top" aria-label="Daramadsazha home">
          <span className="brand-mark">D</span><span>daramadsazha<span className="brand-dot">.</span></span>
        </a>
        <nav className="nav-links">
          <a href="#services">خدمات</a><a href="#process">مراحل همکاری</a><a href="#about">درباره ما</a>
        </nav>
        <span className="demo-pill">نسخه نمایشی</span>
      </header>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> استودیوی خلاقیت و فناوری</div>
          <h1>ایده‌ات را به<br /><span className="gradient-text">دنیای دیجیتال</span> تبدیل کن.</h1>
          <p className="hero-sub">از اولین جرقه تا محصول نهایی؛ خدمات طراحی، توسعه، موسیقی و ویدئو را در یک فضای خلاق دنبال کن.</p>
          <div className="hero-actions">
            <a className="primary-btn" href="#services">مشاهده خدمات <span>↗</span></a>
            <a className="text-link" href="#process">مراحل همکاری ↓</a>
          </div>
          <div className="trust-line"><span>✧</span> خدمات متنوع، یک نقطه شروع، یک تیم خلاق</div>
        </div>
        <div className="hero-art" aria-label="تصویر انتزاعی سیاره و مدارها">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
          <div className="planet"><div className="planet-shine" /><div className="planet-ring" /></div>
          <div className="float-card card-top"><span className="float-icon">✦</span><span>IDEATION</span></div>
          <div className="float-card card-bottom"><span className="float-icon">⌘</span><span>BUILD & CREATE</span></div>
          <div className="star star-a">✧</div><div className="star star-b">✦</div><div className="star star-c">·</div>
        </div>
      </section>

      <section className="metrics wrap">
        <div><strong>01</strong><span>یک مسیر برای ایده‌ها</span></div>
        <div><strong>11+</strong><span>دسته خدمات</span></div>
        <div><strong>∞</strong><span>امکان توسعه و همکاری</span></div>
      </section>

      <section className="services-section wrap" id="services">
        <div className="section-heading">
          <div><div className="eyebrow">چه کاری انجام می‌دهیم؟</div><h2>خدماتی برای ساختن ایده‌های بزرگ</h2></div>
          <p>این صفحه صرفاً معرفی اولیه خدمات است. ثبت سفارش و پرداخت در نسخه نمایشی غیرفعال‌اند.</p>
        </div>
        <div className="service-grid">
          {services.map(([icon, title, desc]) => (
            <article className="service-card" key={title}>
              <div className="service-icon">{icon}</div><h3>{title}</h3><p>{desc}</p>
              <span className="demo-label">معرفی خدمات</span>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section wrap" id="process">
        <div className="eyebrow">HOW IT WORKS</div><h2>مراحل همکاری</h2>
        <div className="process-grid">
          <article><b>01</b><h3>شرح ایده</h3><p>نیاز و نتیجه مورد انتظار مشخص می‌شود.</p></article>
          <article><b>02</b><h3>بررسی و پیشنهاد</h3><p>محدوده کار، زمان‌بندی و هزینه بررسی می‌شود.</p></article>
          <article><b>03</b><h3>اجرا و تحویل</h3><p>پس از توافق، کار انجام و نتیجه تحویل می‌شود.</p></article>
        </div>
      </section>

      <section className="about-section wrap" id="about">
        <div className="eyebrow">ABOUT DARAMADSAZHA</div>
        <h2>یک فضای مشترک برای ایده، طراحی و فناوری</h2>
        <p>دارامدسازها بستری برای معرفی خدمات دیجیتال و همکاری با متخصصان خلاق است. این نسخه برای نمایش ظاهر و ساختار اولیه آماده شده و هنوز سامانه سفارش عمومی نیست.</p>
      </section>

      <footer className="demo-footer wrap">
        <span className="brand"><span className="brand-mark">D</span><span>daramadsazha<span className="brand-dot">.</span></span></span>
        <span>نسخه نمایشی — پرداخت و ثبت سفارش غیرفعال است.</span>
      </footer>
    </main>
  );
}
