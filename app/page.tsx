"use client";

import { useMemo, useState, type CSSProperties, type FormEvent } from "react";

type LocaleText = { fa: string; en: string };
type ServicePlan = {
  id: string;
  name: LocaleText;
  summary: LocaleText;
  template: LocaleText;
  symbol: string;
};
type ServiceCategory = {
  id: string;
  icon: string;
  accent: string;
  title: LocaleText;
  summary: LocaleText;
  plans: ServicePlan[];
};

const serviceCatalog: ServiceCategory[] = [
  {
    id: "web",
    icon: "✦",
    accent: "#9a7cff",
    title: { fa: "وب‌سایت و فروشگاه اینترنتی", en: "Websites & online stores" },
    summary: { fa: "از صفحه معرفی تا فروشگاه آنلاین و سامانه رزرو.", en: "From a landing page to a complete store or booking site." },
    plans: [
      { id: "business-site", name: { fa: "وب‌سایت شرکتی", en: "Business website" }, summary: { fa: "معرفی خدمات، نمونه‌کار و مسیر تماس.", en: "Showcase services, work and contact details." }, template: { fa: "چیدمان چندصفحه‌ای آسترا", en: "Astra multi-page layout" }, symbol: "◈" },
      { id: "online-store", name: { fa: "فروشگاه آنلاین", en: "Online store" }, summary: { fa: "فهرست کالا، دسته‌بندی و صفحه محصول.", en: "Product catalog, categories and product pages." }, template: { fa: "ویترین محصول نوا", en: "Nova product storefront" }, symbol: "▤" },
      { id: "booking-site", name: { fa: "رزرو و نوبت‌دهی", en: "Booking & appointments" }, summary: { fa: "معرفی خدمات، زمان‌بندی و درخواست رزرو.", en: "Service pages, schedules and booking requests." }, template: { fa: "تقویم تعاملی اوربیت", en: "Orbit booking calendar" }, symbol: "◷" }
    ]
  },
  {
    id: "apps",
    icon: "▣",
    accent: "#55d7d5",
    title: { fa: "اپلیکیشن موبایل", en: "Mobile applications" },
    summary: { fa: "اپلیکیشن‌های کاربردی برای مشتریان و تیم‌ها.", en: "Useful mobile apps for customers and teams." },
    plans: [
      { id: "android-app", name: { fa: "اپلیکیشن اندروید", en: "Android app" }, summary: { fa: "نسخه اولیه با جریان‌های اصلی محصول.", en: "An MVP focused on the product's core flows." }, template: { fa: "داشبورد نوا", en: "Nova app dashboard" }, symbol: "▣" },
      { id: "ios-app", name: { fa: "اپلیکیشن iOS", en: "iOS app" }, summary: { fa: "تجربه بومی iPhone متناسب با نیاز پروژه.", en: "A native iPhone experience shaped around your brief." }, template: { fa: "رابط مینیمال پالس", en: "Pulse minimal interface" }, symbol: "◉" },
      { id: "cross-platform-app", name: { fa: "اپلیکیشن چندسکویی", en: "Cross-platform app" }, summary: { fa: "یک محصول برای چند سیستم‌عامل و دستگاه.", en: "One product experience across mobile platforms." }, template: { fa: "پنل ماژولار فلو", en: "Flow modular workspace" }, symbol: "⌘" }
    ]
  },
  {
    id: "bots",
    icon: "⌘",
    accent: "#67c8ff",
    title: { fa: "ربات تلگرام", en: "Telegram bots" },
    summary: { fa: "پشتیبانی، جمع‌آوری درخواست و خودکارسازی کارها.", en: "Support, intake and workflow automation." },
    plans: [
      { id: "support-bot", name: { fa: "ربات پشتیبانی", en: "Support bot" }, summary: { fa: "پرسش‌های پرتکرار و ارجاع به اپراتور.", en: "FAQs and clear handoff to a human operator." }, template: { fa: "منوی راهنمای کامت", en: "Comet help menu" }, symbol: "☰" },
      { id: "sales-bot", name: { fa: "ربات سفارش‌گیری", en: "Order-intake bot" }, summary: { fa: "ثبت درخواست و پیگیری مرحله‌ای سفارش.", en: "Collect and track order requests step by step." }, template: { fa: "مسیر سفارش فلو", en: "Flow order journey" }, symbol: "↗" },
      { id: "workflow-bot", name: { fa: "ربات فرایندهای تیمی", en: "Team workflow bot" }, summary: { fa: "اعلان‌ها، فرم‌های داخلی و گردش کار.", en: "Notifications, internal forms and team workflows." }, template: { fa: "کنترل‌پنل پالس", en: "Pulse control panel" }, symbol: "⚙" }
    ]
  },
  {
    id: "mini-apps",
    icon: "▦",
    accent: "#ffa866",
    title: { fa: "مینی‌اپ تلگرام", en: "Telegram Mini Apps" },
    summary: { fa: "تجربه وب تعاملی که داخل تلگرام اجرا می‌شود.", en: "Interactive web experiences that run inside Telegram." },
    plans: [
      { id: "mini-store", name: { fa: "مینی‌فروشگاه", en: "Mini store" }, summary: { fa: "مرور کاتالوگ و ثبت درخواست خرید.", en: "Browse a catalog and submit purchase requests." }, template: { fa: "ویترین نوا", en: "Nova mini storefront" }, symbol: "▤" },
      { id: "mini-booking", name: { fa: "مینی‌اپ رزرو", en: "Mini booking app" }, summary: { fa: "انتخاب خدمت و درخواست زمان مناسب.", en: "Choose a service and request a time slot." }, template: { fa: "رزرو اوربیت", en: "Orbit booking flow" }, symbol: "◷" },
      { id: "mini-community", name: { fa: "مینی‌اپ جامعه", en: "Community mini app" }, summary: { fa: "پروفایل، محتوا و تعامل اعضا.", en: "Member profiles, content and community interactions." }, template: { fa: "فضای اجتماعی لنز", en: "Lens community space" }, symbol: "◎" }
    ]
  },
  {
    id: "games",
    icon: "◉",
    accent: "#f77fc4",
    title: { fa: "بازی و تجربه تعاملی", en: "Games & interactive experiences" },
    summary: { fa: "از نمونه اولیه تا تجربه‌های بازی‌وار.", en: "From prototypes to playful digital experiences." },
    plans: [
      { id: "casual-game", name: { fa: "بازی دوبعدی موبایل", en: "2D mobile game" }, summary: { fa: "چرخه بازی کوتاه با هویت بصری اختصاصی.", en: "A focused gameplay loop with a distinct visual style." }, template: { fa: "جهان پیکسل", en: "Pixel worlds" }, symbol: "✧" },
      { id: "web-game", name: { fa: "بازی تحت وب", en: "Browser game" }, summary: { fa: "تجربه سبک و قابل اجرا در مرورگر.", en: "A lightweight experience playable in the browser." }, template: { fa: "مأموریت نوا", en: "Nova mission" }, symbol: "➤" },
      { id: "gamification", name: { fa: "بازی‌وارسازی محصول", en: "Product gamification" }, summary: { fa: "امتیاز، نشان و پیشرفت برای تعامل بیشتر.", en: "Points, badges and progress to encourage engagement." }, template: { fa: "پیشرفت مدار", en: "Orbit progress system" }, symbol: "✦" }
    ]
  },
  {
    id: "music",
    icon: "♫",
    accent: "#b58aff",
    title: { fa: "موسیقی و آهنگ", en: "Music & songs" },
    summary: { fa: "ایده‌پردازی و تولید محتوای صوتی اختصاصی.", en: "Concepts and custom audio production." },
    plans: [
      { id: "original-song", name: { fa: "ساخت آهنگ", en: "Original song" }, summary: { fa: "توسعه ایده و تولید قطعه متناسب با سفارش.", en: "Develop and produce a track from your brief." }, template: { fa: "استودیوی نوا", en: "Nova studio" }, symbol: "♫" },
      { id: "sound-identity", name: { fa: "هویت صوتی برند", en: "Brand sound identity" }, summary: { fa: "امضای صوتی کوتاه برای برند یا محصول.", en: "A concise audio signature for a brand or product." }, template: { fa: "موج پالس", en: "Pulse waveform" }, symbol: "∿" },
      { id: "music-arrangement", name: { fa: "تنظیم و بازآفرینی", en: "Arrangement & production" }, summary: { fa: "توسعه موسیقایی یک ایده یا دمو.", en: "Develop a musical idea or demo." }, template: { fa: "لایه‌های مدار", en: "Orbit sound layers" }, symbol: "≋" }
    ]
  },
  {
    id: "music-video",
    icon: "▷",
    accent: "#ff8d86",
    title: { fa: "موزیک‌ویدئو", en: "Music videos" },
    summary: { fa: "روایت تصویری برای قطعه و هنرمند.", en: "Visual storytelling for a track and artist." },
    plans: [
      { id: "performance-video", name: { fa: "ویدئوی اجرای زنده", en: "Performance video" }, summary: { fa: "طراحی روایت و تدوین اجرای هنرمند.", en: "Shape and edit a filmed performance." }, template: { fa: "صحنه نئون", en: "Neon stage" }, symbol: "▶" },
      { id: "animated-video", name: { fa: "موزیک‌ویدئوی موشن", en: "Animated music video" }, summary: { fa: "حرکت‌نگاری و تصویرسازی هماهنگ با موسیقی.", en: "Motion graphics and imagery timed to music." }, template: { fa: "فریم‌های کیهانی", en: "Cosmic frames" }, symbol: "✧" },
      { id: "visualizer", name: { fa: "ویژوالایزر موسیقی", en: "Music visualizer" }, summary: { fa: "تصویر واکنش‌گرا برای انتشار آنلاین.", en: "A reactive visual for online release." }, template: { fa: "طیف موج", en: "Wave spectrum" }, symbol: "∿" }
    ]
  },
  {
    id: "video",
    icon: "▶",
    accent: "#ffbd62",
    title: { fa: "تولید ویدئو", en: "Video production" },
    summary: { fa: "محتوای معرفی، تبلیغاتی و شبکه‌های اجتماعی.", en: "Promotional, product and social video content." },
    plans: [
      { id: "promo-video", name: { fa: "ویدئوی تبلیغاتی", en: "Promotional video" }, summary: { fa: "پیام کوتاه و روشن برای معرفی خدمت.", en: "A concise message to introduce a service." }, template: { fa: "تیزر درخشان", en: "Signal promo" }, symbol: "▶" },
      { id: "explainer-video", name: { fa: "ویدئوی معرفی محصول", en: "Product explainer" }, summary: { fa: "نمایش مسئله، راهکار و مسیر استفاده.", en: "Show the problem, solution and how it works." }, template: { fa: "روایت مرحله‌ای", en: "Orbit explainer" }, symbol: "▤" },
      { id: "social-edits", name: { fa: "برش شبکه‌های اجتماعی", en: "Social video edits" }, summary: { fa: "نسخه‌های کوتاه و زیرنویس‌دار از محتوای اصلی.", en: "Short, captioned edits from longer source footage." }, template: { fa: "قاب عمودی پالس", en: "Pulse vertical frame" }, symbol: "▯" }
    ]
  },
  {
    id: "consulting",
    icon: "◎",
    accent: "#86d89c",
    title: { fa: "مشاوره و برنامه‌ریزی", en: "Consulting & planning" },
    summary: { fa: "تصمیم‌گیری شفاف‌تر پیش از شروع ساخت.", en: "Make clearer decisions before building." },
    plans: [
      { id: "idea-review", name: { fa: "ارزیابی ایده", en: "Idea review" }, summary: { fa: "فرضیه‌ها، مخاطب و گام بعدی را روشن کنید.", en: "Clarify assumptions, audience and next steps." }, template: { fa: "نقشه ستاره‌ای", en: "Star-map canvas" }, symbol: "✧" },
      { id: "mvp-roadmap", name: { fa: "نقشه راه MVP", en: "MVP roadmap" }, summary: { fa: "اولویت‌بندی قابلیت‌ها و نسخه نخست محصول.", en: "Prioritize features for a first product release." }, template: { fa: "مسیر مدار", en: "Orbit roadmap" }, symbol: "↗" },
      { id: "digital-audit", name: { fa: "بازبینی تجربه دیجیتال", en: "Digital experience review" }, summary: { fa: "مرور مسیر کاربر و پیشنهادهای بهبود.", en: "Review a user journey and identify improvements." }, template: { fa: "گزارش لنز", en: "Lens audit" }, symbol: "⌕" }
    ]
  },
  {
    id: "store-setup",
    icon: "▣",
    accent: "#66bbff",
    title: { fa: "راه‌اندازی فروشگاه در کانال‌های مختلف", en: "Stores across channels" },
    summary: { fa: "فروش محصولات یا خدمات در بستر مناسب کسب‌وکار.", en: "Sell products or services in a channel that fits your business." },
    plans: [
      { id: "digital-products", name: { fa: "فروش کالای دیجیتال", en: "Digital products" }, summary: { fa: "ویترین محتوای دیجیتال و جریان تحویل سفارش.", en: "Digital catalog and an order-delivery workflow." }, template: { fa: "کتابخانه مدار", en: "Orbit digital library" }, symbol: "▤" },
      { id: "social-commerce", name: { fa: "فروش شبکه اجتماعی", en: "Social commerce" }, summary: { fa: "کاتالوگ و مسیر سفارش هماهنگ با کانال اجتماعی.", en: "A catalog and order flow for a social channel." }, template: { fa: "ویترین اجتماعی", en: "Social storefront" }, symbol: "◎" },
      { id: "service-marketplace", name: { fa: "بازار خدمات محلی", en: "Local service marketplace" }, summary: { fa: "صفحه متخصصان، فهرست خدمات و درخواست رزرو.", en: "Provider pages, service listings and booking requests." }, template: { fa: "بازار لنز", en: "Lens service market" }, symbol: "⌘" }
    ]
  }
];

