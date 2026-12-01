"use client";

import AnimatedText from "@/components/AnimatedText";
import { ExpandableGallery } from "@/components/ui/expandable-gallery";
import type { Service } from "@/lib/api";

export default function ServiceGallery({ services }: { services: Service[] }) {
  const items = services.map((service) => ({
    src: service.image_url ?? undefined,
    title: service.title,
    summary: service.summary,
  }));

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto flex max-w-[700px] flex-col items-center gap-3 px-4 text-center sm:px-6">
        <AnimatedText as="h2" className="font-heading text-[clamp(2rem,6vw,3.125rem)] text-ivory">
          The Art of Elevated Living
        </AnimatedText>
        <AnimatedText as="p" className="font-body text-[18px] leading-relaxed text-body sm:text-[22px]">
          From concept to completion, every service is considered, crafted, and built to last.
        </AnimatedText>
      </div>

      <div className="mx-auto mt-8 max-w-[1200px] px-4 sm:mt-14 sm:px-6">
        <ExpandableGallery images={items} />
      </div>
    </section>
  );
}
