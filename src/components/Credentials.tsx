import { certifications, education } from "@/content";
import Reveal, { SectionHeading } from "./Reveal";

export default function Credentials() {
  const featured = certifications.find((c) => c.featured);
  const anthropic = certifications.filter(
    (c) => c.issuer === "Anthropic" && !c.featured,
  );
  const rest = certifications.filter(
    (c) => c.issuer !== "Anthropic" && !c.featured,
  );

  return (
    <section
      id="credentials"
      className="relative z-10 border-y border-line bg-bg"
      aria-label="Certifications and education"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading
          index="004"
          label="credentials"
          title="Certified, not just curious"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featured && (
            <Reveal className="lg:col-span-1">
              <div className="h-full rounded-lg border border-accent/40 bg-surface p-6 md:p-8">
                <p className="font-mono text-[10px] tracking-[0.25em] text-accent uppercase">
                  featured certification
                </p>
                <h3 className="mt-4 font-display text-2xl leading-snug font-semibold">
                  {featured.title}
                </h3>
                <p className="mt-3 font-mono text-sm text-muted">
                  {featured.issuer}
                  {featured.period && ` · ${featured.period}`}
                </p>
              </div>
            </Reveal>
          )}

          <Reveal delay={0.08} className="lg:col-span-1">
            <div className="h-full rounded-lg border border-line bg-surface p-6 md:p-8">
              <p className="font-mono text-[10px] tracking-[0.25em] text-accent-2 uppercase">
                anthropic × {anthropic.length}
              </p>
              <ul className="mt-4 space-y-3">
                {anthropic.map((c) => (
                  <li key={c.title} className="flex gap-3 text-sm text-text/90">
                    <span aria-hidden className="mt-0.5 shrink-0 text-accent-2">
                      ▸
                    </span>
                    {c.title}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.16} className="lg:col-span-1">
            <div className="flex h-full flex-col justify-between gap-8 rounded-lg border border-line bg-surface p-6 md:p-8">
              <div>
                <p className="font-mono text-[10px] tracking-[0.25em] text-muted uppercase">
                  also certified
                </p>
                <ul className="mt-4 space-y-3">
                  {rest.map((c) => (
                    <li key={c.title} className="text-sm text-text/90">
                      {c.title}
                      <span className="block font-mono text-xs text-muted">
                        {c.issuer}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-line pt-5">
                <p className="font-mono text-[10px] tracking-[0.25em] text-muted uppercase">
                  education
                </p>
                <p className="mt-2 text-sm text-text/90">{education.degree}</p>
                <p className="font-mono text-xs text-muted">
                  {education.school} · {education.period} · {education.gpa}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
