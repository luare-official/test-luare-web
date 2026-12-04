#!/usr/bin/env node
// Read-only SEO/AIO discovery QA of the statically exported site.
// Does not visit the production website, submit forms, or call third parties.
import { readFileSync, existsSync } from "node:fs";

const requiredPaths = [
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
  "/contact",
  "/pricing",
  "/cases",
  "/insights",
];
const origin = "https://luare-consulting.com";
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const filenameSitemap = "out/sitemap.xml";
const filenameRobots = "out/robots.txt";
check(existsSync(filenameSitemap), "sitemap.xml is missing from static export");
check(existsSync(filenameRobots), "robots.txt is missing from static export");

if(existsSync(filenameSitemap)){
  const sitemap = readFileSync(filenameSitemap, "utf8");
  const xmlUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  for(const path of requiredPaths){
    check(xmlUrls.includes(origin + path), "Missing indexable page from sitemap: " + path);
  }
  check(xmlUrls.length === new Set(xmlUrls).size, "Duplicate URLs in sitemap");
  for(const suffix of ["/cases","/cases/case-close","/cases/case-music","/cases/case-jsox","/cases/case-fpa"]){
    check(xmlUrls.includes(origin + suffix), "Approved case page missing from sitemap: " + suffix);
  }
  check(!xmlUrls.some(u=>u.startsWith(origin + "/insights/")),
    "Review-only article detail URLs must remain out of sitemap");
  check(xmlUrls.every(u=>u.startsWith(origin + "/")),
    "Sitemap contains a URL outside the verified canonical origin");
}

if(existsSync(filenameRobots)){
  const robots = readFileSync(filenameRobots, "utf8");
  check(robots.includes("Sitemap: " + origin + "/sitemap.xml"),
    "robots.txt must advertise the canonical sitemap");
  check(!robots.includes("Disallow: /cases") && !robots.includes("Disallow: /insights"),
    "Review-only URLs need to remain crawlable so their noindex can be read");
}

for (const path of ["/services/internal-control", "/services/internal-control/overview", "/bpo"]){
  const filename = "out" + path + ".html";
  check(existsSync(filename), "Missing priority LP: " + path);
  if(existsSync(filename)){
    const html = readFileSync(filename, "utf8");
    check(html.includes('rel="canonical"') && html.includes(origin + path),
      "Missing correct canonical for priority LP: " + path);
    check(!/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html),
      "Priority LP accidentally marked noindex: " + path);
  }
}

// Homepage-only canonical, reciprocal language alternates, and organization identity.
const homeUrls = { ja: origin + "/", en: origin + "/en", "zh-CN": origin + "/zh", "x-default": origin + "/" };
const routes = { ja: ["out/index.html"], en: ["out/en.html", "out/en/index.html"], "zh-CN": ["out/zh.html", "out/zh/index.html"] };
function attr(tag, name) {
  const match = tag.match(new RegExp("\\s" + name + '=["\']([^"\']+)["\']', "i"));
  return match?.[1];
}
for (const [locale, filenames] of Object.entries(routes)) {
  const file = filenames.find(existsSync);
  check(Boolean(file), "Missing homepage: " + locale);
  if (!file) continue;
  const html = readFileSync(file, "utf8");
  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map(m => m[0]);
  const canonicals = links.filter(tag => attr(tag, "rel") === "canonical");
  check(canonicals.length === 1 && attr(canonicals[0] || "", "href") === homeUrls[locale], "Wrong homepage canonical: " + locale);
  for (const [language, url] of Object.entries(homeUrls)) {
    const alternatives = links.filter(tag => attr(tag, "rel") === "alternate" && attr(tag, "hreflang") === language);
    check(alternatives.length === 1 && attr(alternatives[0] || "", "href") === url, "Wrong homepage alternate: " + locale + " → " + language);
  }
  const jsonLd = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(m => attr(m[1], "type") === "application/ld+json")
    .map(m => { try { return JSON.parse(m[2]); } catch { return null; } });
  check(jsonLd.some(x => x?.["@type"] === "Organization" && x?.["@id"] === origin + "/#organization" && x?.url === origin + "/"), "Organization JSON-LD missing or invalid: " + locale);
}

if(errors.length){
  for(const error of errors) console.error("FAIL: " + error);
  process.exitCode = 1;
} else {
  console.log("PASS: public sitemap, approved case indexing, unreviewed blog noindex policy, and J-SOX/BPO canonicals.");
  console.log("NOTE: ad conversion success and live form delivery are NOT tested by this script.");
}
