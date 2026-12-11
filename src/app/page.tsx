import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import { seoAlternates } from "@/lib/seoAlternates";

export const metadata: Metadata = { alternates: seoAlternates("/") };

export default function Home() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://luare-consulting.com/#organization",
    name: "株式会社Luare Consulting",
    alternateName: "Luare Consulting",
    url: "https://luare-consulting.com/",
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} /><HomeClient /></>;
}