const copy = {
  fa: {
    services: "خدمات",
    templates: "طرح‌های آماده",
    process: "مراحل همکاری",
    talent: "همکاری با ما",
    start: "انتخاب خدمت",
    eyebrow: "استودیوی خلاقیت و فناوری",
    heroTitle: "ایده‌ات را به",
    heroHighlight: "دنیای دیجیتال",
    heroEnd: "تبدیل کن.",
    heroDescription: "از وب‌سایت و اپلیکیشن تا موسیقی و ویدئو؛ خدمتت را انتخاب کن، نمونه طرح را ببین و یک شرح پروژه آماده کن.",
    explore: "دیدن کاتالوگ",
    how: "مراحل همکاری",
    promise: "یک مسیر شفاف از ایده تا پیشنهاد پروژه",
    catalogEyebrow: "کاتالوگ خدمات",
    catalogTitle: "برای هر ایده، یک نقطه شروع",
    catalogDescription: "هر کارت یک طرح اولیه و محدوده قابل گفتگو دارد. قیمت و زمان نهایی پس از بررسی نیازها اعلام می‌شود.",
    all: "همه خدمات",
    select: "انتخاب برای شرح پروژه",
    template: "طرح نمونه",
    deliverable: "خروجی پیشنهادی",
    requestTitle: "شرح پروژه‌ات را آماده کن",
    requestHint: "یک خدمت را انتخاب و نیازت را بنویس؛ فایل شرح پروژه فقط روی دستگاهت ساخته می‌شود و هنوز برای ما ارسال نمی‌شود.",
    selected: "خدمت انتخاب‌شده",
    noSelection: "هنوز خدمتی انتخاب نشده",
    goal: "هدف یا مسئله پروژه",
    goalPlaceholder: "می‌خواهم برای کسب‌وکارم ...",
    timeline: "زمان‌بندی موردنظر (اختیاری)",
    timelinePlaceholder: "مثلاً: تا پایان ماه آینده",
    downloadBrief: "دریافت فایل شرح پروژه",
    localOnly: "اطلاعات این فرم به سرور فرستاده نمی‌شود. تا اتصال فرم امن، فایل را خودت دریافت می‌کنی.",
    paymentTitle: "پرداخت امن، پس از تأیید پیشنهاد",
    paymentText: "ابتدا محدوده، مبلغ نهایی و واحد پول در پیشنهاد رسمی مشخص می‌شود. پرداخت آنلاین فعلاً فعال نیست؛ تا تأیید سفارش سمت سرور و مقصد پرداخت، هیچ هدایت یا دریافت وجهی انجام نمی‌شود.",
    processTitle: "شفاف از آغاز تا تحویل",
    processIntro: "پیش از هر پرداخت یا شروع تولید، جزئیات سفارش و شرایط همکاری به تأیید طرفین می‌رسد.",
    step1Title: "ثبت شرح پروژه",
    step1Text: "نیاز، مخاطب و خروجی مورد انتظار را مشخص می‌کنیم.",
    step2Title: "پیشنهاد و قرارداد",
    step2Text: "مبلغ، زمان، تحویل‌دادنی‌ها و حقوق طرفین مکتوب می‌شود.",
    step3Title: "پرداخت و اجرا",
    step3Text: "پس از تأیید مشتری و آماده بودن درگاه، پروژه مرحله‌ای آغاز می‌شود.",
    contractNote: "قراردادهای همکاری باید توسط طرفین بررسی و امضا شوند؛ امضای خودکار از طرف شما فعال نشده است.",
    talentEyebrow: "همکاری حرفه‌ای",
    talentTitle: "به شبکه همکاران بپیوند",
    talentIntro: "برای طراحی، توسعه، تولید محتوا یا بازاریابی معرفی شو. درخواست و شرایط همکاری باید پیش از دسترسی به پروژه یا توافق مالی بررسی شوند.",
    designer: "طراح و سازنده",
    designerText: "طراح محصول، توسعه‌دهنده، سازنده بازی، موزیسین یا تولیدکننده ویدئو.",
    marketer: "بازاریاب و معرف",
    marketerText: "بازاریاب محتوا، متخصص رشد یا معرف مشتری با شرایط همکاری روشن.",
    talentFormTitle: "پیش‌نویس درخواست همکاری",
    personName: "نام",
    role: "حوزه همکاری",
    contact: "راه ارتباطی",
    portfolio: "پیوند نمونه‌کار (اختیاری)",
    downloadApplication: "دریافت پیش‌نویس درخواست",
    applicationLocal: "درخواست فقط به‌صورت فایل روی دستگاه شما ساخته می‌شود؛ هنوز سامانه دریافت و امضای قرارداد متصل نیست.",
    outreachTitle: "پیش‌نویس دعوت همکاری شخصی‌سازی‌شده",
    outreachIntro: "نام فرد یا سازمان، دلیل تناسب و منفعت دوطرفه را وارد کن تا متن دعوت متناسب ساخته شود؛ این متن ارسال نمی‌شود.",
    recipient: "نام فرد یا سازمان",
    collaborationType: "نوع همکاری",
    designRole: "طراحی و توسعه",
    contentRole: "تولید محتوا",
    marketingRole: "بازاریابی و معرفی",
    partnershipRole: "مشارکت راهبردی",
    fitReason: "چرا این همکاری برای او مناسب است؟",
    mutualBenefit: "منفعت پیشنهادی برای هر دو طرف",
    nextStep: "گام بعدی پیشنهادی",
    nextStepPlaceholder: "مثلاً یک گفت‌وگوی ۲۰ دقیقه‌ای برای بررسی تناسب",
    downloadOutreach: "دریافت متن دعوت",
    contractTitle: "ساخت پیش‌نویس توافق همکاری",
    contractIntro: "فقط پیش‌نویس غیرالزام‌آور ساخته می‌شود. مبلغ، سهم، حقوق مالکیت و قانون حاکم باید توسط طرفین بررسی و توافق شوند.",
    projectName: "نام پروژه",
    collaboratorName: "نام طرف همکار",
    scope: "محدوده و مسئولیت‌ها",
    deliverables: "خروجی‌ها و معیار پذیرش",
    milestones: "مراحل و زمان‌بندی",
    compensation: "حق‌الزحمه یا مدل سهم",
    ipTerms: "مالکیت فکری و مجوز استفاده",
    duration: "مدت و شرایط خاتمه",
    jurisdiction: "قانون حاکم / حوزه قضایی",
    draftAgreement: "دریافت پیش‌نویس توافق",
    agreementLocal: "فایل فقط روی دستگاه ساخته می‌شود؛ ارسال، امضای دیجیتال، پذیرش خودکار و ایجاد تعهد مالی متصل نیست.",
    about: "درباره ما",
    aboutTitle: "یک خانه برای خدمات دیجیتال",
    aboutText: "Daramadsazha ایده‌ها را به متخصصان خلاق و فنی پیوند می‌دهد؛ با تمرکز بر محدوده روشن، ارتباط شفاف و همکاری قابل پیگیری.",
    footerNote: "کاتالوگ و طرح‌های اولیه — سفارش و پرداخت آنلاین هنوز به سرویس پشتیبان متصل نیست."
  },
  en: {
    services: "Services",
    templates: "Templates",
    process: "How it works",
    talent: "Work with us",
    start: "Choose a service",
    eyebrow: "CREATIVE & TECHNOLOGY STUDIO",
    heroTitle: "Turn your idea into",
    heroHighlight: "something digital",
    heroEnd: ".",
    heroDescription: "From websites and apps to music and video: explore a service, preview a concept and prepare a project brief.",
    explore: "Explore catalog",
    how: "How it works",
    promise: "A clear path from idea to project proposal",
    catalogEyebrow: "SERVICE CATALOG",
    catalogTitle: "A starting point for every idea",
    catalogDescription: "Each card shows a concept and a scope to discuss. Final price and timing follow a review of your needs.",
    all: "All services",
    select: "Add to project brief",
    template: "Template concept",
    deliverable: "Suggested deliverable",
    requestTitle: "Prepare your project brief",
    requestHint: "Choose a service and describe your goal. The file is created on your device and is not sent to us.",
    selected: "Selected service",
    noSelection: "No service selected yet",
    goal: "Project goal or problem",
    goalPlaceholder: "I want to ...",
    timeline: "Preferred timing (optional)",
    timelinePlaceholder: "For example: by the end of next month",
    downloadBrief: "Download project brief",
    localOnly: "This form does not send data to a server. Until secure intake is connected, you can download the brief yourself.",
    paymentTitle: "Secure payment after proposal approval",
    paymentText: "The scope, final amount and currency must first be agreed in a written proposal. Online payment is not active; no redirect or charge occurs until server-side orders and the destination are verified.",
    processTitle: "Clear from kickoff to delivery",
    processIntro: "Both parties approve the project scope and terms before payment or production begins.",
    step1Title: "Share a brief",
    step1Text: "Define the need, audience and expected result.",
    step2Title: "Proposal & agreement",
    step2Text: "Document the amount, schedule, deliverables and rights.",
    step3Title: "Payment & delivery",
    step3Text: "Work starts in stages after approval and payment setup.",
    contractNote: "Collaboration agreements must be reviewed and signed by both parties; automatic signing on your behalf is not enabled.",
    talentEyebrow: "CREATIVE COLLABORATION",
    talentTitle: "Join the collaborator network",
    talentIntro: "Apply for design, development, creative production or marketing work. Requests and terms must be reviewed before access or financial commitments.",
    designer: "Design & production",
    designerText: "Product designers, developers, game makers, musicians and video producers.",
    marketer: "Marketing & referrals",
    marketerText: "Content marketers, growth specialists and referral partners with clear terms.",
    talentFormTitle: "Draft a collaboration application",
    personName: "Name",
    role: "Area of collaboration",
    contact: "Contact method",
    portfolio: "Portfolio link (optional)",
    downloadApplication: "Download application draft",
    applicationLocal: "The application is only generated as a local file; secure intake and e-signing are not connected yet.",
    outreachTitle: "Personalized collaboration invitation",
    outreachIntro: "Add the person or organization, why the fit is relevant and the mutual value. This creates a draft only; nothing is sent.",
    recipient: "Person or organization",
    collaborationType: "Collaboration type",
    designRole: "Design & development",
    contentRole: "Creative production",
    marketingRole: "Marketing & referrals",
    partnershipRole: "Strategic partnership",
    fitReason: "Why is this relevant to them?",
    mutualBenefit: "Proposed mutual value",
    nextStep: "Suggested next step",
    nextStepPlaceholder: "For example: a 20-minute fit discussion",
    downloadOutreach: "Download invitation draft",
    contractTitle: "Prepare a collaboration agreement draft",
    contractIntro: "This creates a non-binding draft only. Both parties must review and agree on fees, revenue share, IP rights and governing law.",
    projectName: "Project name",
    collaboratorName: "Collaborating party",
    scope: "Scope and responsibilities",
    deliverables: "Deliverables and acceptance criteria",
    milestones: "Milestones and timing",
    compensation: "Fee or revenue-share model",
    ipTerms: "Intellectual property and usage rights",
    duration: "Term and termination",
    jurisdiction: "Governing law / jurisdiction",
    draftAgreement: "Download agreement draft",
    agreementLocal: "The file is created on this device only; sending, e-signature, automatic acceptance and financial commitments are not connected.",
    about: "ABOUT US",
    aboutTitle: "One home for digital services",
    aboutText: "Daramadsazha connects ideas with creative and technical talent through clear scopes, transparent communication and accountable collaboration.",
    footerNote: "Catalog concepts only — online ordering and payment are not connected to a backend yet."
  }
} as const;

