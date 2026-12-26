import Link from "next/link";
import { notFound } from "next/navigation";
import { findCategory, findSubcategory, serviceCatalog } from "@/lib/catalog";

export const dynamicParams = false;
export function generateStaticParams() {
  return serviceCatalog.flatMap((category) => category.subcategories.map((sub) => ({ slug: category.slug, subslug: sub.slug })));
}

export default async function ServiceTemplatePage({ params }: { params: Promise<{ slug: string; subslug: string }> }) {
  const { slug, subslug } = await params;
  const category = findCategory(slug);
  const service = findSubcategory(slug, subslug);
  if (!category || !service) notFound();
  return <main className="page-shell" dir="rtl">
    <header className="site-header shell"><Link className="brand" href="/"><span className="brand-symbol">D</span><span>DARAMADSAZAN<span className="brand-accent"> SPACE</span></span></Link><nav className="site-subnav"><Link href={`/services/${category.slug}`}>همه قالب‌های این شاخه</Link><Link href="/join">همکاری</Link></nav></header>
    <section className="shell page-head">
      <div className="breadcrumbs"><Link href="/">خانه</Link> / <Link href={`/services/${category.slug}`}>{category.title}</Link> / {service.title}</div>
      <div className="eyebrow">SERVICE BLUEPRINT · {category.title}</div><h1>{service.title}</h1><p>{service.summary} این صفحه طرح پایه فروش این خدمت است؛ محدوده نهایی با توجه به نیاز مشتری، فناوری و منابع در دسترس تنظیم می‌شود.</p>
      <div className="page-cta"><Link className="btn-primary" href="/join?role=client">درخواست برآورد پروژه</Link><Link className="btn-ghost" href={`/services/${category.slug}`}>مشاهده سایر قالب‌ها</Link></div>
    </section>
    <section className="shell deliverable-panel"><h2>طرح آماده تحویل</h2><div className="deliverable-list">{service.deliverables.map((item)=><span key={item}>✦ {item}</span>)}</div></section>
    <section className="shell package-panel"><h2>سطوح پیشنهادی سفارش</h2><div className="package-grid">
      <article className="package-card"><h3>اقتصادی · Starter</h3><strong>محدوده پایه</strong><p>نسخه کمینه با امکانات ضروری، طراحی استاندارد و تحویل محدود به توافق.</p></article>
      <article className="package-card"><h3>حرفه‌ای · Growth</h3><strong>امکانات توسعه‌یافته</strong><p>قابلیت‌های بیشتر، بازبینی‌های توافق‌شده و مستندات تحویل کامل‌تر.</p></article>
      <article className="package-card"><h3>اختصاصی · Custom</h3><strong>برآورد سفارشی</strong><p>معماری و امکانات ویژه، یکپارچه‌سازی و برنامه تحویل مرحله‌ای.</p></article>
    </div><div className="notice">مبلغ نهایی، ارز، مالیات احتمالی، تعداد اصلاحات، زمان تحویل و مالکیت فایل‌ها پیش از قرارداد مشخص می‌شوند. در این نسخه پرداخت آنلاین فعال نیست؛ پس از تأیید زیرساخت، مسیر پرداخت به مقصد مرکزی متصل خواهد شد.</div></section>
    <section className="shell deliverable-panel"><h2>مراحل سفارش</h2><div className="workflow"><div className="workflow-step"><b>01</b><strong>شرح نیاز</strong><small>هدف و امکانات</small></div><div className="workflow-step"><b>02</b><strong>برآورد</strong><small>قیمت و زمان</small></div><div className="workflow-step"><b>03</b><strong>قرارداد</strong><small>توافق و تأیید</small></div><div className="workflow-step"><b>04</b><strong>تحویل</strong><small>بازبینی و پذیرش</small></div></div><div className="page-cta"><Link className="btn-primary" href="/join?role=client">ثبت درخواست این خدمت</Link><Link className="btn-ghost" href="/contracts">مطالعه سازوکار قرارداد</Link></div></section>
  </main>;
}
