import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FooterEn from "@/components/en/FooterEn";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Company Profile | Luare Consulting",
  description:
    "Profile and background of Yanqing Lu (USCPA), representative of Luare Consulting. International accounting, internal control and cross-border finance advisory in Japan.",
  alternates: {
    canonical: "https://luare-consulting.com/en/about",
    languages: {
      "x-default": "https://luare-consulting.com/about",
      ja: "https://luare-consulting.com/about",
      en: "https://luare-consulting.com/en/about",
      "zh-CN": "https://luare-consulting.com/zh/about",
    },
  },
};

export default function AboutPageEn() {
  return (
    <>
      <Navbar theme="light" solid={true} />

      <main className="flex-1 pt-20" lang="en">
      <section className="luare-v6-section" id="representative">
        <div className="luare-v6-container">
          <ScrollReveal><p className="luare-v6-eyebrow">REPRESENTATIVE</p></ScrollReveal>
          <div className="luare-v6-rep-grid">
            <ScrollReveal>
              <div className="luare-v6-rep-photo">
                <Image src="/images/Photo.png" alt="Yanqing Lu, Luare Consulting representative" width={900} height={1125} unoptimized />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <div className="luare-v6-rep-copy">
                <p className="luare-v6-label">Luare Consulting Representative</p>
                <h2 className="luare-v6-rep-name">Yanqing Lu</h2>
                <p className="luare-v6-qual">U.S. CPA (Guam)</p>
                <h3 className="mb-3 mt-7 border-b border-[#D4E7F3] pb-2 text-[12px] font-bold text-[#1766A0]">Key areas of expertise</h3>
                <div className="flex flex-wrap gap-2"><span className="max-w-full border border-[#D9EAF4] bg-[#F4FAFE] px-3 py-1.5 text-[12px] leading-[1.7] text-[#1766A0]">{"J-SOX assessments, internal control design & internal audit"}</span><span className="max-w-full border border-[#D9EAF4] bg-[#F4FAFE] px-3 py-1.5 text-[12px] leading-[1.7] text-[#1766A0]">{"Overseas subsidiary management & international accounting"}</span><span className="max-w-full border border-[#D9EAF4] bg-[#F4FAFE] px-3 py-1.5 text-[12px] leading-[1.7] text-[#1766A0]">{"Accounting, finance & management support"}</span><span className="max-w-full border border-[#D9EAF4] bg-[#F4FAFE] px-3 py-1.5 text-[12px] leading-[1.7] text-[#1766A0]">{"Cross-border M&A & financial due diligence"}</span></div>
                <h3 className="mb-3 mt-7 border-b border-[#D4E7F3] pb-2 text-[12px] font-bold text-[#1766A0]">Professional profile</h3>
                <div className="space-y-3"><p className="luare-v6-bio">{"Graduated from the University of South Australia (now part of Adelaide University). He gained global accounting experience at a publicly listed specialty trading company affiliated with the Sumitomo group and the Japanese subsidiary of a U.S. construction equipment manufacturer, working on consolidated financial closing, overseas subsidiary performance management, monthly closing and accounting system implementation support."}</p><p className="luare-v6-bio">{"At KPMG AZSA, he provided accounting advisory services to clients in Europe, the United States and Greater China. He also supported internal control audits, internal control redesign and the enhancement of management control for listed and global companies in Japan and abroad."}</p><p className="luare-v6-bio">{"He subsequently worked in the investment banking division of Mitsubishi UFJ Morgan Stanley Securities, providing cross-border M&A advisory services, primarily on transactions in the hotel and IT industries. At an accounting consulting firm supporting companies expanding into the U.S. market, he handled comprehensive J-SOX support for Japanese companies operating in the United States, cross-border financial due diligence, accounting support and financial statement audits."}</p><p className="luare-v6-bio">{"In 2026, he established Luare Consulting Co., Ltd. He currently supports the accounting and management of companies in Japan and abroad in Japanese, Chinese and English. Specifically, he provides support for implementing various accounting standards (IFRS, Japanese GAAP [J-GAAP], Chinese Accounting Standards [CAS] and Taiwanese accounting standards), internal control support, audit support, and accounting and finance operations support."}</p></div>
                <h3 className="mb-3 mt-7 border-b border-[#D4E7F3] pb-2 text-[12px] font-bold text-[#1766A0]">Career highlights</h3>
                <ol className="ml-1 border-l border-[#D4E7F3] pl-4 text-[13px] leading-[2] text-[#536477]"><li className="relative mb-3 last:mb-0 before:absolute before:-left-[20px] before:top-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#2C9BC9]">{"2015–2018 — Global accounting at a publicly listed Sumitomo-affiliated specialty trading company and a major U.S. manufacturer"}</li><li className="relative mb-3 last:mb-0 before:absolute before:-left-[20px] before:top-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#2C9BC9]">{"2018–2023 — Accounting advisory and internal control support at KPMG AZSA"}</li><li className="relative mb-3 last:mb-0 before:absolute before:-left-[20px] before:top-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#2C9BC9]">{"2023–2025 — Experience in the investment banking division of Mitsubishi UFJ Morgan Stanley Securities and at an accounting consulting firm supporting companies expanding into the U.S. market"}</li><li className="relative mb-3 last:mb-0 before:absolute before:-left-[20px] before:top-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#2C9BC9]">{"2026 — Established Luare Consulting Co., Ltd."}</li></ol>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

        {/* ══════════════════════════════════════════════════════════════
            COMPANY INFORMATION
           ══════════════════════════════════════════════════════════════ */}
        <section className="bg-brand-white py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-6 sm:px-10">
            <div className="flex items-center gap-3 mb-12">
              <div
                className="w-8 h-[1.5px] shrink-0"
                style={{ backgroundColor:"#1766A0" }}
              />
              <h3 className="text-[10px] font-bold uppercase tracking-[0.35em] text-brand-slate/60">
                Company Information
              </h3>
            </div>

            <div className="border-t border-slate-200">
              <dl className="divide-y divide-slate-100">
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">Company Name</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">Luare Consulting Co., Ltd.</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">Registered office</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">3F, Mutsumi Building, 2-10-48 Kitasaiwai,<br />Nishi-ku, Yokohama, Kanagawa 220-0004, Japan</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">Established</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">February 26, 2026</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">Corporate number (Japan)</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">1020001167380</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">Business Description</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">International Accounting & Finance Advisory / Finance Operations / Internal Control</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">Supported Languages</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">Japanese / English / Chinese</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">Representative</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">Yanqing Lu (USCPA)</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">Contact</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0"><Link href="/en/contact" className="underline underline-offset-4 hover:opacity-70">Contact form</Link></dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            CTA BOTTOM BAR
           ══════════════════════════════════════════════════════════════ */}
        <section
          className="border-t h-auto md:h-auto py-16 md:pt-24 md:pb-20"
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.97)",
            borderColor: "rgba(23,102,160,0.15)",
          }}
        >
          <div className="mx-auto max-w-4xl px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-medium text-brand-platinum tracking-wider mb-2">
                Consultation & Inquiries
              </h3>
              <p className="text-xs text-brand-silver/70 tracking-wider">
                We welcome all inquiries regarding global finance.
              </p>
            </div>
            <Link
              href="/en/contact"
              className="inline-flex items-center justify-center border px-8 py-3 text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-300"
              style={{
                borderColor:"#1766A0",
                color:"#1766A0",
              }}
            >
              Contact Us →
            </Link>
          </div>
        </section>
      </main>

      <FooterEn />
    </>
  );
}
