import { SiteHeader } from "@/components/site-header";

export default function LoadingCaseStudy() {
  return <>
    <SiteHeader showName />
    <main id="main" tabIndex={-1} className="shell case-loading-layout flex-1" aria-busy="true">
      <p className="case-loading-label" role="status"><span className="case-loading-spinner" aria-hidden="true" />Opening case study...</p>
      <div aria-hidden="true" className="case-loading-skeleton">
        <div className="skeleton-kicker" /><div className="skeleton-title" /><div className="skeleton-title short" />
        <div className="skeleton-summary" />
        <div className="skeleton-columns"><div /><div /></div>
      </div>
    </main>
  </>;
}
