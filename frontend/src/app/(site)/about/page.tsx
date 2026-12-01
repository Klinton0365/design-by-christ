import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ImageTextSplit from "@/components/ImageTextSplit";
import QuoteBlock from "@/components/QuoteBlock";
import TeamStrip from "@/components/TeamStrip";
import ContactForm from "@/components/ContactForm";
import AnimatedText from "@/components/AnimatedText";

export const metadata: Metadata = {
  title: "About Us | Design By Chris",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" breadcrumb="Home / About Us" image="/img/about/living-room.jpg" />

      <ImageTextSplit
        heading="What We Do"
        body="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout that it has a more-or-less normal."
        buttonLabel="Our Concept"
        buttonHref="/services"
        imageSide="right"
        image="/img/hero/Modern Sunlit Living Room Cutout.png"
      />

      <QuoteBlock
        quote="I like an interior that defies labeling. I don't really want someone to walk into a room and know that I did it"
        attribution="- BUNNY WILLIAMS"
      />

      <ImageTextSplit
        heading="The End Result"
        body="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout that it has a more-or-less normal."
        buttonLabel="Our Portfolio"
        buttonHref="/project"
        imageSide="left"
        image="/img/hero/Golden Hour Double-Height Luxury Living Room.png"
      />

      {/* <TeamStrip /> */}

      <section className="mx-auto flex max-w-[800px] flex-col items-center gap-9 px-4 py-12 text-center sm:gap-14 sm:px-6 sm:py-16 lg:py-20">
        <AnimatedText as="h2" className="font-heading text-[clamp(2rem,6vw,3.125rem)] leading-tight text-ivory">
          Creative project? Let&apos;s have a productive talk.
        </AnimatedText>
        <ContactForm />
      </section>
    </>
  );
}
