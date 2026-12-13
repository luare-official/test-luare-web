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
    legalName: "株式会社Luare Consulting",
    foundingDate: "2026-02-26",
    identifier: { "@type": "PropertyValue", propertyID: "JP Corporate Number", value: "1020001167380" },
    address: { "@type": "PostalAddress", postalCode: "220-0004", addressRegion: "神奈川県", addressLocality: "横浜市西区", streetAddress: "北幸二丁目10番48号 むつみビル3階", addressCountry: "JP" },
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} /><HomeClient /></>;
}
