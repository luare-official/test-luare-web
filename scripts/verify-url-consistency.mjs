#!/usr/bin/env node
// Read-only regression check against the complete static export.
// Do not change index/noindex policy or remove working trailing-slash aliases.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const origin = "https://luare-consulting.com";
const errors = [];
let refs = 0;
let pages = 0;
const check = (value, message) => { if (!value) errors.push(message); };
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "_next" ? [] : walk(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });
}

function checkUrl(raw, page, context, base = origin + "/") {
  if (!raw || /^\s*(?:#|\?)/.test(raw)) return;
  let url;
  try { url = new URL(raw.replaceAll("&amp;", "&"), base); }
  catch { errors.push(page + ": invalid " + context + " URL " + raw); return; }
  if (url.origin !== origin || url.pathname.startsWith("/_next/")) return;
  refs++;
  check(url.pathname === "/" || !url.pathname.endsWith("/"),
    page + ": noncanonical trailing slash in " + context + " " + raw);
}
function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)]
    .map(m => [m[1].toLowerCase(), m[2] ?? m[3]]));
}
function scanJson(value, page) {
  if (typeof value === "string" && (value.startsWith(origin + "/") || value === origin)) {
    checkUrl(value, page, "JSON-LD");
  } else if (Array.isArray(value)) value.forEach(v => scanJson(v, page));
  else if (value && typeof value === "object") Object.values(value).forEach(v => scanJson(v, page));
}

check(existsSync("out/index.html"), "Missing static export");
check(existsSync("out/sitemap.xml"), "Missing sitemap");
if (existsSync("out/sitemap.xml")) {
  const sitemap = readFileSync("out/sitemap.xml", "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  check(locs.length > 0, "Empty sitemap");
  for (const url of locs) checkUrl(url, "sitemap.xml", "loc");
}

if (existsSync("out/index.html")) {
  for (const file of walk("out")) {
    const page = relative("out", file).replaceAll("\\", "/");
    // Next-generated error and not-found documents are not public content pages.
    if (/^(?:404|500|_not-found|_global-error)\.html$/.test(page) || page.startsWith("_not-found/") || page.startsWith("_global-error/")) continue;
    const path = page === "index.html" ? "/" : "/" + page.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
    const base = origin + path;
    const html = readFileSync(file, "utf8");
    // Parse actual markup, not escaped links in hydration JSON or script text.
    const withoutScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    for (const match of withoutScripts.matchAll(/<(?:a|link|meta)\b[^>]*>/gi)) {
      const tag = match[0];
      const attr = attributes(tag);
      if (/^<a\b/i.test(tag)) checkUrl(attr.href, page, "internal link", base);
      else if (/^<link\b/i.test(tag) && (attr.rel === "canonical" || (attr.rel === "alternate" && attr.hreflang))) {
        checkUrl(attr.href, page, attr.rel, base);
      } else if (/^<meta\b/i.test(tag) && attr.property === "og:url") {
        checkUrl(attr.content, page, "og:url", base);
      }
    }
    for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (attributes(match[1]).type !== "application/ld+json") continue;
      try { scanJson(JSON.parse(match[2]), page); }
      catch { errors.push(page + ": invalid JSON-LD"); }
    }
    pages++;
  }
}
check(pages > 0 && refs > 0, "No page references tested");
if (errors.length) {
  for (const error of errors) console.error("FAIL: " + error);
  process.exitCode = 1;
} else {
  console.log("PASS: slashless public URL references across " + pages + " exported HTML documents and " + refs + " same-site references (root exception).");
}
