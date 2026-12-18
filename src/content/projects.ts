import type { Project } from "./types";

/**
 * Public projects, kept apart from employer work.
 *
 * A source link is shown only when `repository.safeToLink` is true.
 * Flip it once the repository has been reviewed and is safe to show.
 */

export const projectsIntro = "Projects I built outside my internship.";

export const projects: Project[] = [
  {
    name: "Diabetic Retinopathy Detection",
    kind: "Educational project",
    summary:
      "An academic Flask application that uses a CNN with transfer learning to classify retinal images into five stages of diabetic retinopathy. Built to learn, not for clinical use.",
    tools: ["Flask", "CNN", "Transfer learning"],
    repository: {
      url: "https://github.com/Prajwalkhandait109/Diabetic_Retinopathy_detection",
      safeToLink: true,
    },
  },
  {
    name: "Department of Justice Chatbot",
    kind: "Legal question answering",
    summary:
      "A legal question-answering project that uses sentence embeddings to retrieve relevant material.",
    tools: ["Sentence embeddings", "Retrieval"],
    // No repository entry on purpose. Add `repository: { url, safeToLink: true }`
    // only after the repository has been reviewed and marked safe.
  },
];
