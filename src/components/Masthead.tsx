import { profile } from "@/content/profile";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LinkedInIcon } from "@/components/icons";

export function Masthead() {
  return (
    <div className="masthead">
      <p className="masthead__name">
        <span className="name-swap">
          <span className="name-swap__track">
            <span>Yunpeng</span>
            <span>Jeff</span>
          </span>
        </span>
        <span>Cui</span>
      </p>

      <div className="flex items-center gap-2">
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="icon-button"
          aria-label="LinkedIn profile"
          title="LinkedIn"
        >
          <LinkedInIcon />
        </a>

        <ThemeToggle />
      </div>
    </div>
  );
}
