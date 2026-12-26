"use client";

import { FormEvent,useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Order={id:string;status:string;currency:string;total:number|null;customer_id:string;created_at:string};
export default function AdminPage(){
 const [email,setEmail]=useState(""),[password,setPassword]=useState("");
 const [orders,setOrders]=useState<Order[]>([]),[busy,setBusy]=useState(false),[allowed,setAllowed]=useState(false),[error,setError]=useState("");
 async function signIn(e:FormEvent){
  e.preventDefault();if(!supabase)return;setBusy(true);setError("");
  const {data,error:authError}=await supabase.auth.signInWithPassword({email,password});
  if(authError||!data.user){setBusy(false);setError(authError?.message||"ورود انجام نشد.");return;}
  const {data:profile,error:profileError}=await supabase.from("profiles").select("role").eq("id",data.user.id).single();
  if(profileError||profile?.role!=="admin"){await supabase.auth.signOut();setBusy(false);setError("این حساب هنوز نقش مدیر ندارد. پس از ثبت‌نام مالک، نقش مدیر باید از مسیر امن پایگاه داده اختصاص داده شود.");return;}
  const {data:rows,error:ordersError}=await supabase.from("orders").select("id,status,currency,total,customer_id,created_at").order("created_at",{ascending:false}).limit(100);
  setBusy(false);if(ordersError){setError(ordersError.message);return;}setOrders(rows||[]);setAllowed(true);
 }
 return <main className="site fa" dir="rtl"><div className="space-glow glow-one"/><div className="form-page"><div className="form-shell">
  <div className="form-top"><Link className="brand" href="/"><span className="brand-mark">D</span><span>daramadsazha<span className="brand-dot">.</span></span></Link><Link className="text-link" href="/">بازگشت به فروشگاه ↗</Link></div>
  <section className="form-panel"><div className="eyebrow">DARAMADSAZHA / CONTROL CENTER</div><h1>پنل مدیریت پروژه</h1>
   {!allowed?<><p>برای مشاهده سفارش‌ها با حساب مدیر وارد شو.</p><form onSubmit={signIn}><div className="form-grid">
    <div className="form-field full"><label>ایمیل مدیر</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="username"/></div>
    <div className="form-field full"><label>رمز عبور</label><input type="password" required value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/></div>
   </div><button className="form-submit" disabled={busy}>{busy?"در حال ورود...":"ورود امن مدیر"}</button></form></>:<>
    <p>آخرین ۱۰۰ سفارش ثبت‌شده</p><div className="order-list">{orders.map(o=><div className="order-row" key={o.id}><div><strong>{o.id.slice(0,8)}…</strong><br/><span>{new Date(o.created_at).toLocaleString("fa-IR")}</span></div><div><strong>{o.status}</strong><br/><span>{o.total??"در انتظار قیمت"} {o.currency}</span></div></div>)}</div>
   </>}
   {error&&<div className="form-error">{error}</div>}
   <p style={{fontSize:11,marginTop:22}}>نقش مدیر از اطلاعات قابل ویرایش کاربر دریافت نمی‌شود و فقط از مسیر امن مدیریتی پایگاه داده تعیین می‌شود.</p>
  </section>
 </div></div></main>;
}
