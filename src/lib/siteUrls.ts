// Public page URL policy: root is "/", all other page paths are slashless.
// Keep the hosting aliases available; only canonical references are normalized.
export const siteOrigin = "https://luare-consulting.com";

export function canonicalPagePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

/** Accepts a same-site page pathname, not an arbitrary external URL. */
export function canonicalPageUrl(path: string): string {
  return siteOrigin + canonicalPagePath(path);
}
