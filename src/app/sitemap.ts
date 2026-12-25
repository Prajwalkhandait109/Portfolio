import type { MetadataRoute } from "next";
import { caseStudies, caseStudyPath } from "@/content/work";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/**
 * Sitemap entries need absolute URLs, so the list stays empty until
 * NEXT_PUBLIC_SITE_URL is set (see .env.example).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/portfolio/", "/story/", ...caseStudies.map(caseStudyPath)];
  return paths.flatMap((path) => {
    const url = absoluteUrl(path);
    return url ? [{ url }] : [];
  });
}
