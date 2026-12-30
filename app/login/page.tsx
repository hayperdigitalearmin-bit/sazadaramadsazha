"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const requested = params.get("next") || "/dashboard";
  const next = requested.startsWith("/") && !requested.startsWith("//") ? requested : "/dashboard";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) { setError("اتصال Supabase پیکربندی نشده است."); return; }
    setBusy(true); setError("");
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (authError) { setError(authError.message); return; }
    router.replace(next);
    router.refresh();
  }

  return <main className="site fa" dir="rtl"><div className="form-page"><div className="form-shell">
    <div className="form-top"><Link className="brand" href="/"><span className="brand-mark">D</span><span>daramadsazha<span className="brand-dot">.</span></span></Link><Link className="text-link" href="/">بازگشت به فروشگاه ↗</Link></div>
    <section className="form-panel"><div className="eyebrow">DARAMADSAZHA / ACCOUNT</div><h1>ورود به حساب</h1>
      <p>برای ادامه، با ایمیل و رمز عبور وارد شو.</p>
      <form onSubmit={submit}><div className="form-grid">
        <div className="form-field full"><label>ایمیل</label><input type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/></div>
        <div className="form-field full"><label>رمز عبور</label><input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></div>
      </div><button className="form-submit" disabled={busy}>{busy?"در حال ورود...":"ورود امن"}</button></form>
      {error&&<div className="form-error">{error}</div>}
      <div className="form-links"><Link href="/order">ثبت‌نام / شروع سفارش</Link></div>
    </section>
  </div></div></main>;
}
