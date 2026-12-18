import { metricValue, metrics } from "@/content/metrics";
import { caseStudies, employer, getCaseStudy } from "@/content/work";
import { shareImage } from "@/lib/share-image";

// One image per case study, rendered at build time to /work/<slug>/og.png.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return new Response("Not found", { status: 404 });

  return shareImage({
    eyebrow: `Case study ${study.index}`,
    title: study.name,
    subtitle: study.descriptor,
    showName: true,
    cells: [
      ...study.metricKeys.map((key) => ({
        label: metrics[key].label,
        value: metricValue(metrics[key]),
      })),
      { label: "Built at", value: employer.name, note: employer.role },
    ],
  });
}
