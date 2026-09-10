import Image from "next/image";
import { profile } from "@/content/profile";
import { LogoBanner } from "@/components/LogoBanner";
import { BrandText } from "@/components/BrandText";

export function Intro() {
  return (
    <section id="about" className="scroll-mt-24 pt-10 pb-16 sm:pt-12 sm:pb-24">
      <div className="rise grid gap-10 border-t border-rule pt-12 sm:grid-cols-[auto_1fr] sm:gap-12 lg:gap-16">
        <Image
          src="/images/avatar.jpg"
          alt="Illustrated avatar of Yunpeng (Jeff) Cui"
          width={800}
          height={800}
          priority
          className="w-40 justify-self-center rounded-sm object-cover sm:w-44 sm:justify-self-start lg:w-52"
        />

        <div>
          <h1 className="text-2xl leading-snug font-medium tracking-tight text-balance sm:text-[1.75rem] lg:text-[2.25rem]">
            {profile.greeting}
          </h1>

          {/* No width cap, so the paragraphs fill the same column as the
              heading above and their right edges line up. */}
          <div className="mt-6 space-y-4 leading-[1.75] text-muted">
            {profile.about.map((para) => (
              <p key={para.slice(0, 24)}>
                <BrandText>{para}</BrandText>
              </p>
            ))}
          </div>
        </div>
      </div>

      <LogoBanner />
    </section>
  );
}
