import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import OrganizationJsonLd from "@/components/OrganizationJsonLd";
import { homeAlternates } from "@/lib/homeSeo";

export const metadata: Metadata = {
  alternates: homeAlternates("ja"),
};

export default function HomePage() {
  return (
    <>
      <OrganizationJsonLd />
      <HomeClient />
    </>
  );
}
