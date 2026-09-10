import Image from "next/image";
import { profile } from "@/content/profile";
import { LogoBanner } from "@/components/LogoBanner";
import { BrandText } from "@/components/BrandText";

export function Intro() {
  return (
    <section id="about" className="scroll-mt-24 pt-10 pb-16 sm:pt-12 sm:pb-24">
      <div className="rise grid gap-10 border-t border-rule pt-12 sm:grid-cols-[auto_1fr] sm:gap-12 lg:gap-16">
        <Image
          src="/images/portrait.jpg"
          alt="Portrait of Yunpeng (Jeff) Cui"
          width={1066}
          height={1600}
          priority
          className="w-40 justify-self-center rounded-sm object-cover sm:w-44 sm:justify-self-start lg:w-52"
        />

        <div>
          <h1 className="text-2xl leading-snug font-medium tracking-tight text-balance sm:text-[1.75rem] lg:text-[2.25rem]">
            {profile.tagline}
          </h1>

          {/* Side by side once there is room, so the extra width is used
              instead of stretching lines past a readable measure. */}
          <div className="mt-6 space-y-4 leading-[1.75] text-muted xl:grid xl:grid-cols-2 xl:gap-x-14 xl:space-y-0">
            <p className="max-w-[62ch]">{profile.statement}</p>
            {profile.about.map((para) => (
              <p key={para.slice(0, 24)} className="max-w-[62ch]">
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
