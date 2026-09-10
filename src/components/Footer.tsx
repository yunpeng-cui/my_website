import { profile } from "@/content/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule py-10">
      <p className="text-xs leading-relaxed text-muted">
        © {year} {profile.fullName}. All rights reserved.
      </p>

      {/* No width cap, so it collapses to one line on wide screens and wraps
          on its own when the viewport is narrower. */}
      <p className="mt-2 text-[11px] leading-relaxed text-balance text-muted/80">
        {profile.colophon.text}
      </p>

      <p className="mt-1.5 text-[11px] text-muted/80">{profile.colophon.thanks}</p>
    </footer>
  );
}
