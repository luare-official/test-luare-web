import type { Metadata } from "next";
import MemberPage from "@/components/members/MemberPage";
export const metadata: Metadata = {
 title: "専門家紹介 | Luare Consulting",
 description: "Luare Consultingと協業する公認会計士・税理士・米国公認会計士・弁護士等の専門家をご紹介。会計監査、J-SOX・内部統制、IT統制、海外子会社支援、国際会計、M&A・海外法務の専門領域と経歴。",
 alternates: { canonical:"https://luare-consulting.com/members", languages: {ja:"/members",en:"/en/members","zh-CN":"/zh/members"} }
};
export default function MembersPage(){return <MemberPage lang="ja" />;}
