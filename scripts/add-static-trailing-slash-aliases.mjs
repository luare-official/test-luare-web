#!/usr/bin/env node
// Preserve existing flat static routes and SEO canonicals while serving trailing-slash URLs.
// GitHub Pages serves a directory URL from index.html; Next export defaults to route.html.
import { existsSync, readdirSync, readFileSync, mkdirSync, copyFileSync } from "node:fs";
import { join, dirname, relative } from "node:path";

const out = join(process.cwd(), "out");
if (!existsSync(join(out, "index.html"))) throw new Error("Missing static export");
const pages = [];
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "_next") walk(file);
    } else if (entry.isFile() && entry.name.endsWith(".html") &&
      !["index.html", "404.html", "500.html", "_not-found.html", "_global-error.html"].includes(entry.name)) {
      pages.push(file);
    }
  }
}
walk(out);
for (const source of pages) {
  const target = join(source.slice(0, -5), "index.html");
  if (existsSync(target) && !readFileSync(source).equals(readFileSync(target))) {
    throw new Error("Conflicting slash alias: " + relative(out, target));
  }
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(source, target);
  if (!readFileSync(source).equals(readFileSync(target))) throw new Error("Alias differs: " + target);
}
for (const route of ["members", "en", "en/members", "zh", "zh/members"]) {
  if (!existsSync(join(out, route, "index.html"))) throw new Error("Missing slash route: " + route);
}
console.log("PASS: generated " + pages.length + " byte-identical trailing-slash aliases");
