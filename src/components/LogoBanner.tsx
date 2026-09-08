import Image from "next/image";
import { getMarqueeLogos, type MarqueeLogo } from "@/lib/marquee-logos";

/**
 * Seamless marquee: the same group is rendered twice and the track is
 * translated by exactly -50%, so the loop point is invisible.
 */
function Group({ logos, hidden }: { logos: MarqueeLogo[]; hidden?: boolean }) {
  return (
    <div className="logo-group" aria-hidden={hidden || undefined}>
      {logos.map((logo) => (
        <Image
          key={logo.src}
          className="logo-mark"
          src={logo.src}
          alt={hidden ? "" : logo.alt}
          width={480}
          height={120}
          loading="eager"
          sizes="240px"
        />
      ))}
    </div>
  );
}

export function LogoBanner() {
  const logos = getMarqueeLogos();

  return (
    <div className="logo-banner mt-14 py-2" aria-label="Institutions I've been part of">
      <div className="logo-track">
        <Group logos={logos} />
        <Group logos={logos} hidden />
      </div>
    </div>
  );
}
