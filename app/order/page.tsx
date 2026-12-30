"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Service = { id: string; name_fa: string; name_en: string; description_fa: string | null; description_en: string | null };
type User = { id: string; email?: string };

export default function OrderPage() {
  const [services,setServices]=useState<Service[]>([]);
  const [user,setUser]=useState<User|null>(null);
  const [mode,setMode]=useState<"signin"|"signup">("signup");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [displayName,setDisplayName]=useState("");
  const [serviceId,setServiceId]=useState("");
  const [currency,setCurrency]=useState("USD");
  const [brief,setBrief]=useState("");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");

  useEffect(()=>{
    if(!supabase){setError("اتصال پایگاه داده هنوز پیکربندی نشده است.");return;}
    supabase.from("services").select("id,name_fa,name_en,description_fa,description_en").eq("is_active",true).order("name_fa")
      .then(({data,error})=>{if(error)setError(error.message);else {setServices(data||[]);if(data?.[0])setServiceId(data[0].id);}});
    supabase.auth.getSession().then(({data})=>setUser(data.session?.user?{id:data.session.user.id,email:data.session.user.email}:null));
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>setUser(session?.user?{id:session.user.id,email:session.user.email}:null));
    return ()=>subscription.unsubscribe();
  },[]);

  async function authenticate(e:FormEvent){
    e.preventDefault(); if(!supabase)return;
    setBusy(true);setError("");setMessage("");
    const result=mode==="signup"
      ? await supabase.auth.signUp({email,password,options:{data:{display_name:displayName,locale:"fa"},emailRedirectTo:window.location.origin + "/auth/callback?next=/dashboard"}})
      : await supabase.auth.signInWithPassword({email,password});
    setBusy(false);
    if(result.error){setError(result.error.message);return;}
    if(mode==="signup"&&!result.data.session){setMessage("حساب ایجاد شد. ایمیل خود را تأیید کن، سپس از بخش ورود وارد شو.");}
    else setMessage("ورود موفق بود. اکنون می‌توانی درخواست سفارش را ثبت کنی.");
  }

  async function submitOrder(e:FormEvent){
    e.preventDefault(); if(!supabase||!user||!serviceId)return;
    setBusy(true);setError("");setMessage("");
    const {data:order,error:orderError}=await supabase.from("orders").insert({
      customer_id:user.id,currency,customer_note:brief,metadata:{source:"website"}
    }).select("id").single();
    if(orderError||!order){setBusy(false);setError(orderError?.message||"ثبت سفارش انجام نشد.");return;}
    const {error:itemError}=await supabase.from("order_items").insert({
      order_id:order.id,service_id:serviceId,quantity:1,description:brief
    });
    setBusy(false);
    if(itemError){setError("سفارش ایجاد شد اما ثبت جزئیات آن کامل نشد. شناسه سفارش: "+order.id);return;}
    setMessage("درخواست با موفقیت ثبت شد. شناسه سفارش: "+order.id+" — پس از بررسی، پیش‌فاکتور برایت ارسال می‌شود.");
    setBrief("");
  }

  return <main className="site fa" dir="rtl"><div className="space-glow glow-one"/><div className="space-glow glow-two"/>
    <div className="form-page"><div className="form-shell">
      <div className="form-top"><Link className="brand" href="/"><span className="brand-mark">D</span><span>daramadsazha<span className="brand-dot">.</span></span></Link><Link className="text-link" href="/">بازگشت به فروشگاه ↗</Link></div>
      <section className="form-panel">
        <div className="eyebrow">شروع یک همکاری تازه</div><h1>ثبت درخواست سفارش</h1>
        <p>خدمت موردنظرت را انتخاب کن و توضیح بده چه خروجی‌ای می‌خواهی. مبلغ نهایی بعد از بررسی و تأیید تو مشخص می‌شود.</p>
        {!user ? <form onSubmit={authenticate}>
          <div className="form-grid">
            {mode==="signup"&&<div className="form-field full"><label>نام نمایشی</label><input required value={displayName} onChange={e=>setDisplayName(e.target.value)} placeholder="نام شما"/></div>}
            <div className="form-field full"><label>ایمیل</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com" autoComplete="email"/></div>
            <div className="form-field full"><label>رمز عبور</label><input type="password" required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} placeholder="حداقل ۸ نویسه" autoComplete={mode==="signup"?"new-password":"current-password"}/></div>
          </div>
          <button className="form-submit" disabled={busy}>{busy?"در حال انجام...":mode==="signup"?"ایجاد حساب و ادامه":"ورود و ادامه"}</button>
          <div className="form-links"><button type="button" onClick={()=>{setMode(mode==="signup"?"signin":"signup");setError("");setMessage("");}}>{mode==="signup"?"قبلاً حساب ساخته‌ام؛ ورود":"حساب ندارم؛ ثبت‌نام"}</button></div>
        </form> : <form onSubmit={submitOrder}>
          <div className="form-note">وارد شده‌ای: {user.email||user.id}</div>
          <div className="form-grid">
            <div className="form-field full"><label>خدمت موردنظر</label><select required value={serviceId} onChange={e=>setServiceId(e.target.value)}>{services.map(s=><option key={s.id} value={s.id}>{s.name_fa}</option>)}</select></div>
            <div className="form-field"><label>ارز موردنظر برای پیش‌فاکتور</label><select value={currency} onChange={e=>setCurrency(e.target.value)}><option value="USD">USD – دلار</option><option value="EUR">EUR – یورو</option><option value="IRR">IRR – ریال</option></select></div>
            <div className="form-field full"><label>توضیحات پروژه و خروجی مورد انتظار</label><textarea required minLength={10} value={brief} onChange={e=>setBrief(e.target.value)} placeholder="نیاز، امکانات، نمونه دلخواه و زمان موردنظر را شرح بده..."/></div>
          </div>
          <button className="form-submit" disabled={busy||!services.length}>{busy?"در حال ثبت...":"ثبت درخواست و دریافت پیش‌فاکتور"}</button>
          <div className="form-links"><button type="button" onClick={async()=>{await supabase?.auth.signOut();setMessage("از حساب خارج شدی.");}}>خروج از حساب</button></div>
        </form>}
        {error&&<div className="form-error">{error}</div>}
        {message&&<div className="form-note">{message}</div>}
        <p style={{fontSize:11,marginTop:22}}>پرداخت در این مرحله انجام نمی‌شود. ابتدا مبلغ و محدوده کار بررسی و برای تأیید ارسال خواهد شد.</p>
      </section>
    </div></div>
  </main>;
}
