import CountUp from "./CountUp";

const stats = [
  { value: 12, label: "Years Of Experience" },
  { value: 85, label: "Success Project" },
  { value: 15, label: "Active Project" },
  { value: 95, label: "Happy Customers" },
];

export default function Counter() {
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto grid max-w-[1100px] grid-cols-2 justify-items-center gap-x-4 gap-y-8 px-4 sm:gap-x-10 sm:px-6 lg:grid-cols-4 lg:gap-x-8">
        {stats.map((s, i) => (
          <div key={s.label} className="flex min-w-0 items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <CountUp
                from={0}
                to={s.value}
                duration={1.5}
                delay={i * 0.1}
                separator=","
                className="font-heading text-[clamp(2.5rem,10vw,5.3rem)] leading-none text-gold"
              />
              <span className="text-center font-body text-[13px] text-body sm:text-[16px] lg:text-[18px]">
                {s.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
