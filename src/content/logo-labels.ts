/**
 * Display names for the marquee, keyed by the filename slug (the part after the
 * NN- prefix). Order comes from the filename numbers, not from this file, so
 * renaming or reordering the images in public/images/logos/marquee is enough.
 * A slug with no entry here falls back to its filename with dashes as spaces.
 */
export const logoLabels: Record<string, string> = {
  "harvard-university": "Harvard University",
  "harvard-seas": "Harvard School of Engineering and Applied Sciences",
  "boston-consulting-group": "Boston Consulting Group",
  "bcg-x": "BCG X",
  mit: "MIT",
  ucla: "UCLA",
  hkust: "HKUST",
  "cornerstone-research": "Cornerstone Research",
  "blue-columns": "FTI Consulting",
  rdfz: "RDFZ",
};
