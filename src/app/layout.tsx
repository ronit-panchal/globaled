import type { Metadata } from "next";
import "./globals.css";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "GlobalEd | Study Abroad Guidance",
  description:
    "Premium study abroad consultancy website for counselling, applications, exams, student essentials, and consultation bookings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full overflow-x-clip bg-white pb-24 text-slate-900 lg:pb-0">
        <div className="flex min-h-full flex-col">
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
          <MobileActionBar />
        </div>
      </body>
    </html>
  );
}
