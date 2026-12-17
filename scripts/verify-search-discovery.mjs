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
  for(const suffix of ["/cases","/cases/case-close","/cases/case-music","/cases/case-jsox","/cases/case-fpa","/cases/case-us-retail-finance"]){
    check(xmlUrls.includes(origin + suffix), "Approved case page missing from sitemap: " + suffix);
  }
  const articleCandidates = []; // Add only with recorded publication approval.
  for (const u of xmlUrls.filter(u => /\/(?:en\/|zh\/)?insights\//.test(u))) {
    check(articleCandidates.some(slug => u === origin + "/insights/" + slug || u === origin + "/zh/insights/" + slug), "Review/unapproved article in sitemap: " + u);
  }
  const groups = [["/","/en","/zh"],["/services","/en/services","/zh/services"],["/services/accounting-management","/en/services/accounting-management","/zh/services/accounting-management"],["/services/finance-ops","/en/services/finance-ops","/zh/services/finance-ops"],["/services/global-finance","/en/services/global-finance","/zh/services/global-finance"],["/services/audit-assurance","/en/services/audit-assurance","/zh/services/audit-assurance"],["/services/ma-finance","/en/services/ma-finance","/zh/services/ma-finance"],["/cases","/en/cases","/zh/cases"],["/cases/case-close","/en/cases/case-close","/zh/cases/case-close"],["/cases/case-music","/en/cases/case-music","/zh/cases/case-music"],["/cases/case-jsox","/en/cases/case-jsox","/zh/cases/case-jsox"],["/cases/case-fpa","/en/cases/case-fpa","/zh/cases/case-fpa"],["/cases/case-us-retail-finance","/en/cases/case-us-retail-finance","/zh/cases/case-us-retail-finance"],["/pricing","/en/pricing","/zh/pricing"],["/insights","/en/insights","/zh/insights"],["/about","/en/about","/zh/about"],["/members","/en/members","/zh/members"],["/contact","/en/contact","/zh/contact"],["/services/internal-control/overview","/en/services/internal-control","/zh/services/internal-control"]];
  const tags = (html, name) => [...html.matchAll(new RegExp("<" + name + "\\b[^>]*>", "gi"))].map(m => Object.fromEntries([...m[0].matchAll(/([\w-]+)="([^"]*)"/g)].map(a=>[a[1].toLowerCase(),a[2]])));
  const readPage = path => { const f = path === "/" ? "out/index.html" : "out" + path + ".html"; check(existsSync(f), "Missing exported route: " + path); return existsSync(f) ? readFileSync(f,"utf8") : ""; };
  for (const u of xmlUrls) {
    const path = u.slice(origin.length); const h = readPage(path); const links = tags(h, "link");
    check(links.filter(t=>t.rel==="canonical").length===1 && links.some(t=>t.rel==="canonical"&&t.href===u), "Canonical mismatch: "+u);
    check(!tags(h,"meta").some(t=>/^(robots|googlebot|bingbot)$/i.test(t.name||"")&&/noindex|nofollow/i.test(t.content||"")), "Index restriction in sitemap: "+u);
    check(/<h1\b/i.test(h)||path==="/about"||path.endsWith("/about"), "No H1 in static HTML: "+u);
  }
  // Require crawlable inbound links for sitemap pages. Existing BPO exception is
  // explicitly deferred (2026-12-11) until its business policy is approved.
  const sitemapPaths = new Set(xmlUrls.map(u => new URL(u).pathname.replace(/\/$/, "") || "/"));
  const inbound = new Map([...sitemapPaths].map(p => [p, new Set()]));
  for (const src of sitemapPaths) {
    for (const a of tags(readPage(src), "a")) {
      if (!a.href || /(?:^|\s)nofollow(?:\s|$)/i.test(a.rel || "")) continue;
      try {
        const u = new URL(a.href.replace(/&amp;/g, "&"), origin + src);
        const target = u.pathname.replace(/\/$/, "") || "/";
        if (u.origin === origin && target !== src && inbound.has(target)) inbound.get(target).add(src);
      } catch { /* Non-URL links cannot establish crawl discovery. */ }
    }
  }
  for (const [target, sources] of inbound) {
    if (target === "/" || target === "/bpo" || target === "/services/internal-control") continue;
    check(sources.size > 0, "Orphan sitemap URL: " + target);
  }
  console.log("NOTE: /bpo existing orphan exception; retain unchanged until BPO business policy approval.");
  console.log("NOTE: /services/internal-control existing orphan legacy LP, retain pending separate route/advertising review.");
  for (const group of groups) for (const path of group) {
    const h = readPage(path); const links = tags(h,"link").filter(t=>t.rel==="alternate"&&t.hreflang);
    const expected = {"x-default":origin+group[0],ja:origin+group[0],en:origin+group[1],"zh-CN":origin+group[2]};
    check(links.length===4 && Object.entries(expected).every(([lang,href])=>links.some(t=>t.hreflang===lang&&t.href===href)), "hreflang mismatch: "+path);
  }
  for(const prefix of ["","/en","/zh"]) for(const slug of ["close-process-early-improvement","japan-subsidiary-finance-setup","overseas-jsox-three-documents"]){
    const path=prefix+"/insights/"+slug; const h=readPage(path);
    check(tags(h,"meta").some(t=>t.name==="robots"&&/noindex/i.test(t.content||"")),"Review noindex lost: "+path);
    check(!xmlUrls.includes(origin+path),"Review article leaked: "+path);
  }
  const ad = readPage("/ads/internal-control");
  check(tags(ad,"meta").some(t=>t.name==="robots"&&/noindex/i.test(t.content||"")) && !xmlUrls.includes(origin+"/ads/internal-control"),"Ad LP index gate lost");
  for (const [path,type] of [["/","Organization"],["/services/internal-control/overview","Service"]]) {
    const h=readPage(path); let parsed=[];
    for(const m of h.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)){try{parsed.push(JSON.parse(m[1]));}catch{check(false,"Invalid JSON-LD: "+path);}}
    check(parsed.some(x=>x["@type"]===type),"Missing JSON-LD "+type+" at "+path);
  }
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

if(errors.length){
  for(const error of errors) console.error("FAIL: " + error);
  process.exitCode = 1;
} else {
  console.log("PASS: public sitemap, approved case indexing, unreviewed blog noindex policy, and J-SOX/BPO canonicals.");
  console.log("NOTE: ad conversion success and live form delivery are NOT tested by this script.");
}
