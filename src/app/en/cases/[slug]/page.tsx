import { seoAlternates } from "@/lib/seoAlternates";
import RetailFinanceDiagram from "@/components/cases/RetailFinanceDiagram";
import {retailFinanceCase} from "@/lib/retailFinanceCase";
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FooterEn from "@/components/en/FooterEn";
import styles from "@/components/cases/R5CaseLayout.module.css";
import {r5Cases} from "@/lib/r5Cases";
import {enCases} from "@/lib/enSite";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return r5Cases.map(c=>({slug:c.id}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const slug=(await params).slug;const c=enCases[slug];return c?{title:c.title+" | Luare Consulting",description:c.impact,alternates: seoAlternates("/en/cases/" + slug)}:{title:"Case not found"};}
export default async function CaseEn({params}:Props){const slug=(await params).slug;const x=enCases[slug];const source=r5Cases.find(c=>c.id===slug);if(!x||!source)notFound();return <><Navbar solid/><main className={styles.page+" flex-1 pt-20"+(slug==="case-us-retail-finance"?" "+styles.retailPage:"")} lang="en">
<div className={styles.hero}><div className={styles.shell}><nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/en">Home</Link><span>/</span><Link href="/en/cases">Case Studies</Link><span>/</span><span>{x.title}</span></nav><p className={styles.eyebrow}>{"CASE STUDIES"}</p><h1>{x.title}</h1><p>{x.impact}</p></div></div>
<section className={styles.section}><div className={styles.shell}><div className={styles.sectionTop}><div><p className={styles.eyebrow}>OVERVIEW</p><h2>Project overview</h2></div></div><div className={styles.caseSummary}><div><span className={styles.badgebg}>{x.type}</span><h2>{x.industry}</h2><p>{x.intro}</p></div><aside className={styles.statPanel}><small>Focus</small><strong>{x.type}</strong><p>{slug==="case-us-retail-finance"?retailFinanceCase.en.objective:x.impact}</p></aside></div></div></section>
<section className={styles.section+" "+styles.alt}><div className={styles.shell}><div className={styles.sectionTop}><div><p className={styles.eyebrow}>CHALLENGES</p><h2>Issues addressed</h2></div></div><ul className={styles.detailList}>{x.issues.map(a=><li key={a}>{a}</li>)}</ul>{slug==="case-us-retail-finance"&&<RetailFinanceDiagram locale="en"/>}</div></section>
<section className={styles.section}><div className={styles.shell}><div className={styles.sectionTop}><div><p className={styles.eyebrow}>OUR SUPPORT</p><h2>How Luare supports the work</h2></div></div><ul className={styles.detailList}>{x.actions.map(a=><li key={a}>{a}</li>)}</ul></div></section>
<section className={styles.section}><div className={styles.shell}><h2 className="text-2xl font-semibold">Related services</h2><div className={styles.related}>{slug==="case-us-retail-finance"?<><Link href="/en/services/accounting-management">Accounting, Closing &amp; Management Reporting</Link><Link href="/en/services/internal-control">Internal Control, J-SOX &amp; Internal Audit</Link><Link href="/en/services/global-finance">Japan Market Entry &amp; Cross-Border Finance</Link></>:<Link href="/en/services">Service overview</Link>}<Link href="/en/pricing">Indicative fees</Link><Link href="/en/contact">Contact</Link></div></div></section>
<section className={styles.closing}><h2>Discuss a similar challenge</h2><p>We'll help identify the appropriate work scope and next steps.</p><Link href="/en/contact" className={styles.closingLink}>Contact us</Link></section></main><FooterEn/></>}