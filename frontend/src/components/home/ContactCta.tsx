import Button from "@/components/Button";
import AnimatedText from "@/components/AnimatedText";

export default function ContactCta() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-14 sm:px-6 sm:pb-20">
      <div className="glow-gold flex flex-col items-center gap-7 rounded-[34px] bg-dark px-5 py-12 text-center sm:rounded-[50px] sm:px-12 sm:py-16 lg:rounded-[70px] lg:px-24 lg:py-20">
        <div className="flex min-w-0 flex-col items-center gap-3">
          <AnimatedText as="h2" className="font-heading text-[clamp(2rem,6vw,3.125rem)] leading-tight text-white">
            Ready to reimagine your space?
          </AnimatedText>
          <AnimatedText as="p" className="max-w-[450px] font-body text-[16px] text-white sm:text-[20px] lg:text-[22px]">
            Let&apos;s design a room that tells your story.
          </AnimatedText>
        </div>
        <Button href="/contact" variant="gold">
          Contact With Us
        </Button>
      </div>
    </section>
  );
}
