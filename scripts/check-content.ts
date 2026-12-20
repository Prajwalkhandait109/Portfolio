/**
 * Pre-publication content check.
 *
 *   npm run check              report problems and open review items
 *   npm run check -- --strict  also fail while any review item is still open
 *
 * It reads the same content files as the site, so it reports on what will
 * actually be published. Nothing here is rendered on the site.
 */
import { existsSync } from "node:fs";
import path from "node:path";
import { loadEnvConfig } from "@next/env";
import { education, experience, skills } from "../src/content/experience";
import { metricValue, metrics } from "../src/content/metrics";
import { profile } from "../src/content/profile";
import { projects } from "../src/content/projects";
import { site } from "../src/content/site";
import { storyChapters } from "../src/content/story";
import type { CaseStudy, Metric } from "../src/content/types";
import { caseStudies, workIntro } from "../src/content/work";

const WORD_RANGE = { min: 180, max: 300 } as const;
const PLACEHOLDERS = [/\blorem\b/i, /\bTODO\b/, /\bTBD\b/, /\bFIXME\b/, /example\.(com|org|net)/i, /\bplaceholder\b/i];

const root = path.resolve(__dirname, "..");
const strict = process.argv.includes("--strict");

// Read .env, .env.production and .env.local the same way `next build` does.
loadEnvConfig(root, false, { info: () => {}, error: console.error });

const errors: string[] = [];
const review: string[] = [];
const notes: string[] = [];

function countWords(text: string): number {
  return text
    .replace(/[\u00a0\u2060]/g, " ")
    .split(/\s+/)
    .filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

function proseOf(study: CaseStudy): string[] {
  return [
    study.lead,
    ...study.sections.flatMap((section) => [
      ...section.paragraphs,
      ...(section.tradeoff ? [section.tradeoff.gain, section.tradeoff.cost] : []),
      ...(section.aside?.paragraphs ?? []),
    ]),
  ];
}

// 1. Case study length
console.log("Case studies");
for (const study of caseStudies) {
  const words = proseOf(study).reduce((total, text) => total + countWords(text), 0);
  const ok = words >= WORD_RANGE.min && words <= WORD_RANGE.max;
  console.log(`  ${ok ? "ok  " : "FAIL"}  ${study.name}: ${words} words  (/work/${study.slug}/)`);
  if (!ok) errors.push(`${study.name} has ${words} words; keep it between ${WORD_RANGE.min} and ${WORD_RANGE.max}.`);
}

// 2. Slugs must be unique, because they are the URLs
const slugs = caseStudies.map((study) => study.slug);
for (const slug of new Set(slugs)) {
  if (slugs.filter((entry) => entry === slug).length > 1) errors.push(`Duplicate case study slug "${slug}".`);
}

// 3. Leftover placeholder text anywhere in the content
const everything = JSON.stringify({ storyChapters, profile, site, workIntro, caseStudies, projects, experience, skills, education, metrics });
for (const pattern of PLACEHOLDERS) {
  const match = everything.match(pattern);
  if (match) errors.push(`Placeholder text found in content: "${match[0]}".`);
}

// 4. Employer figures awaiting disclosure review
console.log("\nFigures");
for (const [key, metric] of Object.entries<Metric>(metrics)) {
  const approved = metric.disclosure === "approved";
  const value = metricValue(metric).replace(/\u2060/g, "").replace(/\u00a0/g, " ");
  const label = metric.label.replace(/\u00a0/g, " ");
  console.log(`  ${approved ? "ok  " : "open"}  ${value}  ${label}  [${key}: ${metric.disclosure}]`);
  if (!approved) review.push(`Figure "${key}" is not cleared for publication (src/content/metrics.ts).`);
}

// 5. Public address
console.log("\nDeployment");
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
if (siteUrl) {
  try {
    const url = new URL(siteUrl);
    console.log(`  ok    Site URL: ${url.origin}${url.pathname.replace(/\/+$/, "")}`);
    if (url.protocol !== "https:") review.push(`The site URL uses ${url.protocol} Use https for the published site.`);
  } catch {
    errors.push(`NEXT_PUBLIC_SITE_URL is not a valid absolute URL: "${siteUrl}".`);
  }
} else {
  console.log("  open  Site URL: not set. Canonical links, sitemap entries and share-preview images are left out.");
  review.push("NEXT_PUBLIC_SITE_URL is not set (.env.local). Set it to the real public address before publishing.");
}

// 6. Resume and repository links
const resumePath = path.join(root, "public", profile.resumeFile);
if (existsSync(resumePath)) {
  console.log(`  note  Resume: public/${profile.resumeFile} is present and will be published.`);
  notes.push(`public/${profile.resumeFile} will be downloadable by anyone. Check that it has no phone number or private details.`);
} else {
  console.log(`  note  Resume: public/${profile.resumeFile} not found, so resume actions are hidden.`);
}
for (const project of projects) {
  const repository = project.repository;
  const state = !repository ? "no repository recorded, link hidden" : repository.safeToLink ? `links to ${repository.url}` : "repository recorded but not marked safe, link hidden";
  console.log(`  note  Project "${project.name}": ${state}.`);
}

// Summary
console.log("");
for (const message of errors) console.log(`ERROR   ${message}`);
for (const message of review) console.log(`REVIEW  ${message}`);
for (const message of notes) console.log(`NOTE    ${message}`);

const failed = errors.length > 0 || (strict && review.length > 0);
console.log(
  `\n${errors.length} error(s), ${review.length} item(s) to review before publishing.${strict ? " Strict mode: review items count as failures." : ""}`,
);
process.exit(failed ? 1 : 0);
