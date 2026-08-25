import { skills } from "@/content";
import Reveal, { SectionHeading } from "./Reveal";

export default function Skills() {
  return (
    <section
      id="stack"
      className="relative z-10 border-y border-line bg-bg"
      aria-label="Technical skills"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading index="003" label="stack" title="What I work with" />
        <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, gi) => (
            <Reveal key={g.group} delay={gi * 0.05}>
              <h3 className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
                {g.group}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-line px-3.5 py-1.5 text-sm text-muted transition-colors duration-300 hover:border-accent/60 hover:text-text"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
