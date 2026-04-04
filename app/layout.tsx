import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { seo } from "@/lib/site-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: seo.homeTitle,
  description: seo.homeDescription,
  applicationName: seo.siteName,
  keywords: ["个人网站", "中文作品集", "产品设计", "求职作品站"],
  openGraph: {
    title: seo.homeTitle,
    description: seo.homeDescription,
    siteName: seo.siteName,
    locale: "zh_CN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="min-h-screen bg-[var(--neo-bg)] text-black">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
