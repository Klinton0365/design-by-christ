import Image from "next/image";
import AnimatedText from "@/components/AnimatedText";

export default function PageBanner({
  title,
  breadcrumb,
  image,
}: {
  title: string;
  breadcrumb: string;
  image?: string;
}) {
  return (
    <section>
      <div className="relative h-[240px] overflow-hidden sm:h-[320px] lg:h-[356px]">
        {image ? (
          <>
            <Image src={image} alt="" fill sizes="100vw" priority className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-br from-gold-deep/80 via-gold/55 to-dark/70" />
          </>
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-gold-light via-gold to-gold-deep" />
        )}
      </div>
      <div className="glow-gold relative z-10 mx-auto -mt-[72px] w-[calc(100%-2rem)] max-w-[504px] rounded-[26px] bg-surface px-5 py-7 text-center sm:-mt-[100px] sm:rounded-[37px] sm:px-8 sm:py-10">
        <AnimatedText as="h1" className="break-words font-heading text-[clamp(1.8rem,7vw,3.125rem)] leading-tight text-ivory">
          {title}
        </AnimatedText>
        <AnimatedText as="p" className="mt-2 break-words font-body text-[14px] text-body sm:text-[18px] lg:text-[22px]">
          {breadcrumb}
        </AnimatedText>
      </div>
    </section>
  );
}
