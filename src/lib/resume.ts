import { existsSync } from "node:fs";
import path from "node:path";
import { profile } from "@/content/profile";
import { publicFile } from "./site";

export type Resume = {
  /** Link to the PDF, including the base path. */
  href: string;
};

/**
 * The resume is offered only when the reviewed PDF is actually present in
 * /public at build time. If the file is missing this returns null and every
 * resume action disappears, so the site can never link to a missing file.
 *
 * Server-only: call it from server components, never from client code.
 */
export function getResume(): Resume | null {
  const file = path.join(process.cwd(), "public", profile.resumeFile);
  return existsSync(file) ? { href: publicFile(profile.resumeFile) } : null;
}
