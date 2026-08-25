import { about, experience } from "@/content";
import Reveal, { SectionHeading } from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="relative z-10 border-y border-line bg-bg"
      aria-label="About"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading index="002" label="about" title="The short version" />

        <div className="mt-12 grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <Reveal delay={0.1}>
            <div className="space-y-5 text-lg leading-relaxed text-text/90">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <p className="mt-8 font-mono text-xs leading-loose tracking-wide text-muted uppercase">
              {about.strengths.join("  ·  ")}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="rounded-lg border border-line bg-surface p-6 md:p-8">
              <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
                now
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold">
                {experience.role}
              </h3>
              <p className="mt-1 font-mono text-sm text-muted">
                {experience.company} · {experience.period}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
                {experience.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span aria-hidden className="mt-0.5 shrink-0 text-accent">
                      ▸
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
