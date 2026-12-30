import { createClient } from "@supabase/supabase-js";
import { buildSignedWalletUrl } from "@/lib/wallet-handoff";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (process.env.WALLET_HUB_ENABLED !== "true") {
    return Response.json({ error: "اتصال کیف پول مرکزی هنوز برای این پروژه فعال نشده است." }, { status: 503 });
  }

  const authorization = request.headers.get("authorization") || "";
  const tokenMatch = authorization.match(/^Bearer\s+(.+)$/i);
  if (!tokenMatch) {
    return Response.json({ error: "برای ادامه باید وارد حساب مشتری شوید." }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const walletBaseUrl = process.env.WALLET_HUB_BASE_URL;
  const projectSecret = process.env.WALLET_PROJECT_SECRET;
  if (!supabaseUrl || !publishableKey || !walletBaseUrl || !projectSecret) {
    return Response.json({ error: "تنظیمات سروری اتصال کیف پول کامل نیست." }, { status: 503 });
  }

  let body: { invoiceId?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "درخواست نامعتبر است." }, { status: 400 });
  }
  const invoiceId = body.invoiceId || "";
  if (!/^[0-9a-f-]{36}$/i.test(invoiceId)) {
    return Response.json({ error: "شناسه فاکتور معتبر نیست." }, { status: 400 });
  }

  const accessToken = tokenMatch[1];
  const supabase = createClient(supabaseUrl, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { headers: { Authorization: `Bearer ${accessToken}` } }
  });

  const { data: authData, error: authError } = await supabase.auth.getUser(accessToken);
  if (authError || !authData.user) {
    return Response.json({ error: "نشست مشتری معتبر نیست." }, { status: 401 });
  }

  const { data: invoice, error: invoiceError } = await supabase
    .from("payment_invoices")
    .select("id,order_id,customer_id,amount_minor,currency,status,expires_at")
    .eq("id", invoiceId)
    .eq("customer_id", authData.user.id)
    .maybeSingle();

  if (invoiceError) {
    return Response.json({ error: "بازیابی فاکتور از پایگاه داده انجام نشد." }, { status: 503 });
  }
  if (!invoice) {
    return Response.json({ error: "فاکتور پیدا نشد یا دسترسی به آن مجاز نیست." }, { status: 404 });
  }
  if (invoice.status !== "confirmed" || !invoice.expires_at || Date.parse(invoice.expires_at) <= Date.now()) {
    return Response.json({ error: "فاکتور تأییدشده و معتبر برای پرداخت وجود ندارد." }, { status: 409 });
  }
  if (!Number.isSafeInteger(invoice.amount_minor) || invoice.amount_minor <= 0) {
    return Response.json({ error: "مبلغ فاکتور معتبر نیست." }, { status: 409 });
  }
  if (!["IRR", "EUR", "USD"].includes(invoice.currency)) {
    return Response.json({ error: "ارز فاکتور در اتصال فعلی پشتیبانی نمی‌شود." }, { status: 409 });
  }

  try {
    const url = buildSignedWalletUrl({
      baseUrl: walletBaseUrl,
      projectId: "daramadsazan-space",
      orderId: invoice.order_id,
      amountMinor: invoice.amount_minor,
      currency: invoice.currency,
      secret: projectSecret,
      ttlSeconds: 300
    });
    return Response.json({ url }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return Response.json({ error: "ساخت لینک امن کیف پول انجام نشد." }, { status: 503 });
  }
}
