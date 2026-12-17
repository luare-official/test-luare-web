import HourlyFees from "@/components/HourlyFees";
import { seoAlternates } from "@/lib/seoAlternates";
import type {Metadata} from "next";
import Link from "next/link";
import ZhPageFrame from "@/components/zh/ZhPageFrame";

export const metadata:Metadata={
 title:"费用说明 | Luare Consulting",
 description:"根据专业要求、服务团队及工时单独报价。提供服务费用参考。",
 alternates: seoAlternates("/zh/pricing")
};
export default function PricingZh(){return <ZhPageFrame label="FEES" title="费用说明" lead="根据业务专业性、服务团队与所需工时分别报价。">
<HourlyFees locale="zh"/>
 <section id="price-terms" className="mx-auto max-w-[1080px] scroll-mt-28 px-5 py-14 sm:px-10 sm:py-20"><p className="text-xs font-semibold tracking-[.2em] text-[#1766A0]">ENGAGEMENT</p><h2 className="mt-3 text-2xl font-semibold">关于报价</h2><p className="mt-5 max-w-3xl text-base leading-9 text-[#475569]">我们会确认项目目标、交付成果、涉及据点及所需工时，在明确服务内容后提供单独方案。可根据所需业务范围和预算商讨支持方式。</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/zh/contact" className="rounded-md border border-[#9CBDD4] bg-[#EDF5FC] px-5 py-3 text-sm font-semibold">联系我们 ↗</Link><Link href="/zh/cases" className="rounded-md border border-[#9CBDD4] bg-[#EDF5FC] px-5 py-3 text-sm font-semibold">查看支持案例 ↗</Link></div></section>
</ZhPageFrame>}
