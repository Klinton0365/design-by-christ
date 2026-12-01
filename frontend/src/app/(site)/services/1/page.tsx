import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ImageTextSplit from "@/components/ImageTextSplit";
import Counter from "@/components/home/Counter";
import AnimatedText from "@/components/AnimatedText";

export const metadata: Metadata = {
  title: "Service Single | Design By Chris",
};

const pointsA = [
  "We provide high quality design services.",
  "Project on time and Latest Design.",
  "Scientific Skills For getting a better result.",
  "Renovations",
  "Benefit of Service We are confident about our projects.",
];

const pointsB = [
  "Complete home redesign and interior planning.",
  "Modular kitchen and living space layouts.",
  "Custom furniture sourcing and staging.",
  "Lighting and material consultation.",
  "Ongoing support after project handover.",
];

function PointsList({ heading, points }: { heading: string; points: string[] }) {
  return (
    <div className="min-w-0 flex-1">
      <AnimatedText as="h3" className="font-heading text-[clamp(2rem,6vw,3.125rem)] leading-tight text-ivory">
        {heading}
      </AnimatedText>
      <ul className="mt-8 flex flex-col gap-5">
        {points.map((p, i) => (
          <li key={p} className="flex gap-4">
            <span className="font-heading text-[20px] text-gold">
              {i + 1}
            </span>
            <span className="min-w-0 font-body text-[16px] leading-relaxed text-body sm:text-[20px]">
              {p}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ServiceSinglePage() {
  return (
    <>
      <PageBanner title="Service Single" breadcrumb="Home / Services Single" />

      <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-16 xl:gap-24">
          <AnimatedText as="h2" className="max-w-[450px] font-heading text-[clamp(2rem,6vw,3.125rem)] leading-tight text-ivory">
            We set the trends of modern living Services.
          </AnimatedText>
          <div className="flex min-w-0 flex-col gap-6">
            <AnimatedText as="p" className="font-body text-[18px] leading-relaxed text-gold sm:text-[22px]">
              It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
            </AnimatedText>
            <AnimatedText as="p" className="font-body text-[16px] leading-relaxed text-body sm:text-[20px] lg:text-[22px]">
              A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart.
            </AnimatedText>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pb-10 sm:px-6 sm:pb-14">
        <div className="relative flex aspect-[4/3] items-center justify-center rounded-[30px] bg-dark sm:aspect-[16/7] sm:rounded-[50px] lg:rounded-[70px]">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface glow-gold-sm sm:h-[132px] sm:w-[132px]">
            <div className="ml-1 h-0 w-0 border-y-[14px] border-l-[22px] border-y-transparent border-l-gold" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1030px] px-4 pb-14 sm:px-6 sm:pb-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-14">
          <PointsList heading="Use of Interior" points={pointsA} />
          <div className="hidden w-px bg-gold/25 lg:block" />
          <PointsList heading="Make An Art" points={pointsB} />
        </div>
      </section>

      <ImageTextSplit
        heading="We love design. That's how we got here."
        body="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."
        buttonLabel="Our Portfolio"
        buttonHref="/project"
        imageSide="left"
      />

      <Counter />
    </>
  );
}
