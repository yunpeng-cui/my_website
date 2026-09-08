"use client";

import { useEffect, useState } from "react";
import { sections } from "@/content/profile";

export function SectionNav() {
  const [active, setActive] = useState<string>(sections[0].id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);

      // the section that owns the upper-middle of the viewport is the current one
      const marker = window.scrollY + window.innerHeight * 0.4;
      let current: string = sections[0].id;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = section.id;
      }

      // A short last section never reaches the marker, so it would never light up.
      // Once we're at the bottom of the page, the last section is the current one.
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = sections[sections.length - 1].id;

      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className="section-rail" aria-label="Page sections">
      <div className="section-rail__track" aria-hidden>
        <span
          className="section-rail__fill"
          style={{ transform: `scaleY(${progress})` }}
        />
      </div>

      <ol className="section-rail__list">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="section-rail__link"
              aria-current={active === section.id ? "true" : undefined}
            >
              <span className="section-rail__tick" aria-hidden />
              <span className="section-rail__label">{section.nav}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
