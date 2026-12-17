import HourlyFees from "@/components/HourlyFees";
import { seoAlternates } from "@/lib/seoAlternates";
import type {Metadata} from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FooterEn from "@/components/en/FooterEn";
export const metadata:Metadata={
 title:"Fees | Luare Consulting",
 description:"Individual quotations based on specialist requirements, support team and work hours. Indicative fees.",
 alternates: seoAlternates("/en/pricing")
};
export default function PricingEn(){return <><Navbar solid/><main className="flex-1 bg-white pt-20 text-[#0B3158]" lang="en">
<header className="border-b border-[#CBD5E1] bg-[#EDF5FC]"><div className="mx-auto max-w-[1080px] px-5 pb-12 pt-10 sm:px-10 sm:py-14">
<nav aria-label="Breadcrumb" className="mb-8 flex gap-2 text-xs text-[#475569]"><Link href="/en">Home</Link><span>/</span><span>Fees</span></nav>
<p className="text-xs font-semibold tracking-[.2em] text-[#1766A0]">FEES</p><h1 className="mt-3 text-[clamp(30px,4.4vw,46px)] font-semibold">Fee Information</h1><p className="mt-5 max-w-3xl text-base leading-8 text-[#475569]">We prepare individual quotations based on the specialist requirements, support team and work hours.</p>
</div></header>
<HourlyFees locale="en"/>
 <section id="price-terms" className="mx-auto max-w-[1080px] scroll-mt-28 px-5 py-14 sm:px-10 sm:py-20"><p className="text-xs font-semibold tracking-[.2em] text-[#1766A0]">ENGAGEMENT</p><h2 className="mt-3 text-2xl font-semibold">About Quotations</h2><p className="mt-5 max-w-3xl text-base leading-9 text-[#475569]">We review the purpose, deliverables, target locations and necessary work hours, clarify the support scope, and then prepare an individual proposal. We can discuss an appropriate approach based on your required scope and budget.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/en/contact" className="rounded-md border border-[#9CBDD4] bg-[#EDF5FC] px-5 py-3 text-sm font-semibold">Contact us ↗</Link><Link href="/en/cases" className="rounded-md border border-[#9CBDD4] bg-[#EDF5FC] px-5 py-3 text-sm font-semibold">Case studies ↗</Link></div></section>
</main><FooterEn/></>}
