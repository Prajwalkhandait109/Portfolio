import type { NextConfig } from "next";

/**
 * NEXT_PUBLIC_SITE_URL is the only deployment setting (see .env.example).
 *
 * When that URL contains a path, as GitHub Pages project sites do
 * (https://<user>.github.io/<repo>), the path becomes the base path so
 * every internal link and asset resolves under it.
 */
function basePathFrom(siteUrl: string | undefined): string {
  if (!siteUrl) return "";
  let pathname: string;
  try {
    pathname = new URL(siteUrl).pathname;
  } catch {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL must be an absolute URL such as https://<your-domain>. Received "${siteUrl}".`,
    );
  }
  return pathname.replace(/\/+$/, "");
}

const basePath = basePathFrom(process.env.NEXT_PUBLIC_SITE_URL?.trim());

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes plain files to ./out.
  output: "export",
  // /work/<slug>/index.html, so direct URLs and refreshes work on any static host.
  trailingSlash: true,
  reactStrictMode: true,
  basePath: basePath || undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
