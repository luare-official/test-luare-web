import { seoAlternates } from "@/lib/seoAlternates";
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import Link from "next/link";
import ZhPageFrame from "@/components/zh/ZhPageFrame";
import {zhServices} from "@/lib/zhSite";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return zhServices.filter(s=>s.slug!=="ma-finance").map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const slug=(await params).slug;const s=zhServices.find(x=>x.slug===slug);return s?{title:s.title+" | Luare Consulting",description:s.lead,alternates: seoAlternates("/zh/services/" + slug)}:{title:"未找到服务"};}
export default async function ZhServiceDetail({params}:Props){
const slug=(await params).slug;const s=zhServices.find(x=>x.slug===slug);if(!s)notFound();
return <ZhPageFrame label="SERVICES" title={s.title} lead={s.lead} parent={{title:"专业服务",href:"/zh/services"}}>
<section className="mx-auto max-w-[1140px] px-5 py-12 sm:px-10 sm:py-16">
<p className="text-xs font-bold tracking-[.15em] text-[#1766A0]">SCOPE</p><h2 className="mt-3 text-2xl font-semibold">主要支持内容</h2>
<div className="mt-8 grid gap-4 md:grid-cols-2">{s.items.map((item,i)=>slug==="accounting-management" && i===4 ? {title:"会计咨询与会计准则转换支持",description:"我们协助企业梳理会计处理问题，支持财务报表在不同会计准则之间双向转换，并按目标准则重分类报表项目。涵盖国际财务报告准则（IFRS）、日本会计准则（J-GAAP）、中国企业会计准则（CAS）及台湾会计准则（含台湾认可的 IFRS，即 T-IFRS）等。"} : item).map((x,i)=><article id={"scope-"+(i+1)} key={x.title} className="scroll-mt-28 rounded-lg border border-[#CBD5E1] bg-white p-6">
<span className="text-xs font-semibold text-[#1766A0]">{String(i+1).padStart(2,"0")}</span><h3 className="mt-3 text-base font-semibold leading-7">{x.title}</h3>
<p className="mt-3 text-sm leading-8 text-[#475569]">{x.description}</p></article>)}</div>
</section>
<section className="bg-[#EDF5FC] px-5 py-14"><div className="mx-auto max-w-[1140px] sm:px-5">
<h2 className="text-xl font-semibold">相关信息</h2><div className="mt-5 flex flex-wrap gap-3">
<Link href="/zh/cases" className="rounded border border-[#CBD5E1] bg-white px-5 py-3 text-sm">支持案例 ↗</Link>
<Link href="/zh/pricing" className="rounded border border-[#CBD5E1] bg-white px-5 py-3 text-sm">费用说明 ↗</Link>
<Link href="/zh/contact" className="rounded border border-[#CBD5E1] bg-white px-5 py-3 text-sm">联系我们 ↗</Link>
</div></div></section></ZhPageFrame>;
}