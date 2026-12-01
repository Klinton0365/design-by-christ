import SocialIcons from "@/components/SocialIcons";
import AnimatedText from "@/components/AnimatedText";

const members = [
  { name: null },
  { name: null },
  {
    name: "Nattasha Julie",
    location: "Design, Australia",
    phone: "+1 (378) 400-1234",
    email: "julie@email.com",
  },
  { name: null },
];

export default function TeamStrip({
  heading = "Meet Our Team",
  bg = "bg-cream",
}: {
  heading?: string;
  bg?: string;
}) {
  return (
    <section className={`${bg} py-12 sm:py-16`}>
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-8 px-4 sm:gap-10 sm:px-6">
        <AnimatedText as="h2" className="font-heading text-[clamp(2rem,6vw,3.125rem)] text-ivory">
          {heading}
        </AnimatedText>
        <div className="grid w-full grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {members.map((m, i) =>
            m.name ? (
              <div
                key={i}
                className="flex min-h-[280px] flex-col items-center justify-center gap-5 border border-border bg-surface px-3 py-6 text-center sm:min-h-[340px] sm:px-5 lg:h-[433px] lg:px-6"
              >
                <p className="font-heading text-[25px] text-ivory">
                  {m.name}
                  <br />
                  <span className="font-body text-[18px] text-body">
                    {m.location}
                  </span>
                </p>
                <SocialIcons iconClassName="h-3.5 w-3.5" className="gap-6" />
                <p className="break-all font-body text-[13px] text-body sm:text-[16px]">
                  {m.phone}
                  <br />
                  {m.email}
                </p>
              </div>
            ) : (
              <div
                key={i}
                className="min-h-[280px] rounded-[22px] bg-placeholder sm:min-h-[340px] sm:rounded-[30px] lg:h-[433px]"
              />
            )
          )}
        </div>
      </div>
    </section>
  );
}
