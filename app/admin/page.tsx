"use client";

import { FormEvent,useEffect,useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Order={id:string;status:string;currency:string;total:number|null;customer_id:string;created_at:string};
type Invoice={id:string;invoice_number:string;order_id:string;amount_minor:number;currency:string;status:string;expires_at:string;attempt_id?:string};

export default function AdminPage(){
 const [email,setEmail]=useState(""),[password,setPassword]=useState("");
 const [orders,setOrders]=useState<Order[]>([]),[invoices,setInvoices]=useState<Invoice[]>([]);
 const [busy,setBusy]=useState(false),[allowed,setAllowed]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState("");
 const [amounts,setAmounts]=useState<Record<string,string>>({}),[currencies,setCurrencies]=useState<Record<string,string>>({}),[scopes,setScopes]=useState<Record<string,string>>({}),[delivery,setDelivery]=useState<Record<string,string>>({});
 const [references,setReferences]=useState<Record<string,string>>({}),[evidence,setEvidence]=useState<Record<string,string>>({}),[actionBusy,setActionBusy]=useState("");
 useEffect(()=>{
  let active=true;
  async function restoreAdminSession(){
   if(!supabase)return;
   const {data:{session}}=await supabase.auth.getSession();
   if(!active||!session?.user)return;
   setBusy(true);
   const {data:profile,error:profileError}=await supabase.from("profiles").select("role").eq("id",session.user.id).single();
   if(!active)return;
   if(profileError||profile?.role!=="admin"){
    await supabase.auth.signOut();
    if(active){setBusy(false);setError("این حساب هنوز دسترسی مدیر ندارد. پس از ورود، نقش مدیر باید از مسیر امن پایگاه داده تأیید شود.");}
    return;
   }
   await refresh();
   if(active){setAllowed(true);setBusy(false);}
  }
  void restoreAdminSession();
  return ()=>{active=false;};
 },[]);
 async function refresh(){
  if(!supabase)return;
  const {data:rows,error:ordersError}=await supabase.from("orders").select("id,status,currency,total,customer_id,created_at").order("created_at",{ascending:false}).limit(100);
  if(ordersError){setError(ordersError.message);return;}
  setOrders(rows||[]);
  const {data:invoiceRows,error:invoiceError}=await supabase.from("payment_invoices").select("id,invoice_number,order_id,amount_minor,currency,status,expires_at").order("created_at",{ascending:false}).limit(100);
  if(invoiceError){setError(invoiceError.message);return;}
  const ids=(invoiceRows||[]).map((i:any)=>i.id);
  let attempts:any[]=[];
  if(ids.length){
   const {data}=await supabase.from("payment_attempts").select("id,invoice_id,status").in("invoice_id",ids).order("created_at",{ascending:false});
   attempts=data||[];
  }
  setInvoices((invoiceRows||[]).map((i:any)=>({...i,attempt_id:attempts.find(a=>a.invoice_id===i.id)?.id})));
 }
 async function signInWithGoogle(){
  if(!supabase)return;
  setBusy(true);setError("");setNotice("");
  const {error:authError}=await supabase.auth.signInWithOAuth({
   provider:"google",
   options:{redirectTo:window.location.origin+"/admin"}
  });
  if(authError){setBusy(false);setError(authError.message);}
 }
 async function signIn(e:FormEvent){
  e.preventDefault();if(!supabase)return;setBusy(true);setError("");setNotice("");
  const {data,error:authError}=await supabase.auth.signInWithPassword({email,password});
  if(authError||!data.user){setBusy(false);setError(authError?.message||"ورود انجام نشد.");return;}
  const {data:profile,error:profileError}=await supabase.from("profiles").select("role").eq("id",data.user.id).single();
  if(profileError||profile?.role!=="admin"){await supabase.auth.signOut();setBusy(false);setError("این حساب هنوز نقش مدیر ندارد. نقش مدیر باید از مسیر امن پایگاه داده اختصاص داده شود.");return;}
  await refresh();setBusy(false);setAllowed(true);
 }
 async function issueInvoice(e:FormEvent,orderId:string){
  e.preventDefault();if(!supabase)return;setActionBusy(orderId);setError("");setNotice("");
  const {data,error:invokeError}=await supabase.functions.invoke("admin-issue-invoice",{body:{
   order_id:orderId,amount:amounts[orderId],currency:currencies[orderId]||"USD",scope:scopes[orderId]||"",delivery_days:delivery[orderId]?Number(delivery[orderId]):null
  }});
  setActionBusy("");
  if(invokeError||data?.error){setError(data?.error||invokeError?.message||"صدور فاکتور انجام نشد.");return;}
  setNotice("فاکتور "+data.invoice.invoice_number+" صادر شد. لینک عمومی مشتری پس از تأیید دامنه و انتشار نسخه عمومی فعال خواهد شد؛ فعلاً این فاکتور را برای پرداخت ارسال نکن.");
  await refresh();
 }
 async function verifyPayment(e:FormEvent,invoice:Invoice){
  e.preventDefault();if(!supabase||!invoice.attempt_id)return;setActionBusy(invoice.id);setError("");setNotice("");
  const {data,error:invokeError}=await supabase.functions.invoke("admin-verify-payment",{body:{
   invoice_id:invoice.id,payment_attempt_id:invoice.attempt_id,provider_reference:references[invoice.id],evidence_url:evidence[invoice.id]
  }});
  setActionBusy("");
  if(invokeError||data?.error){setError(data?.error||invokeError?.message||"تأیید پرداخت انجام نشد.");return;}
  setNotice("پرداخت فاکتور "+invoice.invoice_number+" با ثبت مدرک بررسی و تأیید شد.");
  await refresh();
 }
 return <main className="site fa" dir="rtl"><div className="space-glow glow-one"/><div className="form-page"><div className="form-shell">
  <div className="form-top"><Link className="brand" href="/"><span className="brand-mark">D</span><span>daramadsazha<span className="brand-dot">.</span></span></Link><Link className="text-link" href="/">بازگشت به فروشگاه ↗</Link></div>
  <section className="form-panel"><div className="eyebrow">DARAMADSAZHA / CONTROL CENTER</div><h1>پنل مدیریت پروژه</h1>
   {!allowed?<><p>برای مشاهده سفارش‌ها با حساب مدیر وارد شو.</p><form onSubmit={signIn}><div className="form-grid">
    <div className="form-field full"><label>ایمیل مدیر</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="username"/></div>
    <div className="form-field full"><label>رمز عبور</label><input type="password" required value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/></div>
   </div><button className="form-submit" disabled={busy}>{busy?"در حال ورود...":"ورود امن مدیر"}</button></form><button type="button" className="form-submit" disabled={busy} onClick={()=>void signInWithGoogle()}>ورود با حساب Google</button><p style={{fontSize:11}}>ورود Google پس از فعال‌سازی Google Provider در Supabase و ثبت نشانی بازگشت مجاز کار می‌کند.</p></>:<>
    <div className="row" style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><p>آخرین ۱۰۰ سفارش و فاکتور</p><button type="button" onClick={()=>void refresh()}>به‌روزرسانی</button></div>
    <div className="order-list">{orders.map(o=><div className="order-row" key={o.id} style={{display:"block",padding:16}}>
      <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}><div><strong>{o.id}</strong><br/><span>{new Date(o.created_at).toLocaleString("fa-IR")}</span></div><div><strong>{o.status}</strong><br/><span>{o.total??"در انتظار قیمت"} {o.currency}</span></div></div>
      {["draft","quote_pending","awaiting_customer_approval"].includes(o.status)&&<form onSubmit={e=>issueInvoice(e,o.id)} style={{marginTop:14,display:"grid",gap:8}}>
       <strong>صدور پیش‌فاکتور نهایی</strong>
       <div className="form-grid">
        <div className="form-field"><label>مبلغ نهایی</label><input required inputMode="decimal" placeholder="مثلاً 120.00" value={amounts[o.id]||""} onChange={e=>setAmounts(v=>({...v,[o.id]:e.target.value}))}/></div>
        <div className="form-field"><label>ارز</label><select value={currencies[o.id]||"USD"} onChange={e=>setCurrencies(v=>({...v,[o.id]:e.target.value}))}><option value="USD">USD</option><option value="EUR">EUR</option><option value="IRR">IRR</option></select></div>
        <div className="form-field"><label>زمان تحویل (روز)</label><input type="number" min="1" max="365" value={delivery[o.id]||""} onChange={e=>setDelivery(v=>({...v,[o.id]:e.target.value}))}/></div>
        <div className="form-field full"><label>شرح محدوده و توافق</label><textarea value={scopes[o.id]||""} onChange={e=>setScopes(v=>({...v,[o.id]:e.target.value}))} placeholder="خروجی‌ها، تعداد بازبینی و موارد توافق‌شده"/></div>
       </div>
       <button className="form-submit" disabled={actionBusy===o.id}>{actionBusy===o.id?"در حال صدور...":"صدور فاکتور نهایی"}</button>
      </form>}
    </div>)}</div>
    <h2 style={{marginTop:28}}>فاکتورها و بررسی پرداخت</h2>
    <div className="order-list">{invoices.map(i=><div className="order-row" key={i.id} style={{display:"block",padding:14}}>
      <strong>{i.invoice_number}</strong><div>{(i.amount_minor/(i.currency==="IRR"?1:100)).toLocaleString("en-US")} {i.currency} · {i.status}</div>
      {["confirmed","pending_payment","manual_review"].includes(i.status)&&i.attempt_id&&<form onSubmit={e=>verifyPayment(e,i)} style={{display:"grid",gap:8,marginTop:10}}>
       <div className="form-field"><label>شناسه تراکنش در بانک/کیف پول/درگاه</label><input required value={references[i.id]||""} onChange={e=>setReferences(v=>({...v,[i.id]:e.target.value}))}/></div>
       <div className="form-field"><label>پیوند مدرک قابل بررسی (HTTPS)</label><input type="url" required placeholder="https://..." value={evidence[i.id]||""} onChange={e=>setEvidence(v=>({...v,[i.id]:e.target.value}))}/></div>
       <button className="form-submit" disabled={actionBusy===i.id}>{actionBusy===i.id?"در حال ثبت...":"ثبت تأیید پس از بررسی مستقل"}</button>
      </form>}
    </div>)}</div>
   </>}
   {error&&<div className="form-error">{error}</div>}{notice&&<div className="form-note">{notice}</div>}
   <p style={{fontSize:11,marginTop:22}}>تأیید پرداخت فقط پس از تطبیق مستقل مبلغ، ارز، شناسه تراکنش و مدرک در حساب دریافت‌کننده مجاز است. انتقال به صفحه یا تصویر رسید کافی نیست.</p>
  </section>
 </div></div></main>;
}
