"use client";
import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";

export default function JoinPage() {
  const [role,setRole] = useState("designer");
  const [message,setMessage] = useState("");
  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("پیش‌نویس درخواست در همین صفحه آماده شد؛ هنوز به سرور ارسال یا ذخیره نشده است. برای دریافت درخواست واقعی، اتصال Backend و پنل بررسی مدیر باید تکمیل شود.");
  }
  return <main className="page-shell" dir="rtl">
    <header className="site-header shell"><Link className="brand" href="/"><span className="brand-symbol">D</span><span>DARAMADSAZAN<span className="brand-accent"> SPACE</span></span></Link><nav className="site-subnav"><Link href="/">خانه</Link><Link href="/contracts">قراردادها</Link></nav></header>
    <section className="shell page-head"><div className="breadcrumbs"><Link href="/">خانه</Link> / همکاری با ما</div><div className="eyebrow">CREATOR & GROWTH NETWORK</div><h1>به شبکه همکاری بپیوند.</h1><p>برای همکاری به‌عنوان طراح، توسعه‌دهنده، تولیدکننده محتوا، بازاریاب یا شریک تجاری، پروفایل اولیه خود را آماده کنید.</p><div className="notice">این فرم در نسخه فعلی صرفاً نمونه رابط کاربری است. اطلاعات واردشده به هیچ سروری ارسال نمی‌شود و قرارداد یا تعهدی ایجاد نمی‌کند.</div></section>
    <section className="shell">
      <form className="join-form" onSubmit={prepareRequest}>
        <div className="form-grid">
          <label>نوع همکاری<select value={role} onChange={(e)=>setRole(e.target.value)}><option value="designer">طراح / توسعه‌دهنده</option><option value="marketer">بازاریاب / همکار فروش</option><option value="producer">تولیدکننده موسیقی و ویدیو</option><option value="partner">شریک تجاری / شرکت</option><option value="client">مشتری / سفارش‌دهنده</option></select></label>
          <label>نام و نام حرفه‌ای<input required name="displayName" placeholder="نام قابل نمایش"/></label>
          <label>ایمیل کاری<input required type="email" name="email" placeholder="name@example.com"/></label>
          <label>حوزه تخصص یا خدمت<input required name="specialty" placeholder="مثلاً طراحی UI/UX، تدوین، سئو"/></label>
          <label>منطقه و کشور فعالیت<input name="region" placeholder="کشور / منطقه زمانی"/></label>
          <label>لینک نمونه‌کار یا وب‌سایت<input type="url" name="portfolio" placeholder="https://..."/></label>
        </div>
        <label>توضیحات و مدل همکاری موردنظر<textarea name="details" placeholder="تجربه، ظرفیت زمانی، خدمات و مدل همکاری پیشنهادی را بنویسید."/></label>
        <label style={{display:"flex",gridTemplateColumns:"20px 1fr",alignItems:"center",gap:10}}><input required type="checkbox" name="consent" style={{width:16}}/> تأیید می‌کنم اطلاعات واردشده را برای آماده‌سازی درخواست همکاری ارائه کرده‌ام.</label>
        <button type="submit">آماده‌سازی درخواست همکاری</button>
        {message && <p className="form-result" role="status">{message}</p>}
      </form>
    </section>
  </main>;
}
