import { brandTerms } from "@/content/profile";

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// One capturing group, so split() keeps the matched names as their own parts.
// Longest first, so "Boston Consulting Group (BCG)" wins over any shorter overlap.
const PATTERN = new RegExp(
  `(${[...brandTerms]
    .sort((a, b) => b.text.length - a.text.length)
    .map((t) => escapeRegExp(t.text))
    .join("|")})`,
);

export function BrandText({ children }: { children: string }) {
  return (
    <>
      {children.split(PATTERN).map((part, i) => {
        const term = brandTerms.find((t) => t.text === part);
        return term ? (
          <span key={i} className={term.className}>
            {part}
          </span>
        ) : (
          part
        );
      })}
    </>
  );
}
