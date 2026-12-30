import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  const { data: profile } = userId ? await supabase.from("profiles").select("display_name,role").eq("id", userId).maybeSingle() : { data: null };
  return <main className="site fa" dir="rtl"><div className="form-page"><div className="form-shell"><section className="form-panel">
    <div className="eyebrow">DARAMADSAZHA / DASHBOARD</div><h1>داشبورد حساب کاربری</h1>
    <p>خوش آمدی{profile?.display_name ? `، ${profile.display_name}` : ""}.</p>
    <div className="form-note">نقش حساب: {profile?.role || "customer"}</div>
    <div className="form-links"><Link href="/order">ثبت سفارش جدید</Link><Link href="/account">اطلاعات حساب</Link>{profile?.role === "admin" && <Link href="/admin">پنل مدیریت</Link>}</div>
    <form action="/auth/signout" method="post"><button className="form-submit" type="submit">خروج از حساب</button></form>
  </section></div></div></main>;
}