import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import { absoluteUrl } from "./site";

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 } as const;

type PageMetadataInput = {
  /** Page title. Omit on the homepage to use the site title. */
  title?: string;
  description: string;
  /** Site path with a trailing slash, e.g. "/work/face-recognition-platform/". */
  path: string;
  /** Path of the share image for this page. */
  imagePath: string;
  imageAlt: string;
  type?: "website" | "article";
};

/**
 * Per-page metadata. Canonical links and share-preview URLs must be absolute,
 * so they are added only when NEXT_PUBLIC_SITE_URL is configured. Without it
 * the tags are left out instead of pointing at a placeholder domain.
 */
export function pageMetadata({
  title,
  description,
  path,
  imagePath,
  imageAlt,
  type = "website",
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const image = absoluteUrl(imagePath);
  const fullTitle = title ? site.titleTemplate.replace("%s", title) : site.title;
  const images = image ? [{ url: image, ...SHARE_IMAGE_SIZE, alt: imageAlt }] : undefined;

  return {
    title: title ?? { absolute: site.title },
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type,
      siteName: profile.name,
      locale: site.locale,
      title: fullTitle,
      description,
      ...(url ? { url } : {}),
      ...(images ? { images } : {}),
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      ...(images ? { images: images.map((entry) => entry.url) } : {}),
    },
  };
}
