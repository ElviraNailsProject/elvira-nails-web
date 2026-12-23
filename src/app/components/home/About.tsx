import Image from "next/image";
import Link from "next/link";

import { siteAboutConfig as about } from "@/config/site";

export default function About() {
  return (
    <section className="px-6 py-24 bg-background-primary tablet:px-12 tablet:py-32 desktop:px-16">
      <div className="grid grid-cols-1 gap-12 min-[930px]:grid-cols-12 min-[930px]:gap-15 items-center">
        <div className="min-[930px]:col-span-6 desktop:col-span-5 reveal">
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
            <Image
              src={about.image.src}
              alt={about.image.alt}
              fill
              sizes="
                (min-width: 1250px) 40vw,
                (min-width: 930px) 50vw, 
                100vw
              "
              loading="eager"
              className="w-full h-full object-cover object-bottom"
            />
          </div>
        </div>
        <div className="min-[930px]:col-span-6 min-[930px]:col-start-7 reveal">
          <p className="mb-6 text-[12px] uppercase tracking-[0.35em] text-[#815E37]">
            {about.subtitle}
          </p>
          <h2
            className={[
              "font-serif text-[36px] text-[#060404] tablet:text-[48px] desktop:text-[60px]",
              "leading-[1.1] tablet:leading-none",
            ].join(" ")}
          >
            {about.title} <br />
            <span className="italic">{about.titleAccent}</span>
            {about.titleEnd}
          </h2>
          <p className="mt-8 text-[18px] leading-relaxed text-[#28231f]">
            {about.description}
          </p>
          <p className="mt-4 text-[16px] leading-relaxed text-[#3c3733]">
            {about.descriptionSecondary}
          </p>
          <Link
            href={about.primaryCta.href}
            className={[
              "mt-10 pb-1 inline-block",
              "text-[14px] uppercase tracking-[0.25em] leading-tight text-[#060404]",
              "border-b border-[#060404]",
              "transition-colors duration-200 ease-in-out",
              "hover:border-[#815e37] hover:text-[#815e37]",
            ].join(" ")}
          >
            {about.primaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
