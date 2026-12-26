import Link from "next/link";
import { notFound } from "next/navigation";
import { findCategory, serviceCatalog } from "@/lib/catalog";

export const dynamicParams = false;
export function generateStaticParams() { return serviceCatalog.map((item) => ({ slug: item.slug })); }

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = findCategory(slug);
  if (!category) notFound();
  return <main className="page-shell" dir="rtl">
    <header className="site-header shell"><Link className="brand" href="/"><span className="brand-symbol">D</span><span>DARAMADSAZAN<span className="brand-accent"> SPACE</span></span></Link><nav className="site-subnav"><Link href="/#services">همه خدمات</Link><Link href="/join">همکاری</Link><Link href="/contracts">قراردادها</Link></nav></header>
    <section className="shell page-head">
      <div className="breadcrumbs"><Link href="/">خانه</Link> / <Link href="/#services">خدمات</Link> / {category.title}</div>
      <div className={`category-icon accent-${category.accent}`}>{category.icon}</div>
      <div className="eyebrow">SERVICE COLLECTION · {category.subcategories.length} TEMPLATES</div>
      <h1>{category.title}</h1><p>{category.summary} این صفحه مجموعه قالب‌های آماده این شاخه را نمایش می‌دهد. هر قالب را انتخاب کنید تا محدوده پیشنهادی، تحویل‌دادنی‌ها و مسیر برآورد سفارش را ببینید.</p>
      <div className="notice">قیمت نهایی پس از دریافت نیازمندی‌ها و توافق بر محدوده، زمان و شرایط تحویل اعلام می‌شود. هیچ قیمت یا زمان تحویلی بدون بررسی، قطعی نیست.</div>
    </section>
    <section className="shell template-grid">{category.subcategories.map((item,index)=><article className="template-card" key={item.slug}>
      <div className="eyebrow">TEMPLATE {String(index+1).padStart(2,"0")}</div><h2>{item.title}</h2><p>{item.summary}</p><ul>{item.deliverables.slice(0,3).map((d)=><li key={d}>{d}</li>)}</ul><Link href={`/services/${category.slug}/${item.slug}`}>مشاهده طرح اختصاصی و ثبت درخواست ↗</Link>
    </article>)}</section>
    <section className="shell deliverable-panel"><h2>مخاطب این شاخه</h2><p style={{color:"#aab3cb",fontSize:11,lineHeight:2}}>{category.audience}</p><div className="page-cta"><Link className="btn-primary" href="/join?role=designer">پیشنهاد همکاری تخصصی</Link><Link className="btn-ghost" href="/#services">بازگشت به همه خدمات</Link></div></section>
  </main>;
}
