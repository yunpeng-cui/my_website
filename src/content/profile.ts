export const profile = {
  name: "Yunpeng (Jeff) Cui",
  fullName: "Yunpeng Cui",
  /**
   * TODO(jeff): confirm this is the domain you actually registered. Social
   * previews need absolute URLs, so an og:image only resolves if this is right.
   */
  siteUrl: "https://yunpengcui.com",
  /** Browser tab and search-result title. No longer shown on the page. */
  tagline: "Data, AI, and the business decisions next",
  /** Written as a pattern, not a literal address, so scrapers can't lift it. */
  emailPattern: "[first initial][last name]1@g.harvard.edu",
  /** Used for the page <title> description and OG tags, not shown on the page. */
  description:
    "I’m interested in what we can learn from data and what we can build with it. Master’s student in Data Science at Harvard University, previously a Senior Data Scientist at Boston Consulting Group.",
  greeting: "Hi, I’m Yunpeng (Jeff). Welcome to my website!",
  about: [
    "I’m interested in what we can learn from data and what we can build with it. My background spans data science, machine learning, and AI engineering, and I enjoy problems that involve a little digging. That might mean testing an idea, understanding a market, or building a model that becomes part of someone’s everyday toolkit.",
    "I’m a master’s student in Data Science at Harvard University, and before that a Senior Data Scientist at Boston Consulting Group (BCG). My work brings together statistical modeling, experimentation, and AI with hands-on engineering to inform decisions and build useful applications.",
    "Take a look around and say hello. I’m always happy to talk through an interesting problem.",
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/cuijeff",
    // TODO(jeff): send me these if you want them shown
    github: "",
    scholar: "",
  },
  colophon: {
    // Everything listed here is genuinely used in this site's source.
    text:
      "I built this website with Next.js, TypeScript and Tailwind CSS, using React Server Components, static prerendering and a CSS-variable dark mode.",
    thanks: "Special thanks to Claude Code for the help along the way.",
  },
} as const;

/**
 * Names that get their brand colour wherever they appear in prose.
 * Colours are CSS variables so they can differ between light and dark themes.
 */
export const brandTerms = [
  { text: "Boston Consulting Group (BCG)", className: "brand-bcg" },
  { text: "Harvard University", className: "brand-harvard" },
  { text: "Harvard", className: "brand-harvard" },
] as const;

/** Order here drives both the page and the left scroll rail. */
export const sections = [
  { id: "about", nav: "About", label: "About" },
  { id: "skills", nav: "Skills", label: "Skills" },
  { id: "contact", nav: "Contact", label: "Contact" },
] as const;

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
