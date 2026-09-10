export const profile = {
  name: "Yunpeng (Jeff) Cui",
  fullName: "Yunpeng Cui",
  tagline: "Data, AI, and the business decisions next",
  location: "New York, NY | Cambridge, MA",
  /** Written as a pattern, not a literal address, so scrapers can't lift it. */
  emailPattern: "[first initial][last name]1@g.harvard.edu",
  statement: "I'm interested in data science and AI, and in what happens when they meet a decision someone actually has to make.",
  // TODO(jeff): rewrite in your own voice. Short is good.
  about: [
    "I'm a Senior Data Scientist at Boston Consulting Group (BCG) and a Master of Science in Data Science student at Harvard University. Most of what I do comes down to helping people decide things, what to charge, what to stock, who to reach, when to schedule.",
  ],
  links: {
    // TODO(jeff): fill these in, send me the URLs
    github: "",
    linkedin: "",
    scholar: "",
  },
  colophon: {
    // TODO(jeff): adjust the credit line however you like
    text: "Built with Next.js, TypeScript and Tailwind CSS.",
  },
} as const;

/**
 * Names that get their brand colour wherever they appear in prose.
 * Colours are CSS variables so they can differ between light and dark themes.
 */
export const brandTerms = [
  { text: "Boston Consulting Group (BCG)", className: "brand-bcg" },
  { text: "Harvard University", className: "brand-harvard" },
] as const;

/** Order here drives both the page and the left scroll rail. */
export const sections = [
  { id: "about", nav: "About", label: "About" },
  { id: "timeline", nav: "Path", label: "Path" },
  { id: "skills", nav: "Skills", label: "Skills" },
  { id: "contact", nav: "Contact", label: "Contact" },
] as const;

export type TimelineEvent = {
  id: string;
  org: string;
  logo: string;
  title: string;
  /** inclusive start, "YYYY-MM" */
  start: string;
  /** end, "YYYY-MM". Omit together with `ongoing` for a point-in-time event. */
  end?: string;
  /** true for a role that is still current */
  ongoing?: boolean;
  /** optional qualifier shown in parentheses after the dates */
  note?: string;
  kind: "work" | "education";
};

/**
 * Chronological, oldest first. The page renders it newest first.
 * TODO(jeff): a few start months are inferred, see notes.
 */
export const timeline: TimelineEvent[] = [
  {
    id: "rdfz",
    org: "RDFZ",
    logo: "/images/logos/square/07-rdfz.png",
    title: "Graduated high school",
    start: "2013-06",
    kind: "education",
  },
  {
    id: "hkust",
    org: "HKUST",
    logo: "/images/logos/square/06-hkust.png",
    title: "BSc, Economics and Finance",
    start: "2013-09",
    end: "2017-05",
    kind: "education",
  },
  {
    // TODO(jeff): start month inferred from a Dec 2018 completion, correct if wrong.
    id: "ucla",
    org: "UCLA Anderson",
    logo: "/images/logos/square/09-ucla.png",
    title: "Master in Financial Engineering",
    start: "2017-09",
    end: "2018-12",
    kind: "education",
  },
  {
    id: "cornerstone",
    org: "Cornerstone Research",
    logo: "/images/logos/square/03-cornerstone-research.png",
    title: "Analyst",
    start: "2019-02",
    end: "2020-05",
    kind: "work",
  },
  {
    id: "fti",
    org: "FTI Consulting",
    logo: "/images/logos/square/04-FTI.png",
    title: "Senior Consultant",
    start: "2020-05",
    end: "2022-09",
    kind: "work",
  },
  {
    id: "bcg",
    org: "Boston Consulting Group",
    logo: "/images/logos/square/02-bcg.png",
    title: "Senior Data Scientist",
    start: "2022-09",
    ongoing: true,
    note: "educational leave",
    kind: "work",
  },
  {
    // TODO(jeff): start month inferred, correct if wrong.
    id: "harvard",
    org: "Harvard University",
    logo: "/images/logos/square/05-harvard.png",
    title: "S.M. in Data Science",
    start: "2025-09",
    end: "2027-05",
    kind: "education",
  },
];

/**
 * Grouped as on the resume. Everything here is evidenced by work in the
 * timeline; see the notes for candidates that need confirming before adding.
 */
export const skills: { label: string; items: string[] }[] = [
  {
    label: "Programming",
    items: ["Python", "SQL", "PySpark", "R"],
  },
  {
    label: "Engineering",
    items: [
      "Snowflake",
      "Databricks",
      "Azure",
      "AWS",
      "Git",
      "Docker",
      // dbt is styled lowercase by its makers, so it stays that way on purpose.
      "dbt",
      "Airflow",
      "MLOps",
      "Tableau",
      "Dash",
    ],
  },
  {
    label: "Analytics & ML",
    items: [
      "A/B Testing",
      "Statistical Modeling",
      "Simulation",
      "XGBoost",
      "Optimization (Gurobi, OR-Tools)",
      "Agentic Applications",
    ],
  },
];
