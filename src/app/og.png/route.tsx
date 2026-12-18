import { roleLine, profile } from "@/content/profile";
import { caseStudies } from "@/content/work";
import { shareImage } from "@/lib/share-image";

// Rendered once at build time and written to /og.png in the export.
export const dynamic = "force-static";

export function GET() {
  return shareImage({
    eyebrow: "Portfolio",
    title: profile.name,
    subtitle: roleLine,
    cells: caseStudies.map((study) => ({
      label: study.index,
      value: study.name,
      note: study.descriptor,
    })),
  });
}
