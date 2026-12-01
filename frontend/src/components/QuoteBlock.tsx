import AnimatedText from "@/components/AnimatedText";

export default function QuoteBlock({
  quote,
  attribution,
}: {
  quote: string;
  attribution: string;
}) {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <div className="glow-gold-sm relative flex flex-col items-center gap-5 rounded-[30px] bg-cream px-5 py-12 text-center sm:gap-6 sm:rounded-[50px] sm:px-12 sm:py-16 lg:px-24">
        <span
          aria-hidden
          className="pointer-events-none absolute -top-2 select-none font-heading text-[100px] italic leading-none text-gold/30 sm:-top-4 sm:text-[200px]"
        >
          &ldquo;
        </span>
        <AnimatedText as="p" className="relative max-w-[750px] font-heading text-[clamp(1.35rem,5vw,2.2rem)] italic leading-snug text-ivory">
          {quote}
        </AnimatedText>
        <AnimatedText as="p" className="relative break-words font-body text-[15px] tracking-wide text-body sm:text-[25px]">
          {attribution}
        </AnimatedText>
      </div>
    </section>
  );
}