function saveTextFile(filename: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Home() {
  const [lang, setLang] = useState<"fa" | "en">("fa");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedPlanId, setSelectedPlanId] = useState("");
  const [goal, setGoal] = useState("");
  const [timeline, setTimeline] = useState("");
  const [application, setApplication] = useState({ name: "", role: "designer", contact: "", portfolio: "" });
  const [outreach, setOutreach] = useState({ recipient: "", role: "designer", fitReason: "", mutualBenefit: "", nextStep: "" });
  const [agreement, setAgreement] = useState({ projectName: "", collaborator: "", scope: "", deliverables: "", milestones: "", compensation: "", ipTerms: "", duration: "", jurisdiction: "" });
  const isFa = lang === "fa";
  const text = copy[lang];
  const selectedPlan = useMemo(
    () => serviceCatalog.flatMap((category) => category.plans.map((plan) => ({ category, plan }))).find(({ plan }) => plan.id === selectedPlanId),
    [selectedPlanId]
  );
  const shownCategories = activeCategory === "all"
    ? serviceCatalog
    : serviceCatalog.filter((category) => category.id === activeCategory);

  function downloadProjectBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!goal.trim() || !selectedPlan) return;
    const content = [
      "Daramadsazha — Project brief",
      `Service: ${selectedPlan.category.title[lang]} / ${selectedPlan.plan.name[lang]}`,
      `Template concept: ${selectedPlan.plan.template[lang]}`,
      `Goal: ${goal.trim()}`,
      `Preferred timing: ${timeline.trim() || "Not specified"}`,
      "",
      "This is a customer-prepared brief, not an accepted quote or contract.",
      "Final scope, price, currency and schedule require written confirmation."
    ].join("\n");
    saveTextFile("daramadsazha-project-brief.txt", content);
  }

  function downloadApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!application.name.trim() || !application.contact.trim()) return;
    const roleNames: Record<string, string> = {
      designer: text.designRole,
      developer: text.designRole,
      producer: text.contentRole,
      marketer: text.marketingRole,
      partner: text.partnershipRole
    };
    const content = [
      "Daramadsazha — Collaboration application draft",
      `Name: ${application.name.trim()}`,
      `Area: ${roleNames[application.role] ?? text.designRole}`,
      `Contact: ${application.contact.trim()}`,
      `Portfolio: ${application.portfolio.trim() || "Not provided"}`,
      "",
      "This file has not been submitted. No contract, access or payment terms are agreed."
    ].join("\n");
    saveTextFile("daramadsazha-collaboration-application.txt", content);
  }

  function downloadOutreachDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!outreach.recipient.trim() || !outreach.fitReason.trim() || !outreach.mutualBenefit.trim()) return;
    const roles: Record<string, string> = {
      designer: text.designRole,
      producer: text.contentRole,
      marketer: text.marketingRole,
      partner: text.partnershipRole
    };
    const content = [
      `Subject: ${isFa ? "پیشنهاد گفت‌وگو برای همکاری" : "A conversation about collaboration"}`,
      "",
      isFa ? `سلام ${outreach.recipient.trim()}،` : `Hello ${outreach.recipient.trim()},`,
      "",
      isFa
        ? `برای بررسی همکاری در حوزهٔ ${roles[outreach.role] ?? text.designRole} پیام می‌دهم. دلیل تناسب: ${outreach.fitReason.trim()}`
        : `I am reaching out to explore a ${roles[outreach.role] ?? text.designRole} collaboration. Why it may fit: ${outreach.fitReason.trim()}`,
      "",
      `${isFa ? "ارزش پیشنهادی دوطرفه" : "Potential mutual value"}: ${outreach.mutualBenefit.trim()}`,
      `${isFa ? "گام بعدی پیشنهادی" : "Suggested next step"}: ${outreach.nextStep.trim() || (isFa ? "گفت‌وگو برای بررسی تناسب و شرایط" : "A conversation to discuss fit and terms")}`,
      "",
      isFa
        ? "این فقط پیش‌نویس دعوت است؛ هیچ پیشنهاد مالی یا تعهد الزام‌آوری ایجاد نمی‌کند."
        : "This is an invitation draft only; it makes no financial offer or binding commitment."
    ].join("\n");
    saveTextFile("daramadsazha-collaboration-invitation.txt", content);
  }

  function downloadAgreementDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!agreement.projectName.trim() || !agreement.collaborator.trim() || !agreement.scope.trim() || !agreement.compensation.trim() || !agreement.jurisdiction.trim()) return;
    const terms = [
      ["Project", agreement.projectName],
      ["Parties", `Daramadsazha and ${agreement.collaborator}`],
      ["Scope and responsibilities", agreement.scope],
      ["Deliverables and acceptance criteria", agreement.deliverables],
      ["Milestones and timing", agreement.milestones],
      ["Fee or revenue-share model", agreement.compensation],
      ["Intellectual property and usage rights", agreement.ipTerms],
      ["Term and termination", agreement.duration],
      ["Governing law / jurisdiction", agreement.jurisdiction],
      ["Confidentiality, data handling, subcontracting, dispute process", "[To be agreed by both parties]"]
    ];
    const content = [
      "Daramadsazha — NON-BINDING COLLABORATION DRAFT",
      "",
      ...terms.flatMap(([label, value]) => [`${label}: ${value.trim() || "[To be agreed by both parties]"}`, ""]),
      "This is a discussion draft only, not legal advice and not a signed agreement.",
      "No party accepts or signs through this file. Both parties must review all terms and complete a lawful signature process before work, access, payment, revenue share, or IP transfer begins."
    ].join("\n");
    saveTextFile("daramadsazha-non-binding-agreement-draft.txt", content);
  }

  return (
    <main className={isFa ? "site fa" : "site en"} dir={isFa ? "rtl" : "ltr"}>
      <div className="space-glow glow-one" />
      <div className="space-glow glow-two" />
      <header className="topbar wrap">
        <a className="brand" href="#" aria-label="Daramadsazha home">
          <span className="brand-mark">D</span>
          <span>daramadsazha<span className="brand-dot">.</span></span>
        </a>
        <nav className="nav-links" aria-label={isFa ? "پیمایش اصلی" : "Main navigation"}>
          <a href="#services">{text.services}</a>
          <a href="#templates">{text.templates}</a>
          <a href="#process">{text.process}</a>
          <a href="#talent">{text.talent}</a>
        </nav>
        <div className="top-actions">
          <button className="lang-switch" onClick={() => setLang(isFa ? "en" : "fa")} aria-label={isFa ? "Switch to English" : "تغییر زبان به فارسی"}>{isFa ? "EN" : "فا"}</button>
          <a className="small-cta" href="#services">{text.start} <span>↗</span></a>
        </div>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> {text.eyebrow}</div>
          <h1>{text.heroTitle}<br /><span className="gradient-text">{text.heroHighlight}</span>{text.heroEnd}</h1>
          <p className="hero-sub">{text.heroDescription}</p>
          <div className="hero-actions">
            <a className="primary-btn" href="#services">{text.explore} <span>↗</span></a>
            <a className="text-link" href="#process">{text.how} <span>⌄</span></a>
          </div>
          <div className="trust-line"><span>✧</span>{text.promise}</div>
        </div>
        <div className="hero-art" aria-label={isFa ? "تصویر سیاره‌ای انتزاعی" : "Abstract orbital planet illustration"}>
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
          <div className="planet"><div className="planet-shine" /><div className="planet-ring" /></div>
          <div className="float-card card-top"><span className="float-icon">✦</span><span>{isFa ? "ایده‌پردازی" : "IDEATION"}</span></div>
          <div className="float-card card-bottom"><span className="float-icon">⌘</span><span>{isFa ? "ساخت و اجرا" : "BUILD & CREATE"}</span></div>
          <div className="star star-a">✧</div><div className="star star-b">✦</div><div className="star star-c">·</div>
        </div>
      </section>

      <section className="metrics wrap" aria-label={isFa ? "خلاصه خدمات" : "Service overview"}>
        <div><strong>10</strong><span>{isFa ? "شاخه اصلی" : "Service categories"}</span></div>
        <div><strong>30+</strong><span>{isFa ? "طرح شروع پروژه" : "Starting concepts"}</span></div>
        <div><strong>∞</strong><span>{isFa ? "قابل توسعه بر اساس نیاز" : "Scopes tailored to your needs"}</span></div>
      </section>

      <section className="services-section wrap" id="services">
        <div className="section-heading">
          <div><div className="eyebrow">{text.catalogEyebrow}</div><h2>{text.catalogTitle}</h2></div>
          <p>{text.catalogDescription}</p>
        </div>
        <div className="catalog-filters" role="group" aria-label={isFa ? "فیلتر دسته‌بندی" : "Filter by category"}>
          <button className={activeCategory === "all" ? "filter-chip active" : "filter-chip"} onClick={() => setActiveCategory("all")}>{text.all}</button>
          {serviceCatalog.map((category) => (
            <button key={category.id} className={activeCategory === category.id ? "filter-chip active" : "filter-chip"} onClick={() => setActiveCategory(category.id)}>
              <span>{category.icon}</span>{category.title[lang]}
            </button>
          ))}
        </div>
        <div className="catalog-list" id="templates">
          {shownCategories.map((category) => (
            <section className="catalog-category" key={category.id} style={{ "--category-accent": category.accent } as CSSProperties}>
              <div className="category-heading">
                <span className="category-icon">{category.icon}</span>
                <div><h3>{category.title[lang]}</h3><p>{category.summary[lang]}</p></div>
              </div>
              <div className="template-grid">
                {category.plans.map((plan, index) => (
                  <article className={selectedPlanId === plan.id ? "template-card selected" : "template-card"} key={plan.id}>
                    <div className={`template-art template-art-${index + 1}`} aria-hidden="true">
                      <div className="template-art-window">
                        <div className="template-art-bar"><i /><i /><i /></div>
                        <div className="template-art-content">
                          <span className="template-art-symbol">{plan.symbol}</span>
                          <span className="template-art-line" />
                          <span className="template-art-line short" />
                          <span className="template-art-blocks"><i /><i /><i /></span>
                        </div>
                      </div>
                      <span className="template-index">0{index + 1}</span>
                    </div>
                    <div className="template-card-copy">
                      <div className="template-label">{text.template} · {plan.template[lang]}</div>
                      <h4>{plan.name[lang]}</h4>
                      <p>{plan.summary[lang]}</p>
                      <button className="card-link template-select" onClick={() => { setSelectedPlanId(plan.id); document.getElementById("project-brief")?.scrollIntoView({ behavior: "smooth", block: "center" }); }}>
                        {selectedPlanId === plan.id ? (isFa ? "انتخاب شد" : "Selected") : text.select} <span>↗</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="brief-section" id="project-brief">
        <div className="wrap brief-layout">
          <div className="brief-copy">
            <div className="eyebrow">{isFa ? "شروع یک گفت‌وگوی روشن" : "START WITH A CLEAR BRIEF"}</div>
            <h2>{text.requestTitle}</h2>
            <p>{text.requestHint}</p>
            <div className="selected-service">
              <span className="selected-service-icon">{selectedPlan?.category.icon ?? "✧"}</span>
              <div><small>{text.selected}</small><strong>{selectedPlan ? `${selectedPlan.category.title[lang]} · ${selectedPlan.plan.name[lang]}` : text.noSelection}</strong></div>
            </div>
            {selectedPlan && <div className="deliverable-note"><span>✦</span><div><small>{text.deliverable}</small><strong>{selectedPlan.plan.template[lang]}</strong></div></div>}
          </div>
          <form className="brief-form" onSubmit={downloadProjectBrief}>
            <label>{text.goal}<textarea value={goal} onChange={(event) => setGoal(event.target.value)} placeholder={text.goalPlaceholder} required maxLength={1200} /></label>
            <label>{text.timeline}<input value={timeline} onChange={(event) => setTimeline(event.target.value)} placeholder={text.timelinePlaceholder} maxLength={160} /></label>
            <button className="primary-btn form-submit" type="submit" disabled={!selectedPlan}>{text.downloadBrief} <span>↗</span></button>
            <p className="privacy-note">{text.localOnly}</p>
          </form>
        </div>
      </section>

      <section className="payment-notice wrap">
        <div className="payment-mark">◇</div>
        <div><h2>{text.paymentTitle}</h2><p>{text.paymentText}</p></div>
        <span className="payment-status">{isFa ? "پرداخت غیرفعال" : "Payments inactive"}</span>
      </section>

      <section className="process-section" id="process">
        <div className="wrap process-inner">
          <div><div className="eyebrow">{isFa ? "ساده، شفاف، مرحله‌به‌مرحله" : "SIMPLE. CLEAR. STEP BY STEP."}</div><h2>{text.processTitle}</h2><p>{text.processIntro}</p><p className="contract-note">{text.contractNote}</p></div>
          <div className="steps">
            <div className="step"><b>01</b><div><strong>{text.step1Title}</strong><span>{text.step1Text}</span></div></div>
            <div className="step"><b>02</b><div><strong>{text.step2Title}</strong><span>{text.step2Text}</span></div></div>
            <div className="step"><b>03</b><div><strong>{text.step3Title}</strong><span>{text.step3Text}</span></div></div>
          </div>
        </div>
      </section>

      <section className="talent-section wrap" id="talent">
        <div className="section-heading"><div><div className="eyebrow">{text.talentEyebrow}</div><h2>{text.talentTitle}</h2></div><p>{text.talentIntro}</p></div>
        <div className="talent-roles">
          <article className="talent-role"><span>✦</span><h3>{text.designer}</h3><p>{text.designerText}</p></article>
          <article className="talent-role"><span>↗</span><h3>{text.marketer}</h3><p>{text.marketerText}</p></article>
        </div>
        <form className="application-form" onSubmit={downloadApplication}>
          <h3>{text.talentFormTitle}</h3>
          <div className="application-fields">
            <label>{text.personName}<input value={application.name} onChange={(event) => setApplication({ ...application, name: event.target.value })} required maxLength={120} /></label>
            <label>{text.role}<select value={application.role} onChange={(event) => setApplication({ ...application, role: event.target.value })}><option value="designer">{text.designRole}</option><option value="developer">{isFa ? "توسعه‌دهنده" : "Developer"}</option><option value="producer">{text.contentRole}</option><option value="marketer">{text.marketingRole}</option><option value="partner">{text.partnershipRole}</option></select></label>
            <label>{text.contact}<input value={application.contact} onChange={(event) => setApplication({ ...application, contact: event.target.value })} required maxLength={180} /></label>
            <label>{text.portfolio}<input value={application.portfolio} onChange={(event) => setApplication({ ...application, portfolio: event.target.value })} maxLength={240} /></label>
          </div>
          <div className="application-actions"><button className="primary-btn" type="submit">{text.downloadApplication} <span>↗</span></button><p className="privacy-note">{text.applicationLocal}</p></div>
        </form>
        <div className="collaboration-workbench">
          <form className="application-form" onSubmit={downloadOutreachDraft}>
            <h3>{text.outreachTitle}</h3>
            <p className="form-intro">{text.outreachIntro}</p>
            <div className="application-fields">
              <label>{text.recipient}<input value={outreach.recipient} onChange={(event) => setOutreach({ ...outreach, recipient: event.target.value })} required maxLength={160} /></label>
              <label>{text.collaborationType}<select value={outreach.role} onChange={(event) => setOutreach({ ...outreach, role: event.target.value })}><option value="designer">{text.designRole}</option><option value="producer">{text.contentRole}</option><option value="marketer">{text.marketingRole}</option><option value="partner">{text.partnershipRole}</option></select></label>
              <label className="field-wide">{text.fitReason}<textarea value={outreach.fitReason} onChange={(event) => setOutreach({ ...outreach, fitReason: event.target.value })} required maxLength={800} /></label>
              <label className="field-wide">{text.mutualBenefit}<textarea value={outreach.mutualBenefit} onChange={(event) => setOutreach({ ...outreach, mutualBenefit: event.target.value })} required maxLength={800} /></label>
              <label className="field-wide">{text.nextStep}<input value={outreach.nextStep} onChange={(event) => setOutreach({ ...outreach, nextStep: event.target.value })} placeholder={text.nextStepPlaceholder} maxLength={240} /></label>
            </div>
            <div className="application-actions"><button className="primary-btn" type="submit">{text.downloadOutreach} <span>↗</span></button><p className="privacy-note">{text.applicationLocal}</p></div>
          </form>
          <form className="application-form agreement-form" onSubmit={downloadAgreementDraft}>
            <h3>{text.contractTitle}</h3>
            <p className="form-intro">{text.contractIntro}</p>
            <div className="application-fields">
              <label>{text.projectName}<input value={agreement.projectName} onChange={(event) => setAgreement({ ...agreement, projectName: event.target.value })} required maxLength={160} /></label>
              <label>{text.collaboratorName}<input value={agreement.collaborator} onChange={(event) => setAgreement({ ...agreement, collaborator: event.target.value })} required maxLength={160} /></label>
              <label className="field-wide">{text.scope}<textarea value={agreement.scope} onChange={(event) => setAgreement({ ...agreement, scope: event.target.value })} required maxLength={1200} /></label>
              <label className="field-wide">{text.deliverables}<textarea value={agreement.deliverables} onChange={(event) => setAgreement({ ...agreement, deliverables: event.target.value })} maxLength={1000} /></label>
              <label className="field-wide">{text.milestones}<textarea value={agreement.milestones} onChange={(event) => setAgreement({ ...agreement, milestones: event.target.value })} maxLength={1000} /></label>
              <label className="field-wide">{text.compensation}<textarea value={agreement.compensation} onChange={(event) => setAgreement({ ...agreement, compensation: event.target.value })} required maxLength={800} /></label>
              <label className="field-wide">{text.ipTerms}<textarea value={agreement.ipTerms} onChange={(event) => setAgreement({ ...agreement, ipTerms: event.target.value })} maxLength={800} /></label>
              <label>{text.duration}<input value={agreement.duration} onChange={(event) => setAgreement({ ...agreement, duration: event.target.value })} maxLength={240} /></label>
              <label>{text.jurisdiction}<input value={agreement.jurisdiction} onChange={(event) => setAgreement({ ...agreement, jurisdiction: event.target.value })} required maxLength={160} /></label>
            </div>
            <div className="application-actions"><button className="primary-btn" type="submit">{text.draftAgreement} <span>↗</span></button><p className="privacy-note">{text.agreementLocal}</p></div>
          </form>
        </div>
      </section>

      <section className="about-section wrap" id="about">
        <div className="about-orb">✧</div>
        <div><div className="eyebrow">{text.about}</div><h2>{text.aboutTitle}</h2><p>{text.aboutText}</p></div>
      </section>

      <footer className="footer">
        <div className="wrap footer-inner">
          <a className="brand" href="#"><span className="brand-mark">D</span><span>daramadsazha<span className="brand-dot">.</span></span></a>
          <span>© {new Date().getFullYear()} Daramadsazha</span>
          <span>{text.footerNote}</span>
          <a href="/admin" className="admin-link">{isFa ? "ورود مدیر" : "Admin"}</a>
        </div>
      </footer>
    </main>
  );
}
