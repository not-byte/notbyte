import ContactLink from "@/components/shared/ContactLink";

const options = [
  {
    question: "Is this worth automating?",
    title: "Automation audit",
    description:
      "We map one task, including the exceptions. You get a cost estimate and a recommendation based on the time your team spends on it today.",
  },
  {
    question: "Will it work with our data?",
    title: "Working prototype",
    description:
      "Use sample data to test a routine case and an exception. Compare the time and corrections with what it takes to do both by hand.",
  },
  {
    question: "Can our team run it?",
    title: "Production rollout",
    description:
      "We connect your tools and roll out to one team first. Together we test recovery, document how to run it and agree who responds to alerts.",
  },
];

export default function StartSmall() {
  return (
    <section id="start" aria-labelledby="start-heading" className="site-frame grid gap-y-9 px-[var(--gutter)] py-[clamp(48px,6vw,92px)] md:grid-cols-[1fr_auto] md:items-center md:gap-x-5">
      <div>
        <h2 id="start-heading" className="text-[clamp(32px,2.85vw,44px)] font-medium leading-tight tracking-[-0.045em]">
          Start small<span className="text-royal dark:text-coral">.</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted)]">
          Pick one task your team repeats. Start with the question you need answered.
        </p>
      </div>
      <ul className="col-span-full grid gap-8 md:row-start-2 md:grid-cols-3 lg:gap-14">
        {options.map(({ title, question, description }) => (
          <li key={title}>
            <p className="text-sm text-royal dark:text-coral">{question}</p>
            <h3 className="mb-3 mt-2 text-[clamp(20px,1.7vw,26px)] font-medium tracking-tight">{title}</h3>
            <p className="max-w-[48ch] text-sm leading-relaxed text-[color:var(--muted)]">{description}</p>
          </li>
        ))}
      </ul>
      <ContactLink label="Talk through a task" className="h-10 justify-self-start px-5 text-sm md:col-start-2 md:row-start-1" />
    </section>
  );
}
