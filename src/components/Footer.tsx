import { profile } from "@/content/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule py-10">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
        {profile.location}
      </p>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        © {year} {profile.fullName}. Designed and developed by {profile.fullName}. All
        Rights Reserved.
      </p>

      <p className="mt-2 font-mono text-[11px] text-muted/80">{profile.colophon.text}</p>
    </footer>
  );
}
