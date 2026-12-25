import { caseStudies, employer } from "./work";
import type { SkillGroup } from "./types";

const projectNames = caseStudies.map((study) => study.name);
const namedProjects = `${projectNames.slice(0, -1).join(", ")} and ${projectNames.at(-1)}`;

export const experience = {
  role: employer.role,
  company: employer.name,
  period: employer.period,
  summary: [
    `${namedProjects}, described above, come from this role.`,
    "In the same internship, on Ethernet CRM, I integrated PayU payments, automated invoice generation and contributed to IP allocation workflows using Node.js, Express.js and MySQL.",
  ],
} as const;

/** Plain lists, most relevant first. No ratings. */
export const skills: SkillGroup[] = [
  { label: "Languages and APIs", items: ["Python", "SQL", "FastAPI", "Flask"] },
  { label: "Data and messaging", items: ["PostgreSQL", "pgvector", "RabbitMQ", "Redis", "MinIO"] },
  { label: "Vision and inference", items: ["OpenCV", "YOLOv8", "ONNX Runtime", "InsightFace", "FFmpeg"] },
  { label: "Systems", items: ["Linux", "Docker", "Docker Compose", "Raspberry Pi"] },
  { label: "Also used", items: ["Node.js", "Express.js", "MySQL", "React"] },
];

export const education = {
  degree: "B.Tech in AI & ML",
  school: "KIT’s College of Engineering, Kolhapur",
  date: "June 2026",
  grade: "CGPA 7.92/10",
  highlights: [
    "Second place at Tech-Negotia among 75+ teams",
    "President of the Gaganvedhi Astronomy Club",
  ],
} as const;

/** Who, where and since when, in one line. Shown at the top of the introduction and the portfolio. */
export const statusLine = `${employer.role} at ${employer.name}, ${employer.period}. ${education.degree}, ${education.date}.`;
