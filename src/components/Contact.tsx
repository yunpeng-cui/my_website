import { Section } from "@/components/Section";
import { profile } from "@/content/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

const linkClass =
  "underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

// Icon-only links get no underline (it would just underscore the glyph) and
// carry an aria-label, since the <svg> itself is aria-hidden.
const iconLinkClass =
  "inline-flex text-muted transition-colors hover:text-accent";

// leading-6 on every cell gives each grid row the same 24px box, so the single
// gap-y between rows reads as even. Without it a 14px mono value, a 16px
// sentence and a 15px icon produce three different row heights.
const rowLabel =
  "font-mono text-xs leading-6 uppercase tracking-[0.12em] text-muted";

const rowValue = "leading-6 text-muted";

export function Contact() {
  const { links } = profile;

  // One labelled row per profile, rather than lumping them under "Elsewhere".
  const profiles = [
    { label: "LinkedIn", href: links.linkedin, icon: <LinkedInIcon /> },
    { label: "GitHub", href: links.github, icon: <GitHubIcon /> },
    { label: "Scholar", href: links.scholar, icon: null },
  ].filter((p) => p.href);

  return (
    <Section id="contact">
      {/* No width cap, so it sits on one line wherever the viewport allows and
          wraps on its own when it does not. text-balance keeps the split even
          rather than stranding a word or two on the last line. */}
      <p className="text-2xl leading-snug font-medium tracking-tight text-balance sm:text-[1.75rem]">
        Let’s connect! I’m always happy to chat about data and AI, or simply say
        hello.
      </p>

      {/* Grid, not stacked flex rows: the label column is one shared width and
          items-baseline sits each label on its value's baseline, so the two
          columns line up instead of drifting with each row's font size. */}
      {/* Uniform rows + centred cells. Baseline alignment looked right per row
          but positioned each cell by its own font metrics, so the labels ended
          up 41.5px and 43.5px apart. Every cell carries leading-6, so centring
          identical line boxes keeps the rows evenly pitched. */}
      <dl className="mt-9 grid gap-x-6 gap-y-1 sm:grid-cols-[7rem_1fr] sm:items-center sm:gap-y-3.5 sm:[grid-auto-rows:minmax(1.75rem,auto)]">
        <dt className={rowLabel}>Email</dt>
        <dd className={`mb-3 font-mono text-sm sm:mb-0 ${rowValue}`}>
          {profile.emailPattern}
        </dd>

        {profiles.map((p) => (
          <div key={p.label} className="contents">
            <dt className={rowLabel}>{p.label}</dt>
            <dd className={`mb-3 sm:mb-0 ${rowValue}`}>
              {p.icon ? (
                <a
                  className={iconLinkClass}
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.label} profile`}
                  title={p.label}
                >
                  {p.icon}
                </a>
              ) : (
                <a className={linkClass} href={p.href} target="_blank" rel="noreferrer">
                  {p.label}
                </a>
              )}
            </dd>
          </div>
        ))}

        <dt className={rowLabel}>Resume</dt>
        <dd className={rowValue}>Available on request, just send me an email.</dd>
      </dl>
    </Section>
  );
}
