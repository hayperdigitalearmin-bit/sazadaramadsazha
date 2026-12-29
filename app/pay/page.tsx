"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Invoice = {
  id: string;
  invoice_number: string;
  order_id: string;
  amount_minor: number;
  currency: string;
  status: string;
  snapshot: { scope?: string | null; delivery_days?: number | null };
  expires_at: string;
};

function formatAmount(minor: number, currency: string) {
  const decimals = currency === "IRR" ? 0 : 2;
  return new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    .format(minor / (10 ** decimals)) + " " + currency;
}

export default function PayPage() {
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [busy, setBusy] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [handoffBusy, setHandoffBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [signedIn, setSignedIn] = useState(false);

  async function loadInvoice() {
    if (!supabase) { setError("اتصال پایگاه داده در دسترس نیست."); setBusy(false); return; }
    setBusy(true); setError("");
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) { setSignedIn(false); setBusy(false); return; }
    setSignedIn(true);
    const orderId = new URLSearchParams(window.location.search).get("order_id");
    if (!orderId) { setError("شناسه سفارش در نشانی پرداخت وجود ندارد."); setBusy(false); return; }
    const { data, error: queryError } = await supabase
      .from("payment_invoices")
      .select("id,invoice_number,order_id,amount_minor,currency,status,snapshot,expires_at")
      .eq("order_id", orderId)
      .eq("customer_id", auth.user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (queryError) setError(queryError.message);
    else if (!data) setError("برای این سفارش فاکتور معتبری پیدا نشد یا دسترسی به آن مجاز نیست.");
    else setInvoice(data as Invoice);
    setBusy(false);
  }

  useEffect(() => { void loadInvoice(); }, []);

  async function confirmInvoice() {
    if (!supabase || !invoice) return;
    setConfirming(true); setError(""); setMessage("");
    const { data, error: invokeError } = await supabase.functions.invoke("customer-confirm-invoice", {
      body: { invoice_id: invoice.id }
    });
    setConfirming(false);
    if (invokeError) { setError(invokeError.message); return; }
    if (data?.error) { setError(data.error); return; }
    if (data?.invoice?.status === "expired") {
      setInvoice({ ...invoice, status: "expired" });
      setMessage("این فاکتور منقضی شده است؛ از مدیر درخواست فاکتور تازه کن.");
      return;
    }
    setInvoice({ ...invoice, status: "confirmed" });
    setMessage("مبلغ و شرایط فاکتور ثبت شد. پرداخت فقط پس از فعال‌شدن و بررسی اتصال کیف پول مرکزی امکان‌پذیر است.");
  }

  async function continueToCentralWallet() {
    if (!supabase || !invoice || invoice.status !== "confirmed") return;
    setHandoffBusy(true); setError(""); setMessage("");
    try {
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      const accessToken = sessionData.session?.access_token;
      if (sessionError || !accessToken) throw new Error("نشست مشتری معتبر نیست؛ دوباره وارد حساب شو.");

      const response = await fetch("/api/wallet/handoff", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`
        },
        body: JSON.stringify({ invoiceId: invoice.id })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || typeof result.url !== "string") {
        throw new Error(result.error || "ساخت لینک کیف پول انجام نشد.");
      }
      window.location.assign(result.url);
    } catch (error) {
      setError(error instanceof Error ? error.message : "اتصال به کیف پول انجام نشد.");
      setHandoffBusy(false);
    }
  }

  return <main className="site fa" dir="rtl">
    <div className="space-glow glow-one" />
    <div className="form-page"><div className="form-shell">
      <div className="form-top"><Link className="brand" href="/"><span className="brand-mark">D</span><span>daramadsazha<span className="brand-dot">.</span></span></Link><Link className="text-link" href="/order">سفارش‌های من ↗</Link></div>
      <section className="form-panel">
        <div className="eyebrow">SECURE INVOICE / DARAMADSAZHA</div>
        <h1>فاکتور و پرداخت سفارش</h1>
        {busy ? <p>در حال بازیابی فاکتور معتبر از سرور...</p> : !signedIn ? <><p>برای مشاهده فاکتور باید وارد حساب مشتری شوی.</p><Link className="form-submit" href="/order">ورود به حساب مشتری</Link></> : invoice ? <>
          <div className="form-note">شماره فاکتور: <strong>{invoice.invoice_number}</strong></div>
          <div className="order-list">
            <div className="order-row"><strong>مبلغ نهایی</strong><strong>{formatAmount(invoice.amount_minor, invoice.currency)}</strong></div>
            <div className="order-row"><span>وضعیت</span><strong>{invoice.status}</strong></div>
            <div className="order-row"><span>مهلت اعتبار</span><strong>{new Date(invoice.expires_at).toLocaleString("fa-IR")}</strong></div>
          </div>
          {invoice.snapshot?.scope && <p>{invoice.snapshot.scope}</p>}
          {invoice.snapshot?.delivery_days && <p>زمان تحویل: {invoice.snapshot.delivery_days} روز کاری</p>}
          {invoice.status === "issued" && <button className="form-submit" disabled={confirming} onClick={confirmInvoice}>{confirming ? "در حال ثبت تأیید..." : "مبلغ و شرایط فاکتور را تأیید می‌کنم"}</button>}
          {invoice.status === "confirmed" && <>
            <div className="form-note">فاکتور تأیید شده است؛ وضعیت سفارش هنوز «در انتظار پرداخت» است. تأیید مبلغ به معنی پرداخت نیست.</div>
            {process.env.NEXT_PUBLIC_WALLET_HANDOFF_ENABLED === "true" && <button className="form-submit" disabled={handoffBusy} onClick={continueToCentralWallet}>{handoffBusy ? "در حال اتصال..." : "ادامه به کیف پول مرکزی"}</button>}
          </>}
          {invoice.status === "paid" && <div className="form-note">پرداخت با مدرک مستقل تأیید شده است.</div>}
          {["expired","cancelled"].includes(invoice.status) && <div className="form-error">این فاکتور قابل پرداخت نیست. با پشتیبانی تماس بگیر.</div>}
        </> : null}
        {error && <div className="form-error">{error}</div>}
        {message && <div className="form-note">{message}</div>}
        <p style={{fontSize:11,marginTop:22}}>این صفحه مبلغ را فقط از فاکتور سمت سرور می‌خواند. بازگشت از سایت پرداخت یا تصویر رسید به‌تنهایی به معنی پرداخت موفق نیست.</p>
      </section>
    </div></div>
  </main>;
}
