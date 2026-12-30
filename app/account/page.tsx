import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  const { data: profile } = userId ? await supabase.from("profiles").select("display_name,locale,role").eq("id", userId).maybeSingle() : { data: null };
  return <main className="site fa" dir="rtl"><div className="form-page"><div className="form-shell"><section className="form-panel">
    <div className="eyebrow">DARAMADSAZHA / ACCOUNT</div><h1>حساب کاربری</h1>
    <p>نام نمایشی: {profile?.display_name || "ثبت نشده"}</p><p>زبان: {profile?.locale || "fa"}</p><p>نقش: {profile?.role || "customer"}</p>
    <div className="form-links"><Link href="/dashboard">بازگشت به داشبورد</Link><Link href="/order">سفارش جدید</Link></div>
    <form action="/auth/signout" method="post"><button className="form-submit" type="submit">خروج از حساب</button></form>
  </section></div></div></main>;
}