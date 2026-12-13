import { seoAlternates } from "@/lib/seoAlternates";
import type {Metadata} from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FooterEn from "@/components/en/FooterEn";
import {enInsights} from "@/lib/enSite";
export const metadata:Metadata={title:"Insights | Luare Consulting",description:"Finance, J-SOX and Japan subsidiary insights from Luare Consulting.",alternates: seoAlternates("/en/insights")};
export default function InsightsEn(){return <><Navbar solid/><main lang="en" className="flex-1 bg-white pt-20">
<section className="border-b border-[#CBD5E1] bg-[#EDF5FC]"><div className="mx-auto max-w-[1140px] px-5 py-12 sm:px-10 sm:py-16"><nav aria-label="Breadcrumb" className="mb-9 flex gap-2 text-xs text-[#475569]"><Link href="/en">Home</Link><span>/</span><span>Insights</span></nav><p className="text-xs font-semibold tracking-widest text-[#1766A0]">INSIGHTS</p><h1 className="mt-3 text-[clamp(30px,4vw,44px)] font-semibold text-[#0B3158]">Insights &amp; Articles</h1><p className="mt-5 max-w-3xl text-sm leading-8 text-[#475569]">Perspectives on finance operations, J-SOX and reporting for Japan entities and global businesses.</p></div></section>
<section className="mx-auto max-w-[1140px] px-5 py-12 sm:px-10"><div className="grid gap-5 md:grid-cols-3">{enInsights.map(a=><Link href={"/en/insights/"+a.slug} key={a.slug} className="group block rounded-lg border border-[#CBD5E1] bg-white p-6 hover:bg-[#EDF5FC]"><p className="text-xs font-semibold text-[#1766A0]">{a.category}</p><h2 className="mt-4 text-lg font-semibold leading-8 text-[#0B3158]">{a.title}</h2><p className="mt-3 text-sm leading-7 text-[#475569]">{a.excerpt}</p><p className="mt-6 text-sm font-semibold text-[#0B3158]">Read summary ↗</p></Link>)}</div><p className="mt-6 text-xs text-[#475569]">Summaries are provided in English. Complete articles may be available in Japanese.</p></section>
</main><FooterEn/></>}