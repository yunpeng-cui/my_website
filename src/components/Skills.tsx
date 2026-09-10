import { Section } from "@/components/Section";
import { skills } from "@/content/profile";

export function Skills() {
  return (
    <Section id="skills">
      {/* Label in a fixed left column so all three rows share one alignment
          axis, items as chips so they wrap into even rows instead of a ragged
          run-on line. The chip column is capped so wide screens get balanced
          two-line blocks rather than a long line with one orphan under it.
          Measured: at 42rem the groups wrap 4, 8+3 and 4+2. Widening toward
          46rem starts stranding a single chip on its own line. */}
      <dl className="divide-y divide-rule">
        {skills.map((group, i) => (
          <div
            key={group.label}
            className={`grid gap-3 sm:grid-cols-[8.5rem_1fr] sm:gap-8 ${
              i === 0 ? "pb-6 sm:pb-7" : "py-6 sm:py-7"
            } ${i === skills.length - 1 ? "sm:pb-0" : ""}`}
          >
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent sm:pt-2">
              {group.label}
            </dt>

            <dd className="flex max-w-[42rem] flex-wrap gap-x-2 gap-y-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-rule px-3 py-1.5 text-[0.85rem] leading-none text-muted"
                >
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
