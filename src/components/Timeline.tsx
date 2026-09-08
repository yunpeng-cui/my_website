import Image from "next/image";
import { Section } from "@/components/Section";
import { timeline, type TimelineEvent } from "@/content/profile";

function year(ym: string): string {
  return ym.split("-")[0];
}

function range(e: TimelineEvent): string {
  const from = year(e.start);
  if (e.ongoing) return `${from} to now`;
  if (!e.end) return from;
  const to = year(e.end);
  return from === to ? from : `${from} to ${to}`;
}

export function Timeline() {
  const ordered = [...timeline].reverse();

  return (
    <Section id="timeline">
      <ol className="rail">
        {ordered.map((event) => (
          <li key={event.id} className="rail-item" tabIndex={0}>
            <p className="font-mono text-[11px] tracking-[0.08em] text-muted">
              {range(event)}
            </p>

            <div className="mt-2 flex items-center gap-3">
              <Image
                src={event.logo}
                alt=""
                width={96}
                height={96}
                className="tl-logo h-8 w-8 shrink-0 object-contain"
              />
              <h3 className="text-[0.95rem] font-medium">
                {event.title}
                <span className="text-muted">, {event.org}</span>
              </h3>
            </div>

            <div className="rail-reveal">
              <div>
                <p className="mt-2.5 max-w-[70ch] text-sm leading-relaxed text-muted">
                  {event.line}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
