import Link from "next/link";

export default function ForbiddenPage() {
  return <main className="site fa" dir="rtl"><div className="form-page"><div className="form-shell"><section className="form-panel">
    <div className="eyebrow">DARAMADSAZHA / ACCESS CONTROL</div><h1>دسترسی مجاز نیست</h1>
    <p>حساب شما برای مشاهده این بخش مجوز لازم را ندارد. اگر فکر می‌کنی این اشتباه است، با مدیر سامانه تماس بگیر.</p>
    <Link className="form-submit" href="/">بازگشت به فروشگاه</Link>
  </section></div></div></main>;
}
