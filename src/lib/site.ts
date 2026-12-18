/**
 * Public address of the deployed site, read from NEXT_PUBLIC_SITE_URL.
 *
 * It is null until the variable is set. Nothing here ever falls back to a
 * made-up domain: with no address, canonical links, sitemap entries and
 * share-preview image URLs are simply left out of the build.
 */
function readSiteUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return null;
  const url = new URL(raw); // next.config.ts has already rejected malformed values
  return `${url.origin}${url.pathname}`.replace(/\/+$/, "");
}

/** e.g. "https://example.dev" or "https://user.github.io/portfolio". No trailing slash. */
export const siteUrl: string | null = readSiteUrl();

/** Path prefix derived from the site URL in next.config.ts. "" for a root deployment. */
export const basePath: string = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Absolute URL for a site path ("/work/x/"), or null when no public address is configured. */
export function absoluteUrl(path: string): string | null {
  if (!siteUrl) return null;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Prefix a file in /public with the base path. next/link does this for
 * routes; plain <a href> links to static files need it done by hand.
 */
export function publicFile(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
