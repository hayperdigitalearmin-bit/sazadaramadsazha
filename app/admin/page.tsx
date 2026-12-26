export default function AdminLoginPage() {
  return (
    <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:"32px 20px",background:"radial-gradient(circle at 50% 10%, #27356d 0, #10152d 42%, #080b18 100%)",color:"#f7f8ff",fontFamily:"Arial, sans-serif"}}>
      <section style={{width:"100%",maxWidth:480,border:"1px solid rgba(255,255,255,.14)",borderRadius:24,padding:32,background:"rgba(14,19,43,.86)",boxShadow:"0 24px 80px rgba(0,0,0,.35)"}}>
        <a href="/" style={{color:"#aebcff",textDecoration:"none",fontSize:13}}>← بازگشت به Daramadsazha</a>
        <div style={{fontSize:12,letterSpacing:3,color:"#aebcff",marginTop:36}}>DARAMADSAZHA / CONTROL CENTER</div>
        <h1 style={{fontSize:30,margin:"12px 0"}}>ورود مدیر پروژه</h1>
        <p style={{color:"#c4cbe0",lineHeight:1.9}}>این مسیر برای ورود امن مدیر و مدیریت سفارش‌ها، تبلیغات، همکاران و پرداخت‌ها در نظر گرفته شده است.</p>
        <div style={{marginTop:24,padding:18,borderRadius:16,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.1)"}}>
          <strong>ورود با حساب Google</strong>
          <p style={{fontSize:13,color:"#c4cbe0",lineHeight:1.8}}>صفحه ورود آماده شده، اما ورود واقعی هنوز فعال نیست؛ ابتدا باید پروژه احراز هویت Supabase و تنظیمات OAuth گوگل به این وب‌سایت متصل شوند.</p>
          <button disabled style={{width:"100%",padding:14,border:0,borderRadius:12,background:"#59617c",color:"#dce1f3",fontWeight:700,cursor:"not-allowed"}}>ورود با Google — در انتظار پیکربندی</button>
        </div>
        <div style={{marginTop:18,fontSize:12,color:"#aeb6ce",lineHeight:1.9}}>
          برای امنیت حساب مدیر، تا زمان تکمیل OAuth هیچ ورود آزمایشی یا دکمه نمایشی به‌عنوان ورود واقعی پذیرفته نمی‌شود. ورود مستقیم با حساب ChatGPT نیز در حال حاضر یک روش عمومی OAuth برای وب‌سایت‌ها نیست.
        </div>
        <div style={{marginTop:28,paddingTop:18,borderTop:"1px solid rgba(255,255,255,.1)",fontSize:11,color:"#8e98b5"}}>NOVA Project OS · Admin access</div>
      </section>
    </main>
  );
}
