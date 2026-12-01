import Image from "next/image";
import Button from "@/components/Button";
import AnimatedText from "@/components/AnimatedText";

type ImageTextSplitProps = {
  heading: string;
  body: string;
  buttonLabel: string;
  buttonHref: string;
  imageSide?: "left" | "right";
  image?: string;
};

export default function ImageTextSplit({
  heading,
  body,
  buttonLabel,
  buttonHref,
  imageSide = "right",
  image,
}: ImageTextSplitProps) {
  const imageBlock = (
    <div className="relative h-[280px] w-full overflow-hidden rounded-[38px] bg-placeholder sm:h-[340px] sm:rounded-[60px] lg:h-[377px] lg:rounded-[70px]">
      {image && (
        <Image
          src={image}
          alt={heading}
          fill
          sizes="(min-width: 640px) 45vw, 100vw"
          className="object-cover"
        />
      )}
    </div>
  );

  const text = (
    <div className="flex min-w-0 flex-1 flex-col items-start gap-6 sm:gap-8">
      <div className="flex flex-col gap-6">
        <AnimatedText as="h2" className="font-heading text-[clamp(2rem,6vw,3.125rem)] leading-tight text-ivory">
          {heading}
        </AnimatedText>
        <AnimatedText as="p" className="max-w-[500px] font-body text-[18px] leading-relaxed text-body sm:text-[22px]">
          {body}
        </AnimatedText>
      </div>
      <Button href={buttonHref}>{buttonLabel}</Button>
    </div>
  );

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col items-center gap-8 sm:flex-row sm:gap-10 lg:gap-[90px]">
        {imageSide === "left" ? (
          <>
            <div className="w-full sm:w-[45%]">{imageBlock}</div>
            {text}
          </>
        ) : (
          <>
            {text}
            <div className="w-full sm:w-[45%]">{imageBlock}</div>
          </>
        )}
      </div>
    </section>
  );
}
