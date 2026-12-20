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

  home: {
    hook: "I build for busy queues, offline drives and small CPUs.",
    supporting: "I built a face recognition API, a video recorder with local fallback, and a people counter that runs on a Raspberry Pi.",
    flowIntro: "An image arrives. The app carries on. A worker checks for a match.",
  },

  intro:
    "I built and deployed a face recognition platform with Python and FastAPI. I also built a people counter that runs on a Raspberry Pi.",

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
