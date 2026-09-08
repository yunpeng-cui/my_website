import { sections } from "@/content/profile";

type SectionId = (typeof sections)[number]["id"];

export function Section({
  id,
  children,
}: {
  id: SectionId;
  children: React.ReactNode;
}) {
  const label = sections.find((s) => s.id === id)?.label ?? "";

  return (
    <section id={id} className="scroll-mt-24 border-t border-rule py-16 sm:py-20">
      <h2 className="mb-9 font-mono text-xs uppercase tracking-[0.18em] text-muted">
        {label}
      </h2>
      {children}
    </section>
  );
}
