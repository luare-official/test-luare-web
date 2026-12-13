import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ScrollReveal from "@/components/ScrollReveal";
import FooterZh from "@/components/zh/FooterZh";

export const metadata: Metadata = {
  title: "公司简介 | Luare Consulting",
  description:
    "Luare Consulting代表董事陆沿青的履历及专业背景。曾任职于毕马威（KPMG）、三菱UFJ摩根士丹利证券等机构，熟悉国际财务、内部控制与跨国业务。",
  alternates: {
    canonical: "https://luare-consulting.com/zh/about",
    languages: {
      "x-default": "https://luare-consulting.com/about",
      ja: "https://luare-consulting.com/about",
      en: "https://luare-consulting.com/en/about",
      "zh-CN": "https://luare-consulting.com/zh/about",
    },
  },
};

export default function AboutPageZh() {
  return (
    <>
      <Navbar theme="light" solid={true} />

      <main className="flex-1 pt-20" lang="zh-CN">
      <section className="luare-v6-section" id="representative">
        <div className="luare-v6-container">
          <ScrollReveal><p className="luare-v6-eyebrow">代表简介</p></ScrollReveal>
          <div className="luare-v6-rep-grid">
            <ScrollReveal>
              <div className="luare-v6-rep-photo">
                <Image src="/images/Photo.png" alt="Luare Consulting 代表 陆沿青" width={900} height={1125} unoptimized />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <div className="luare-v6-rep-copy">
                <p className="luare-v6-label">Luare Consulting 代表董事</p>
                <h2 className="luare-v6-rep-name">陆 沿青</h2>
                <p className="luare-v6-qual">美国注册会计师（关岛）</p>
                <h3 className="mb-3 mt-7 border-b border-[#D4E7F3] pb-2 text-[12px] font-bold text-[#1766A0]">主要专业领域</h3>
                <div className="flex flex-wrap gap-2"><span className="max-w-full border border-[#D9EAF4] bg-[#F4FAFE] px-3 py-1.5 text-[12px] leading-[1.7] text-[#1766A0]">{"J-SOX评价、内部控制建设与内部审计"}</span><span className="max-w-full border border-[#D9EAF4] bg-[#F4FAFE] px-3 py-1.5 text-[12px] leading-[1.7] text-[#1766A0]">{"海外子公司管理与国际会计"}</span><span className="max-w-full border border-[#D9EAF4] bg-[#F4FAFE] px-3 py-1.5 text-[12px] leading-[1.7] text-[#1766A0]">{"财务会计与经营管理支持"}</span><span className="max-w-full border border-[#D9EAF4] bg-[#F4FAFE] px-3 py-1.5 text-[12px] leading-[1.7] text-[#1766A0]">{"跨境并购与财务尽职调查"}</span></div>
                <h3 className="mb-3 mt-7 border-b border-[#D4E7F3] pb-2 text-[12px] font-bold text-[#1766A0]">个人简介</h3>
                <div className="space-y-3"><p className="luare-v6-bio">{"毕业于南澳大利亚大学（现阿德莱德大学）。曾在住友系上市专业商社及美国工程机械制造商的日本法人从事国际财务会计实务，包括合并决算、海外子公司业绩管理、月度决算及会计系统导入支持等。"}</p><p className="luare-v6-bio">{"在毕马威KPMG AZSA审计法人，为欧美及大中华区客户提供会计咨询服务。同时，为日本国内外上市企业及全球化企业提供内部控制审计支持、内部控制重构及经营管理体系优化等服务。"}</p><p className="luare-v6-bio">{"随后在三菱UFJ摩根士丹利证券投资银行部从事跨境并购咨询业务，主要参与酒店行业及IT行业的项目。在为赴美拓展业务的企业提供支持的会计咨询公司，负责为在美日资企业提供全面的J-SOX支持、跨境财务尽职调查、会计实务支持及财务报表审计等服务。"}</p><p className="luare-v6-bio">{"2026年创立Luare Consulting株式会社。目前以日语、中文及英语三种语言，为日本国内外企业提供会计及经营管理支持。具体包括各类会计准则（国际财务报告准则〔IFRS〕、日本会计准则〔J-GAAP〕、中国企业会计准则〔CAS〕、台湾会计准则）的导入支持、内部控制支持、审计支持及财务会计相关业务支持。"}</p></div>
                <h3 className="mb-3 mt-7 border-b border-[#D4E7F3] pb-2 text-[12px] font-bold text-[#1766A0]">主要经历</h3>
                <ol className="ml-1 border-l border-[#D4E7F3] pl-4 text-[13px] leading-[2] text-[#536477]"><li className="relative mb-3 last:mb-0 before:absolute before:-left-[20px] before:top-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#2C9BC9]">{"2015～2018年 在住友系上市专业商社及美国大型制造企业从事国际财务会计实务"}</li><li className="relative mb-3 last:mb-0 before:absolute before:-left-[20px] before:top-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#2C9BC9]">{"2018～2023年 在毕马威KPMG AZSA审计法人从事会计咨询及内部控制支持"}</li><li className="relative mb-3 last:mb-0 before:absolute before:-left-[20px] before:top-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#2C9BC9]">{"2023～2025年 在三菱UFJ摩根士丹利证券投资银行部及为赴美拓展业务的企业提供支持的会计咨询公司积累专业经验"}</li><li className="relative mb-3 last:mb-0 before:absolute before:-left-[20px] before:top-[10px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#2C9BC9]">{"2026年 创立Luare Consulting株式会社"}</li></ol>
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
                style={{ backgroundColor: "#1766A0" }}
              />
              <h3 className="text-[10px] font-bold uppercase tracking-[0.35em] text-brand-slate/60">
                公司信息
              </h3>
            </div>

            <div className="border-t border-slate-200">
              <dl className="divide-y divide-slate-100">
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">公司名称</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">株式会社Luare Consulting</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">注册地址</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">〒220-0004<br />日本神奈川县横滨市西区北幸二丁目10番48号 Mutsumi大楼3层</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">成立日期</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">2026年2月26日</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">法人编号（日本）</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">1020001167380</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">业务内容</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">会计与财务BPO / 会计咨询服务</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">服务语言</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">日语 / 英语 / 中文</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">公司代表</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0">陆 沿青 (USCPA)</dd>
                </div>
                <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-slate/70">联系我们</dt>
                  <dd className="mt-1 text-sm font-medium text-brand-charcoal sm:col-span-2 sm:mt-0"><Link href="/zh/contact" className="underline underline-offset-4 hover:opacity-70">联系表单</Link></dd>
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
            borderColor: "rgba(23,102,160, 0.15)",
          }}
        >
          <div className="mx-auto max-w-4xl px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-medium text-brand-platinum tracking-wider mb-2">
                咨询与联系
              </h3>
              <p className="text-xs text-brand-silver/70 tracking-wider">
                欢迎随时就全球财务相关事宜进行咨询。
              </p>
            </div>
            <Link
              href="/zh/contact"
              className="inline-flex items-center justify-center border px-8 py-3 text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-300"
              style={{
                borderColor: "#1766A0",
                color: "#1766A0",
              }}
            >
              联系我们 →
            </Link>
          </div>
        </section>
      </main>

      <FooterZh />
    </>
  );
}
