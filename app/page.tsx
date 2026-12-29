"use client";

import { useState } from "react";

const faServices = [
  { icon: "✦", title: "طراحی و توسعه وب‌سایت", desc: "وب‌سایت شرکتی، فروشگاهی و صفحات فرود متناسب با کسب‌وکار شما.", tag: "وب و نرم‌افزار" },
  { icon: "▣", title: "طراحی اپلیکیشن", desc: "اپلیکیشن‌های موبایل و وب برای محصولات و کسب‌وکارها.", tag: "اپلیکیشن" },
  { icon: "⌘", title: "ربات و مینی‌اپ تلگرام", desc: "ساخت ربات، مینی‌اپ و اتوماسیون اختصاصی تلگرام.", tag: "تلگرام" },
  { icon: "◈", title: "طراحی و ساخت بازی", desc: "ایده‌پردازی، نمونه‌سازی و توسعه بازی‌های دیجیتال.", tag: "بازی و سرگرمی" },
  { icon: "♫", title: "تولید موسیقی و آهنگ", desc: "ساخت آهنگ سفارشی، تنظیم، میکس و مسترینگ.", tag: "صوت و موسیقی" },
  { icon: "♪", title: "ساخت موزیک‌ویدئو", desc: "تولید موزیک‌ویدئو با سناریو، اجرا و تدوین خلاقانه.", tag: "موزیک‌ویدئو" },
  { icon: "▶", title: "تولید و تدوین ویدئو", desc: "تیزر تبلیغاتی، ویدئوی معرفی محصول و محتوای تصویری.", tag: "ویدئو و محتوا" },
  { icon: "✧", title: "طراحی گرافیک و هویت بصری", desc: "طراحی لوگو، هویت برند و محتوای گرافیکی.", tag: "طراحی" },
  { icon: "◎", title: "بازاریابی و تبلیغات", desc: "طراحی کمپین، برنامه رشد و جذب مشتری.", tag: "بازاریابی" },
  { icon: "⌖", title: "مشاوره تخصصی", desc: "مشاوره فنی و کسب‌وکار و تدوین نقشه راه اجرا.", tag: "مشاوره" },
  { icon: "⇄", title: "راهکارهای پرداخت", desc: "بررسی و طراحی اتصال روش‌های پرداخت متناسب با بازار هدف.", tag: "پرداخت و یکپارچه‌سازی" },
  { icon: "◉", title: "ارزیابی دسترس‌پذیری و تجربه کاربری", desc: "بررسی محدود صفحات، فرم‌ها و مسیرهای اصلی سایت با فهرست اصلاحات اولویت‌بندی‌شده؛ بدون ادعای تأییدیه قانونی.", tag: "دسترس‌پذیری و UX" }
];

const enServices = [
  { icon: "✦", title: "Website Design & Development", desc: "Business websites, online stores and landing pages.", tag: "Web & Software" },
  { icon: "▣", title: "App Development", desc: "Mobile and web applications for products and businesses.", tag: "Applications" },
  { icon: "⌘", title: "Telegram Bots & Mini Apps", desc: "Custom Telegram bots, mini apps and automation.", tag: "Telegram" },
  { icon: "◈", title: "Game Development", desc: "Concepts, prototypes and digital game development.", tag: "Games" },
  { icon: "♫", title: "Music & Song Production", desc: "Custom songs, arrangements, mixing and mastering.", tag: "Audio & Music" },
  { icon: "♪", title: "Music Video Production", desc: "Music videos with creative concepts, performance and editing.", tag: "Music Videos" },
  { icon: "▶", title: "Video Production & Editing", desc: "Promos, product videos and creative visual content.", tag: "Video & Content" },
  { icon: "✧", title: "Graphic & Brand Design", desc: "Logos, brand identity and graphic creative.", tag: "Design" },
  { icon: "◎", title: "Marketing & Advertising", desc: "Campaign planning, growth strategy and customer acquisition.", tag: "Marketing" },
  { icon: "⌖", title: "Expert Consulting", desc: "Technical and business advice with practical roadmaps.", tag: "Consulting" },
  { icon: "⇄", title: "Payment Solutions", desc: "Assess payment methods and integration for target markets.", tag: "Payments & Integration" },
  { icon: "◉", title: "Accessibility & Usability Snapshot", desc: "A limited review of key pages, forms and journeys with prioritized fixes; not a legal compliance assessment.", tag: "Accessibility & UX" }
];

