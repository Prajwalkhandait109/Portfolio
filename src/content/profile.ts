/**
 * Personal details, the opening copy and contact links.
 * Change a value here and it updates everywhere it is used.
 */
export const profile = {
  name: "Prajwal Khandait",
  /** Used to set the name on two lines in the opening. */
  givenName: "Prajwal",
  familyName: "Khandait",
  initials: "PK",

  role: "Software Engineer",
  focus: "Python Backend & Applied AI",

  intro:
    "I build Python APIs and computer vision systems, from people counting on a Raspberry Pi to face recognition services running in production.",

  /**
   * AVAILABILITY: edit this one line when it changes.
   * Set it to null to hide the line completely.
   */
  availability: "Open to full-time backend and applied AI roles in India." as string | null,

  email: "khandaitprajwal@gmail.com",

  links: {
    github: {
      label: "GitHub",
      handle: "Prajwalkhandait109",
      href: "https://github.com/Prajwalkhandait109",
    },
    linkedin: {
      label: "LinkedIn",
      handle: "prajwal-khandait",
      href: "https://www.linkedin.com/in/prajwal-khandait-03a1a2256",
    },
  },

  contactHeading: "Let’s talk about backend or applied AI roles.",

  /**
   * Public resume. Nothing links to it unless this exact file exists in /public.
   * See "Adding the public resume" in the README.
   */
  resumeFile: "Prajwal_Khandait_Resume.pdf",
} as const;

export const roleLine = `${profile.role} · ${profile.focus}`;
