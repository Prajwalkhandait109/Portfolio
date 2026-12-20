import { BackgroundSection } from "@/components/home/background-section";
import { ContactSection } from "@/components/home/contact-section";
import { Hero } from "@/components/home/hero";
import { ProjectsSection } from "@/components/home/projects-section";
import { WorkSection } from "@/components/home/work-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile, roleLine } from "@/content/profile";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  description: site.description,
  path: "/portfolio/",
  imagePath: "/og.png",
  imageAlt: `${profile.name}. ${roleLine}.`,
});

/** Structured data for search engines. Only verified, already-public details. */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.intro,
  sameAs: [profile.links.github.href, profile.links.linkedin.href],
  ...(siteUrl ? { url: `${siteUrl}/portfolio/` } : {}),
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1">
        <Hero />
        <WorkSection />
        <ProjectsSection />
        <BackgroundSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