export default function Home() {
  const [lang, setLang] = useState<"fa" | "en">("fa");
  const isFa = lang === "fa";
  const services = isFa ? faServices : enServices;
  return (
    <main className={isFa ? "site fa" : "site en"} dir={isFa ? "rtl" : "ltr"}>
      <div className="space-glow glow-one" /><div className="space-glow glow-two" />
      <header className="topbar wrap">
        <a className="brand" href="#" aria-label="Daramadsazha home"><span className="brand-mark">D</span><span>daramadsazha<span className="brand-dot">.</span></span></a>
        <nav className="nav-links"><a href="#services">{isFa ? "خدمات" : "Services"}</a><a href="#process">{isFa ? "مراحل همکاری" : "How it works"}</a><a href="#about">{isFa ? "درباره ما" : "About"}</a></nav>
        <div className="top-actions"><button className="lang-switch" onClick={() => setLang(isFa ? "en" : "fa")}>{isFa ? "EN" : "فا"}</button><a className="small-cta" href="/order">{isFa ? "شروع پروژه" : "Start a project"} <span>↗</span></a></div>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> {isFa ? "استودیوی خلاقیت و فناوری" : "CREATIVE & TECHNOLOGY STUDIO"}</div>
          <h1>{isFa ? <>ایده‌ات را به<br/><span className="gradient-text">دنیای دیجیتال</span> تبدیل کن.</> : <>Turn your idea into<br/><span className="gradient-text">something digital.</span></>}</h1>
          <p className="hero-sub">{isFa ? "از اولین جرقه تا محصول نهایی؛ خدمات طراحی، توسعه، موسیقی و ویدئو را در یک مسیر حرفه‌ای سفارش بده." : "From the first spark to the final product — commission design, development, music and video in one creative space."}</p>
          <div className="hero-actions"><a className="primary-btn" href="#services">{isFa ? "کشف خدمات" : "Explore services"} <span>↗</span></a><a className="text-link" href="#process">{isFa ? "مراحل اجرا" : "How it works"} <span>⌄</span></a></div>
          <div className="trust-line"><span>✧</span>{isFa ? "خدمات متنوع، یک نقطه شروع، یک تیم خلاق" : "Many services. One starting point. One creative team."}</div>
        </div>
        <div className="hero-art" aria-label="Abstract orbital planet illustration">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
          <div className="planet"><div className="planet-shine" /><div className="planet-ring" /></div>
          <div className="float-card card-top"><span className="float-icon">✦</span><span>{isFa ? "ایده‌پردازی" : "IDEATION"}</span></div>
          <div className="float-card card-bottom"><span className="float-icon">⌘</span><span>{isFa ? "ساخت و اجرا" : "BUILD & CREATE"}</span></div>
          <div className="star star-a">✧</div><div className="star star-b">✦</div><div className="star star-c">·</div>
        </div>
      </section>

      <section className="metrics wrap"><div><strong>01</strong><span>{isFa ? "یک مسیر برای ایده‌ها" : "One home for ideas"}</span></div><div><strong>12+</strong><span>{isFa ? "دسته خدمات" : "Service categories"}</span></div><div><strong>∞</strong><span>{isFa ? "امکان توسعه و همکاری" : "Room to grow"}</span></div></section>

      <section className="services-section wrap" id="services">
        <div className="section-heading"><div><div className="eyebrow">{isFa ? "چه کاری انجام می‌دهیم؟" : "WHAT WE DO"}</div><h2>{isFa ? "خدماتی برای ساختن ایده‌های بزرگ" : "Services built around big ideas"}</h2></div><p>{isFa ? "خدمت موردنظرت را انتخاب کن؛ جزئیات و مسیر اجرا در مرحله ثبت سفارش مشخص می‌شود." : "Choose a service. We’ll shape the scope and delivery plan together."}</p></div>
        <div className="service-grid">{services.map((s, i) => <article className="service-card" key={s.title}><div className="service-top"><span className="service-icon">{s.icon}</span><span className="service-number">0{i + 1}</span></div><div className="service-tag">{s.tag}</div><h3>{s.title}</h3><p>{s.desc}</p><a href="/order" className="card-link">{isFa ? "مشاهده مراحل" : "View process"} <span>↗</span></a></article>)}</div>
      </section>

      <section className="process-section" id="process"><div className="wrap process-inner"><div><div className="eyebrow">{isFa ? "ساده، شفاف، مرحله‌به‌مرحله" : "SIMPLE. CLEAR. STEP BY STEP."}</div><h2>{isFa ? <>از ایده تا تحویل،<br/>همراهت هستیم.</> : <>From idea to delivery,<br/>we’re with you.</>}</h2><p>{isFa ? "ابتدا نیازت را می‌شنویم، سپس محدوده کار و زمان‌بندی را مشخص می‌کنیم و بعد از تأیید تو، تولید آغاز می‌شود." : "We understand your needs, define the scope and timeline, then start production after your approval."}</p></div><div className="steps"><div className="step"><b>01</b><div><strong>{isFa ? "ثبت نیاز" : "Share your brief"}</strong><span>{isFa ? "توضیح ایده و نتیجه مورد انتظار" : "Tell us what you want to achieve."}</span></div></div><div className="step"><b>02</b><div><strong>{isFa ? "برآورد و توافق" : "Scope & estimate"}</strong><span>{isFa ? "تعیین هزینه، زمان و جزئیات" : "Agree on scope, cost and timing."}</span></div></div><div className="step"><b>03</b><div><strong>{isFa ? "تولید و تحویل" : "Create & deliver"}</strong><span>{isFa ? "اجرا، بازبینی و تحویل خروجی" : "Production, review and delivery."}</span></div></div></div></div></section>

      <section className="about-section wrap" id="about"><div className="about-orb">✧</div><div><div className="eyebrow">{isFa ? "درباره DARAMADSAZHA" : "ABOUT DARAMADSAZHA"}</div><h2>{isFa ? "یک خانه برای خدمات دیجیتال." : "One home for digital services."}</h2><p>{isFa ? "Daramadsazha بستری برای ارتباط ایده‌ها با متخصصان خلاق و فنی است؛ با تمرکز بر کیفیت، شفافیت و همکاری بلندمدت." : "Daramadsazha connects ideas with creative and technical talent, with a focus on quality, clarity and long-term collaboration."}</p></div></section>

      <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#"><span className="brand-mark">D</span><span>daramadsazha<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} Daramadsazha</span><span>{isFa ? "نسخه اولیه فروشگاه — در حال توسعه" : "Storefront preview — under development"}</span><a href="/admin" style={{color:"inherit",textDecoration:"none"}}>{isFa ? "ورود مدیر" : "Admin"}</a></div></footer>
    </main>
  );
}
