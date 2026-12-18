import { profile, roleLine } from "./profile";

/** Page titles, descriptions and navigation labels. */
export const site = {
  title: `${profile.name} · ${roleLine}`,
  titleTemplate: `%s · ${profile.name}`,
  description:
    "Prajwal Khandait builds Python APIs and computer vision systems. Case studies: a face recognition platform, video evidence capture and edge video analytics on a Raspberry Pi.",
  locale: "en_IN",
  language: "en",
} as const;

/** In-page sections of the homepage, in order. */
export const navigation = [
  { label: "Work", id: "work" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
] as const;
