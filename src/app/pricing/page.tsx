import HourlyFees from "@/components/HourlyFees";
import { seoAlternates } from "@/lib/seoAlternates";
import type {Metadata} from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata:Metadata={
 title:"料金のご案内 | Luare Consulting",
 description:"業務の専門性、支援体制、必要工数に応じて個別にお見積りします。報酬目安をご案内します。",
 alternates: seoAlternates("/pricing")
};

export default function PricingPage(){
return <><Navbar solid/>
<main lang="ja" className="flex-1 bg-white pt-20 text-[#0B3158]">
 <header className="border-b border-[#CBD5E1] bg-[#EDF5FC]">
  <div className="mx-auto max-w-[1080px] px-5 pb-12 pt-10 sm:px-10 sm:py-14">
   <nav aria-label="パンくずリスト" className="mb-8 flex gap-2 text-xs text-[#475569]"><Link href="/">ホーム</Link><span>／</span><span>料金</span></nav>
   <p className="text-xs font-semibold tracking-[.2em] text-[#1766A0]">FEES</p>
   <h1 className="mt-3 text-[clamp(30px,4.4vw,46px)] font-semibold">料金のご案内</h1>
   <p className="mt-5 max-w-3xl text-base leading-8 text-[#475569]">業務の専門性、支援体制、必要工数に応じて個別にお見積りします。</p>
  </div>
 </header>
 <HourlyFees locale="ja"/>
 <section id="price-terms" className="scroll-mt-28 mx-auto max-w-[1080px] px-5 py-14 sm:px-10 sm:py-20">
  <p className="text-xs font-semibold tracking-[.2em] text-[#1766A0]">ENGAGEMENT</p>
  <h2 className="mt-3 text-2xl font-semibold">お見積りについて</h2>
  <p className="mt-5 max-w-3xl text-base leading-9 text-[#475569]">プロジェクトの目的、成果物、対象拠点、必要工数を確認し、支援内容を明確にした上で個別にご提案します。必要な業務範囲やご予算に応じて、支援の進め方をご相談いただけます。</p>
  <div className="mt-7 flex flex-wrap gap-3">
   <Link href="/contact" className="rounded-md border border-[#9CBDD4] bg-[#EDF5FC] px-5 py-3 text-sm font-semibold text-[#0B3158] hover:bg-[#E5F1FA]">ご相談はこちら ↗</Link>
   <Link href="/cases" className="rounded-md border border-[#9CBDD4] bg-[#EDF5FC] px-5 py-3 text-sm font-semibold text-[#0B3158] hover:bg-[#E5F1FA]">支援事例を見る ↗</Link>
  </div>
 </section>
</main><Footer/></>;
}
