import { seoAlternates } from "@/lib/seoAlternates";
import type { Metadata } from "next";
import MemberPage from "@/components/members/MemberPage";
export const metadata: Metadata = {
 title: "Our Experts | Luare Consulting",
 description: "Meet professionals collaborating with Luare Consulting: financial audit, J-SOX and internal controls, IT controls, overseas subsidiary support, international accounting, M&A and cross-border law.",
 alternates: seoAlternates("/en/members")
};
export default function MembersPageEn(){return <MemberPage lang="en" />;}
