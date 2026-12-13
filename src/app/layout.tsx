import type { Metadata } from "next";
import "./globals.css";
import "./mobile-overrides.css";

export const metadata: Metadata = {
  title: "Luare Consulting | 外資系・グローバル企業の会計・財務支援",
  description: "IFRS / US-GAAP、海外親会社向けレポーティング、監査・税務、M&A・Valuationなど、外資系・グローバル企業の複雑な会計・財務課題を支援します。",
  keywords: ["外資系企業", "グローバル企業", "IFRS", "US-GAAP", "監査", "国際税務", "M&A", "Valuation", "HQ Reporting", "USCPA", "Luare Consulting"],
  verification: { google: "9el0Y1SZihQN2-jq1RRNgA9IYm96uNMSDtJOmfxSJAk" },
};

import ScrollToTop from "@/components/ScrollToTop";
import FreeConsultationRail from "@/components/FreeConsultationRail";
import Script from "next/script";
import AnalyticsClicks from "@/components/AnalyticsClicks";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" suppressHydrationWarning className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap" />
      </head>
      <body className="min-h-full flex flex-col bg-brand-white text-brand-charcoal font-sans selection:bg-brand-navy selection:text-white">
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-39MBNBLCY1" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {"window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-39MBNBLCY1');"}
        </Script>
        <AnalyticsClicks />
        {children}
        <FreeConsultationRail />
        <ScrollToTop />
      </body>
    </html>
  );
}
