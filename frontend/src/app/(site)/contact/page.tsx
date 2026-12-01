import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";
import FaqAccordion from "@/components/FaqAccordion";
import Newsletter from "@/components/Newsletter";
import AnimatedText from "@/components/AnimatedText";
import { getFaqs } from "@/lib/api";

export const metadata: Metadata = {
  title: "Contact Us | Design By Chris",
};

const details = [
  { label: "info@yourdomain.com" },
  { label: "+1 (378) 400-1234" },
  { label: "www.yourdomain.com" },
];

export default async function ContactPage() {
  const faqs = await getFaqs();

  return (
    <>
      <PageBanner
        title="Contact Us"
        breadcrumb="Home / Contact"
        image="/img/hero/Modern Sunlit Living Room Cutout.png"
      />

      <section className="mx-auto flex max-w-[1200px] flex-col items-center gap-12 px-4 py-12 sm:gap-16 sm:px-6 sm:py-16 lg:gap-20 lg:py-20">
        <AnimatedText
          as="h2"
          className="max-w-[680px] text-center font-heading text-[clamp(2rem,6vw,3.125rem)] leading-tight text-ivory"
        >
          We love meeting new people and helping them.
        </AnimatedText>

        <div className="flex w-full flex-col items-start gap-8 lg:flex-row lg:gap-14">
          <div className="flex w-full max-w-[500px] flex-col gap-7 rounded-[30px] bg-cream px-5 py-8 sm:rounded-[40px] sm:px-8 sm:py-10 lg:max-w-[349px] lg:gap-12 lg:rounded-[50px] lg:py-16">
            {details.map((d) => (
              <div key={d.label} className="flex min-w-0 items-center gap-3 sm:gap-4">
                <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-surface">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="#CA9A3E" strokeWidth="2" />
                  </svg>
                </span>
                <span className="min-w-0 break-all font-body text-[15px] text-body sm:text-[18px]">
                  {d.label}
                </span>
              </div>
            ))}
          </div>

          <ContactForm variant="full" className="max-w-none lg:flex-1" />
        </div>
      </section>

      {faqs.length > 0 && (
        <FaqAccordion
          heading="Frequently Asked Questions"
          items={faqs.map((faq) => ({ question: faq.question, answer: faq.answer ?? undefined }))}
          showImage={false}
        />
      )}

      <Newsletter />
    </>
  );
}
