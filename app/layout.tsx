import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daramadsazan Space | بازار خدمات دیجیتال",
  description: "بازار خدمات دیجیتال و خلاقیت؛ طراحی وب‌سایت، اپلیکیشن، ربات، مینی‌اپ، بازی، موسیقی، ویدیو، مشاوره، فروشگاه و اتوماسیون.",
  applicationName: "Daramadsazan Space",
  metadataBase: new URL("https://daramadsaza.ing.ng"),
  openGraph: {
    title: "Daramadsazan Space",
    description: "از ایده تا محصول دیجیتال؛ خدمات و همکاری در یک بازارگاه.",
    type: "website",
    locale: "fa_IR"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
