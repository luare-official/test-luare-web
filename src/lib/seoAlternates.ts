// Explicit equivalent routes only. Do not infer translations from URL prefixes.
import { canonicalPagePath, canonicalPageUrl } from "@/lib/siteUrls";
export const alternateGroups = [
  [
    "/",
    "/en",
    "/zh"
  ],
  [
    "/services",
    "/en/services",
    "/zh/services"
  ],
  [
    "/services/accounting-management",
    "/en/services/accounting-management",
    "/zh/services/accounting-management"
  ],
  [
    "/services/finance-ops",
    "/en/services/finance-ops",
    "/zh/services/finance-ops"
  ],
  [
    "/services/global-finance",
    "/en/services/global-finance",
    "/zh/services/global-finance"
  ],
  [
    "/services/audit-assurance",
    "/en/services/audit-assurance",
    "/zh/services/audit-assurance"
  ],
  [
    "/services/ma-finance",
    "/en/services/ma-finance",
    "/zh/services/ma-finance"
  ],
  [
    "/cases",
    "/en/cases",
    "/zh/cases"
  ],
  [
    "/cases/case-close",
    "/en/cases/case-close",
    "/zh/cases/case-close"
  ],
  [
    "/cases/case-music",
    "/en/cases/case-music",
    "/zh/cases/case-music"
  ],
  [
    "/cases/case-jsox",
    "/en/cases/case-jsox",
    "/zh/cases/case-jsox"
  ],
  [
    "/cases/case-fpa",
    "/en/cases/case-fpa",
    "/zh/cases/case-fpa"
  ],
  [
    "/cases/case-us-retail-finance",
    "/en/cases/case-us-retail-finance",
    "/zh/cases/case-us-retail-finance"
  ],
  [
    "/pricing",
    "/en/pricing",
    "/zh/pricing"
  ],
  [
    "/insights",
    "/en/insights",
    "/zh/insights"
  ],
  [
    "/about",
    "/en/about",
    "/zh/about"
  ],
  [
    "/members",
    "/en/members",
    "/zh/members"
  ],
  [
    "/contact",
    "/en/contact",
    "/zh/contact"
  ],
  [
    "/services/internal-control/overview",
    "/en/services/internal-control",
    "/zh/services/internal-control"
  ]
] as const;
export function seoAlternates(path: string) {
  const normalizedPath = canonicalPagePath(path);
  const group = alternateGroups.find(paths => paths.some(p => p === normalizedPath));
  const canonical = canonicalPageUrl(normalizedPath);
  if (!group) return { canonical };
  return { canonical, languages: { "x-default": canonicalPageUrl(group[0]), ja: canonicalPageUrl(group[0]), en: canonicalPageUrl(group[1]), "zh-CN": canonicalPageUrl(group[2]) } };
}
