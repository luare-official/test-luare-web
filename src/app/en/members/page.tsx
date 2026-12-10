import type { Metadata } from "next";
import MemberPage from "@/components/members/MemberPage";
export const metadata: Metadata = {
 title: "Our Experts | Luare Consulting",
 description: "Meet professionals collaborating with Luare Consulting: financial audit, J-SOX and internal controls, IT controls, overseas subsidiary support, international accounting, M&A and cross-border law.",
 alternates: { canonical:"https://luare-consulting.com/en/members", languages: {ja:"/members",en:"/en/members","zh-CN":"/zh/members"} }
};
export default function MembersPageEn(){return <MemberPage lang="en" />;}
