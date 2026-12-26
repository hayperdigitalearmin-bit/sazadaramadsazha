import Link from "next/link";

const items = [
  {title:"قرارداد طراحی و توسعه",desc:"برای پروژه‌های وب‌سایت، اپلیکیشن، ربات و نرم‌افزار.",points:["شرح محدوده و خارج از محدوده","تحویل‌دادنی‌ها و معیار پذیرش","مراحل، زمان و اصلاحات","مالکیت کد و دارایی‌ها"]},
  {title:"قرارداد تولید محتوا و رسانه",desc:"برای آهنگ، موزیک‌ویدیو، ویدیو و محتوای تبلیغاتی.",points:["مجوز موسیقی و دارایی‌ها","فرمت و نسخه‌های تحویل","حقوق انتشار و قلمرو استفاده","تأیید نمونه و اصلاحات"]},
  {title:"قرارداد همکاری طراح",desc:"برای متخصصانی که پروژه را به‌صورت ثابت، مرحله‌ای یا ساعتی اجرا می‌کنند.",points:["نقش و مسئولیت","مبلغ یا روش محاسبه دستمزد","تحویل و تأیید مرحله‌ای","محرمانگی و مالکیت فکری"]},
  {title:"قرارداد بازاریابی و معرفی مشتری",desc:"برای بازاریاب و همکار فروش با کمیسیون قابل ردیابی.",points:["تعریف سرنخ و انتساب فروش","کمیسیون فقط از درآمد وصول‌شده","دوره محاسبه و تسویه","ممنوعیت ادعای گمراه‌کننده"]},
  {title:"توافق‌نامه مشارکت تجاری",desc:"برای شرکت‌ها و شرکای راهبردی با محدوده همکاری مشخص.",points:["آورده و مسئولیت هر طرف","مدل درآمد و هزینه","مدت، خروج و حل اختلاف","عدم ایجاد نمایندگی بدون مجوز"]},
  {title:"پیوست محرمانگی و داده",desc:"برای دسترسی به اطلاعات مشتری، مخزن، اسناد و سیستم‌ها.",points:["حداقل دسترسی لازم","محدودیت استفاده و افشا","حفاظت و حذف داده","گزارش رخداد امنیتی"]}
];
export default function ContractsPage() {
  return <main className="page-shell" dir="rtl">
    <header className="site-header shell"><Link className="brand" href="/"><span className="brand-symbol">D</span><span>DARAMADSAZAN<span className="brand-accent"> SPACE</span></span></Link><nav className="site-subnav"><Link href="/">خانه</Link><Link href="/join">ثبت‌نام همکاری</Link></nav></header>
    <section className="shell page-head"><div className="breadcrumbs"><Link href="/">خانه</Link> / قراردادها</div><div className="eyebrow">CLEAR TERMS · FAIR COLLABORATION</div><h1>قرارداد روشن، همکاری مطمئن.</h1><p>برای هر نوع همکاری، قالب قراردادی مستقل در نظر گرفته می‌شود. ابتدا پیش‌نویس تهیه می‌شود؛ طرفین جزئیات را بررسی می‌کنند و فقط پس از توافق و امضای معتبر، تعهد ایجاد می‌شود.</p><div className="notice">این صفحات چارچوب عملیاتی و نمونه بندها هستند، نه مشاوره حقوقی یا قرارداد امضاشده. کشور حاکم، مالیات، صلاحیت طرفین و قوانین مربوط باید پیش از امضا بررسی شوند.</div></section>
    <section className="shell contract-list">{items.map((item)=><article className="contract-card" key={item.title}><div className="eyebrow">AGREEMENT TEMPLATE</div><h3>{item.title}</h3><p>{item.desc}</p><ul>{item.points.map((point)=><li key={point}>{point}</li>)}</ul></article>)}</section>
    <section className="shell deliverable-panel"><h2>گردش‌کار استاندارد قرارداد</h2><div className="workflow"><div className="workflow-step"><b>01</b><strong>ثبت نیاز</strong><small>مشخصات طرفین</small></div><div className="workflow-step"><b>02</b><strong>پیش‌نویس</strong><small>محدوده و KPI</small></div><div className="workflow-step"><b>03</b><strong>بازبینی طرفین</strong><small>اصلاح و توافق</small></div><div className="workflow-step"><b>04</b><strong>امضای معتبر</strong><small>پس از تأیید نهایی</small></div><div className="workflow-step"><b>05</b><strong>اجرا و تسویه</strong><small>طبق milestone</small></div></div><div className="page-cta"><Link className="btn-primary" href="/join">ثبت درخواست همکاری</Link><Link className="btn-ghost" href="/">بازگشت به فروشگاه</Link></div></section>
  </main>;
}
