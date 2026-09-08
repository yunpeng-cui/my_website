import fs from "node:fs";
import path from "node:path";
import { logoLabels } from "@/content/logo-labels";

const DIR = "public/images/logos/marquee";

export type MarqueeLogo = { src: string; alt: string };

/**
 * Reads the marquee directory at build time and returns the logos in filename
 * order (01, 02, ... 10). Server-only: runs during prerender, never in the browser.
 *
 * Note: the URL is just the path, so replacing an image WITHOUT renaming it
 * leaves the URL unchanged and browsers may serve a cached copy. Either rename
 * the file, or hard reload (Cmd+Shift+R).
 */
export function getMarqueeLogos(): MarqueeLogo[] {
  const dir = path.join(process.cwd(), DIR);

  return fs
    .readdirSync(dir)
    .filter((file) => /^\d+[-_].+\.(png|jpe?g|webp|avif)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map((file) => {
      const slug = file.replace(/^\d+[-_]/, "").replace(/\.[^.]+$/, "");
      return {
        src: `/images/logos/marquee/${file}`,
        alt: logoLabels[slug] ?? slug.replace(/-/g, " "),
      };
    });
}
