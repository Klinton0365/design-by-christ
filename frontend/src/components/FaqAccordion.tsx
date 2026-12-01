"use client";

import { useState } from "react";
import AnimatedText from "@/components/AnimatedText";

type FaqItem = { question: string; answer?: string };

export default function FaqAccordion({
  heading,
  items,
  imageSide = "right",
  defaultOpen = 1,
  showImage = true,
}: {
  heading: string;
  items: FaqItem[];
  imageSide?: "left" | "right";
  defaultOpen?: number;
  showImage?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number>(defaultOpen);

  const image = (
    <div className="aspect-[4/3] w-full rounded-[28px] bg-placeholder sm:rounded-[40px] lg:aspect-[5/6] lg:w-[min(46%,555px)]" />
  );

  const list = (
    <div className="flex min-w-0 w-full flex-col gap-5 lg:w-auto lg:flex-1">
      {items.map((item, i) => {
        const isOpen = i === openIndex;
        return (
          <div key={item.question} className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span
                className={`min-w-0 break-words font-heading text-[19px] sm:text-[23px] ${
                  isOpen ? "text-gold" : "text-ivory"
                }`}
              >
                {item.question}
              </span>
              <svg
                viewBox="0 0 10 14"
                className={`h-3.5 w-2.5 shrink-0 transition-transform ${
                  isOpen ? "-rotate-90" : "rotate-90"
                }`}
                fill="none"
              >
                <path d="M1 1l7 6-7 6" stroke="#CA9A3E" strokeWidth="2" />
              </svg>
            </button>
            {isOpen && item.answer && (
              <AnimatedText
                as="p"
                delay={i * 0.1}
                className="font-body text-[18px] leading-relaxed text-body sm:text-[22px]"
              >
                {item.answer}
              </AnimatedText>
            )}
            <hr className="border-gold" />
          </div>
        );
      })}
    </div>
  );

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col items-center gap-12">
        <AnimatedText as="h2" className="text-center font-heading text-[clamp(2rem,6vw,3.125rem)] text-ivory">
          {heading}
        </AnimatedText>
        <div className="flex w-full flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-[60px]">
          {!showImage ? (
            <div className="mx-auto w-full max-w-[760px]">{list}</div>
          ) : imageSide === "left" ? (
            <>
              {image}
              {list}
            </>
          ) : (
            <>
              {list}
              {image}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
