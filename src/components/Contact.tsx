import { Section } from "@/components/Section";
import { profile } from "@/content/profile";

const linkClass =
  "underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

const rowLabel =
  "w-24 shrink-0 font-mono text-xs uppercase tracking-[0.12em] text-muted";

export function Contact() {
  const { links } = profile;
  const external = [
    { label: "LinkedIn", href: links.linkedin },
    { label: "GitHub", href: links.github },
    { label: "Google Scholar", href: links.scholar },
  ].filter((l) => l.href);

  return (
    <Section id="contact">
      <p className="max-w-xl text-2xl leading-snug font-medium tracking-tight sm:text-[1.75rem]">
        Always happy to talk about data science, AI, or other cool topics.
      </p>

      <dl className="mt-9 space-y-3">
        <div className="flex gap-4">
          <dt className={rowLabel}>Email</dt>
          <dd className="font-mono text-sm">{profile.emailPattern}</dd>
        </div>

        {external.length > 0 && (
          <div className="flex gap-4">
            <dt className={rowLabel}>Elsewhere</dt>
            <dd className="flex flex-wrap gap-x-6 gap-y-2">
              {external.map((l) => (
                <a
                  key={l.label}
                  className={linkClass}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.label}
                </a>
              ))}
            </dd>
          </div>
        )}

        <div className="flex gap-4">
          <dt className={rowLabel}>Resume</dt>
          <dd className="text-muted">Available on request, just send me an email.</dd>
        </div>
      </dl>
    </Section>
  );
}
