import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ScrollReveal from "@/components/ScrollReveal";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "会社概要 | Luare Consulting",
  description:
    "Luare Consulting 代表取締役 陸 沿青（USCPA）の経歴。KPMG、三菱UFJモルガン・スタンレー証券等を経て、AIエージェントと専門家チームによる次世代型AI経理BPOを提供。",
  alternates: {
    canonical: "https://luare-consulting.com/about",
    languages: {
      "x-default": "https://luare-consulting.com/about",
      ja: "https://luare-consulting.com/about",
      en: "https://luare-consulting.com/en/about",
      "zh-CN": "https://luare-consulting.com/zh/about",
    },
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar theme="light" solid={true} />

      <main className="flex-1 pt-20">
      <section className="luare-v6-section" id="representative">
        <div className="luare-v6-container">
          <ScrollReveal><p className="luare-v6-eyebrow">REPRESENTATIVE</p></ScrollReveal>
          <div className="luare-v6-rep-grid">
            <ScrollReveal>
              <div className="luare-v6-rep-photo">
                <Image src="/images/Photo.png" alt="Luare Consulting 代表 陸 沿青" width={900} height={1125} unoptimized />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <div className="luare-v6-rep-copy">
                <p className="luare-v6-label">Luare Consulting 代表</p>
                <h2 className="luare-v6-rep-name"><ruby>陸 沿青<rt className="text-xs font-normal tracking-normal">りく えんせい</rt></ruby></h2>
                <p className="luare-v6-qual">米国公認会計士（USCPA、グアム）</p>
                <h3 className="mb-3 mt-7 border-b border-[#D4E7F3] pb-2 text-[12px] font-bold text-[#1766A0]">主な専門領域</h3>
                <div className="flex flex-wrap gap-2"><span className="max-w-full border border-[#D9EAF4] bg-[#F4FAFE] px-3 py-1.5 text-[12px] leading-[1.7] text-[#1766A0]">{"J-SOX評価・内部統制構築・内部監査"}</span><span className="max-w-full border border-[#D9EAF4] bg-[#F4FAFE] px-3 py-1.5 text-[12px] leading-[1.7] text-[#1766A0]">{"海外子会社管理・国際会計"}</span><span className="max-w-full border border-[#D9EAF4] bg-[#F4FAFE] px-3 py-1.5 text-[12px] leading-[1.7] text-[#1766A0]">{"経理財務・経営管理支援"}</span><span className="max-w-full border border-[#D9EAF4] bg-[#F4FAFE] px-3 py-1.5 text-[12px] leading-[1.7] text-[#1766A0]">{"クロスボーダーM&A・財務デューデリジェンス"}</span></div>
                <h3 className="mb-3 mt-7 border-b border-[#D4E7F3] pb-2 text-[12px] font-bold text-[#1766A0]">プロフィール</h3>
                <div className="space-y-3"><p className="luare-v6-bio">{"南オーストラリア大学（現アデレード大学）卒。住友系の上場専門商社および米国系建設機械メーカーの日本法人にて、連結決算、海外子会社の業績管理、月次決算、会計システム導入支援などのグローバル経理実務に従事。"}</p><p className="luare-v6-bio">{"KPMGあずさ監査法人では、欧米および中華圏のクライアントに対し、会計アドバイザリーサービスを提供。国内外の上場企業やグローバル企業に対する内部統制監査支援、内部統制の再構築、経営管理の高度化にも従事。"}</p><p className="luare-v6-bio">{"その後、三菱UFJモルガン・スタンレー証券の投資銀行部門にて、クロスボーダーM&Aアドバイザリー業務に従事し、主にホテル業界およびIT業界の案件に携わる。米国進出企業を支援する会計コンサルティング会社では、在米日系企業向けのJ-SOX支援全般、クロスボーダー財務デューデリジェンス、経理支援、財務諸表監査などを担当。"}</p><p className="luare-v6-bio">{"2026年に株式会社Luare Consultingを設立。現在は、国内外の企業の会計および経営管理を、日本語・中国語・英語の3言語で支援している。具体的には、各種会計基準（IFRS、日本基準〔J-GAAP〕、中国基準〔CAS〕、台湾基準）の導入支援、内部統制支援、監査支援、経理財務に関わる業務支援を行っている。"}</p></div>
                <h3 className="mb-3 mt-7 border-b border-[#D4E7F3] pb-2 text-[12px] font-bold text-[#1766A0]">主な経歴</h3>
                <ol className="ml-1 border-l border-[#D4E7F3] pl-4 text-[13px] leading-[2] text-[#536477]"><li className="relative mb-3 last:mb-0 before:absolute before:-left-[20px] before:top-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#2C9BC9]">{"2015～2018年 住友系上場専門商社・米国系大手製造企業にてグローバル経理実務に従事"}</li><li className="relative mb-3 last:mb-0 before:absolute before:-left-[20px] before:top-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#2C9BC9]">{"2018～2023年 KPMGあずさ監査法人にて会計アドバイザリー・内部統制支援に従事"}</li><li className="relative mb-3 last:mb-0 before:absolute before:-left-[20px] before:top-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#2C9BC9]">{"2023～2025年 三菱UFJモルガン・スタンレー証券の投資銀行部門および米国進出企業を支援する会計コンサルティング会社にて経験を積む"}</li><li className="relative mb-3 last:mb-0 before:absolute before:-left-[20px] before:top-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#2C9BC9]">{"2026年 株式会社Luare Consultingを設立"}</li></ol>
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
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">会社名</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">株式会社Luare Consulting</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">本店所在地</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">〒220-0004<br />神奈川県横浜市西区北幸二丁目10番48号 むつみビル3階</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">設立年月日</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">2026年2月26日</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">法人番号</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">1020001167380</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">事業内容</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">Accounting & Finance BPO / 会計コンサルティングサービス</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">対応言語</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">日本語 / 英語 / 中国語</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">代表</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">陸 沿青 (USCPA)</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">お問い合わせ</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0"><Link href="/contact" className="underline underline-offset-4 hover:opacity-70">お問い合わせフォーム</Link></dd>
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
                ご相談・お問い合わせ
              </h3>
              <p className="text-xs text-brand-silver/70 tracking-wider">
                グローバル財務に関するあらゆるご相談を承ります。
              </p>
            </div>
            <Link
              href="/contact"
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

      <Footer />
    </>
  );
}
