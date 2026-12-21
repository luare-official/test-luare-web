import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { zhArticles } from "@/lib/zhSite";
import { canonicalPageUrl } from "@/lib/siteUrls";

// Required for Next.js static export (GitHub Pages).
export const dynamic = "force-static";

/**
 * Only include currently public, indexable pages.
 *
 * Reviewed /cases pages are public; unreviewed /insights/[slug] drafts
 * remain omitted while their review/noindex gates are in place.
 * Do not add draft URLs or invented lastModified timestamps.
 */
const publicPaths = [
  "/",
  "/services",
  "/services/internal-control",
  "/services/internal-control/overview",
  "/bpo",
  "/services/accounting-management",
  "/services/finance-ops",
  "/services/global-finance",
  "/services/audit-assurance",
  "/services/ma-finance",
  "/for-audit-firms",
  "/about",
  "/members",
  "/contact",
  "/pricing",
  "/cases",
  "/cases/case-close",
  "/cases/case-music",
  "/cases/case-jsox",
  "/cases/case-fpa",
  "/cases/case-us-retail-finance",
  "/insights",
  "/privacy",
  "/en",
  "/en/services",
  "/en/services/internal-control",
  "/en/services/accounting-management",
  "/en/services/finance-ops",
  "/en/services/global-finance",
  "/en/services/audit-assurance",
  "/en/services/ma-finance",
  "/en/cases",
  "/en/cases/case-close",
  "/en/cases/case-music",
  "/en/cases/case-jsox",
  "/en/cases/case-fpa",
  "/en/cases/case-us-retail-finance",
  "/en/pricing",
  "/en/insights",
  "/en/about",
  "/en/members",
  "/en/contact",
  "/zh",
  "/zh/about",
  "/zh/members",
  "/zh/contact",
  "/zh/services",
  "/zh/services/internal-control",
  "/zh/services/accounting-management",
  "/zh/services/finance-ops",
  "/zh/services/global-finance",
  "/zh/services/audit-assurance",
  "/zh/services/ma-finance",
  "/zh/pricing",
  "/zh/cases",
  "/zh/cases/case-close",
  "/zh/cases/case-music",
  "/zh/cases/case-jsox",
  "/zh/cases/case-fpa",
  "/zh/cases/case-us-retail-finance",
  "/zh/insights",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  // Explicitly scope additions to existing public article candidates; both review gates must permit indexing.
  // No explicit per-article publication approval has been located.
  const approvedArticleSlugs: string[] = [];
  const jp = getAllPosts().filter(p => !p.review && approvedArticleSlugs.includes(p.slug));
  const zh = zhArticles.filter(p => !p.review && approvedArticleSlugs.includes(p.slug));
  const paths = [...publicPaths, ...jp.map(p => "/insights/" + p.slug), ...zh.map(p => "/zh/insights/" + p.slug)];
  return paths.map((path) => ({
    url: canonicalPageUrl(path),
  }));
}
