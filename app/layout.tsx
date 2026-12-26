import type { Metadata } from "next";
import "./globals.css";
import "./catalog.css";
import "./collaboration.css";

export const metadata: Metadata = {
  title: "Daramadsazha — Creative Digital Studio",
  description: "سفارش خدمات دیجیتال، طراحی، توسعه نرم‌افزار، موسیقی و ویدئو در Daramadsazha.",
  applicationName: "Daramadsazha"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
