import type { Metadata } from "next";
import MemberPage from "@/components/members/MemberPage";
export const metadata: Metadata = {
 title: "专家介绍 | Luare Consulting",
 description: "介绍与Luare Consulting协作的专业人士的资历及专业领域，包括财务审计、J-SOX与内部控制、IT控制、海外子公司支持、国际会计、跨境并购及海外法务。",
 alternates: { canonical:"https://luare-consulting.com/zh/members", languages: {ja:"/members",en:"/en/members","zh-CN":"/zh/members"} }
};
export default function MembersPageZh(){return <MemberPage lang="zh" />;}
