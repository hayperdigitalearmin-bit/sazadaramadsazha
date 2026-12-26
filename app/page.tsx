import Link from "next/link";
import { serviceCatalog } from "@/lib/catalog";

const highlights = [
  { icon:"◇", title:"سفارش شفاف", desc:"محدوده، زمان، تحویل و مبلغ پیش از شروع مشخص می‌شود." },
  { icon:"⌘", title:"شبکه متخصصان", desc:"طراح، توسعه‌دهنده و بازاریاب در یک فرایند همکاری." },
  { icon:"◉", title:"پیگیری مرحله‌ای", desc:"وضعیت درخواست، بازبینی و تحویل قابل پیگیری است." }
];

export default function Home() {
  return (
    <main className="space-site" dir="rtl">
      <div className="ambient ambient-violet" /><div className="ambient ambient-cyan" />
      <header className="site-header shell">
        <Link className="brand" href="/"><span className="brand-symbol">D</span><span>DARAMADSAZAN<span className="brand-accent"> SPACE</span></span></Link>
        <nav className="main-nav"><a href="#services">خدمات</a><a href="#how">مراحل سفارش</a><Link href="/join">همکاری با ما</Link><Link href="/contracts">قراردادها</Link></nav>
        <div className="header-actions"><a className="header-link" href="#services">شروع سفارش <span>↗</span></a><Link className="header-admin" href="/admin">مدیریت</Link></div>
      </header>

      <section className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> بازار خدمات دیجیتال و خلاقیت</div>
          <h1>ایده‌ات را به<br/><span className="gradient-word">یک محصول واقعی</span><br/>تبدیل کن.</h1>
          <p className="hero-lead">از طراحی وب‌سایت و اپلیکیشن تا ربات، بازی، موسیقی و ویدیو؛ خدمتت را انتخاب کن، محدوده را مشخص کن و با متخصص مناسب وارد همکاری شو.</p>
          <div className="hero-buttons"><a className="btn-primary" href="#services">کشف خدمات <span>↗</span></a><Link className="btn-ghost" href="/join">به شبکه متخصصان بپیوند</Link></div>
          <div className="hero-proof"><span>✦</span> سفارش شفاف · همکاری مرحله‌ای · مسیر رشد مشترک</div>
        </div>
        <div className="hero-visual" aria-label="نمایش گرافیکی بازار خدمات دیجیتال">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="planet-core"><span>D</span><i /></div>
          <div className="float-panel panel-web"><b>✦</b><span>WEB & APP</span><small>طراحی و توسعه</small></div>
          <div className="float-panel panel-creative"><b>♫</b><span>CREATIVE</span><small>موسیقی و ویدیو</small></div>
          <div className="float-panel panel-growth"><b>↗</b><span>GROWTH</span><small>بازاریابی و رشد</small></div>
          <span className="spark spark-a">✧</span><span className="spark spark-b">✦</span><span className="spark spark-c">·</span>
        </div>
      </section>

      <section className="trust-strip shell">
        <div><strong>۱۲</strong><span>شاخه اصلی خدمات</span></div><div><strong>۵۰+</strong><span>قالب و زیرشاخه قابل سفارش</span></div><div><strong>۳</strong><span>مسیر همکاری: مشتری، طراح، بازاریاب</span></div><div><strong>۰</strong><span>هزینه اجباری برای ثبت درخواست اولیه</span></div>
      </section>

      <section className="section shell" id="services">
        <div className="section-intro"><div><div className="eyebrow">EXPLORE THE UNIVERSE</div><h2>خدمات را انتخاب کن؛<br/><span className="gradient-word">قالب مناسبش آماده است.</span></h2></div><p>هر دسته صفحه اختصاصی، زیرشاخه‌های مستقل، نمونه ساختار تحویل و مسیر ثبت درخواست دارد. برای هر سفارش، قیمت و محدوده پس از بررسی نیاز تعیین می‌شود.</p></div>
        <div className="category-grid">{serviceCatalog.map((category, index) => (
          <Link className={`category-card accent-${category.accent}`} href={`/services/${category.slug}`} key={category.slug}>
            <div className="category-top"><span className="category-icon">{category.icon}</span><span className="category-index">{String(index+1).padStart(2,"0")}</span></div>
            <h3>{category.title}</h3><p>{category.summary}</p>
            <div className="category-bottom"><span>{category.subcategories.length} قالب آماده</span><span className="arrow-circle">↗</span></div>
          </Link>
        ))}</div>
      </section>

      <section className="why-section" id="how"><div className="shell">
        <div className="section-intro"><div><div className="eyebrow">BUILT FOR COLLABORATION</div><h2>یک مسیر روشن،<br/><span className="gradient-word">از درخواست تا تحویل.</span></h2></div><p>فرایند طوری طراحی می‌شود که مشتری، متخصص و مدیر پروژه در هر مرحله بدانند چه چیزی توافق شده و قدم بعدی چیست.</p></div>
        <div className="feature-grid">{highlights.map((item) => <article className="feature-card" key={item.title}><span>{item.icon}</span><h3>{item.title}</h3><p>{item.desc}</p></article>)}</div>
        <div className="workflow"><div className="workflow-step"><b>01</b><strong>انتخاب خدمت</strong><small>دسته و قالب موردنیاز</small></div><span className="workflow-arrow">←</span><div className="workflow-step"><b>02</b><strong>شرح نیاز</strong><small>جزئیات و فایل‌های لازم</small></div><span className="workflow-arrow">←</span><div className="workflow-step"><b>03</b><strong>برآورد و توافق</strong><small>قیمت، زمان و قرارداد</small></div><span className="workflow-arrow">←</span><div className="workflow-step"><b>04</b><strong>اجرا و تحویل</strong><small>بازبینی و تأیید نهایی</small></div></div>
      </div></section>

      <section className="join-banner shell"><div><div className="eyebrow">GROW WITH US</div><h2>متخصصی یا بازاریاب؟<br/><span className="gradient-word">جای تو در این شبکه خالی است.</span></h2><p>پروفایل حرفه‌ای بساز، تخصص و نمونه‌کارت را معرفی کن و برای همکاری پروژه‌ای یا معرفی مشتری درخواست بده.</p></div><div className="join-actions"><Link className="btn-primary" href="/join?role=designer">ثبت‌نام طراحان</Link><Link className="btn-outline" href="/join?role=marketer">ثبت‌نام بازاریابان</Link><Link className="contract-link" href="/contracts">مشاهده سازوکار قراردادها ↗</Link></div></section>

      <footer className="site-footer"><div className="shell footer-row"><Link className="brand" href="/"><span className="brand-symbol">D</span><span>DARAMADSAZAN<span className="brand-accent"> SPACE</span></span></Link><span>بازار خدمات دیجیتال و همکاری خلاق</span><span>© {new Date().getFullYear()} Daramadsazan Space</span></div><div className="shell footer-note">نسخه توسعه‌ای: درخواست‌ها و فرم‌های همکاری تا زمان اتصال Backend در مرورگر ثبت نهایی نمی‌شوند. پرداخت زنده نیز تا تأیید فنی مقصد و سفارش فعال نیست.</div></footer>
    </main>
  );
}
