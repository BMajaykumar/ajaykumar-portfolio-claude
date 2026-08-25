import { contact, projects, type Project } from "@/content";
import Reveal, { SectionHeading } from "./Reveal";

/** The system, as a system — each project's data path in mono tokens. */
function PipelineStrip({ steps }: { steps: string[] }) {
  return (
    <div
      className="mt-6 flex items-center gap-2 overflow-x-auto pb-1 font-mono text-xs"
      aria-label="System pipeline"
    >
      {steps.map((s, i) => (
        <span key={s} className="flex shrink-0 items-center gap-2">
          {i > 0 && (
            <span aria-hidden className="text-muted">
              →
            </span>
          )}
          <span className="rounded border border-line bg-surface px-2.5 py-1 text-muted transition-colors duration-300 hover:border-accent/60 hover:text-accent">
            {s}
          </span>
        </span>
      ))}
    </div>
  );
}

function ProjectCase({ p }: { p: Project }) {
  return (
    <Reveal>
      <article
        className={`grid gap-6 border-t border-line py-14 md:grid-cols-[170px_1fr] md:gap-10 ${
          p.featured ? "border-t-accent/40" : ""
        }`}
      >
        <div className="flex items-baseline gap-4 font-mono text-xs tracking-wider text-muted uppercase md:flex-col md:gap-2">
          <span className="text-accent">{p.index}</span>
          <span>{p.year}</span>
          {p.featured && (
            <span className="rounded border border-accent/40 px-2 py-0.5 text-[10px] text-accent">
              featured build
            </span>
          )}
        </div>

        <div>
          <h3
            className={`font-display font-semibold tracking-tight ${
              p.featured
                ? "text-3xl md:text-5xl"
                : "text-2xl md:text-4xl"
            }`}
          >
            {p.title}
          </h3>
          <p className="mt-1 font-mono text-sm text-muted">{p.subtitle}</p>

          <p className="mt-5 max-w-2xl leading-relaxed text-text/90">
            {p.problem}
          </p>

          <ul className="mt-5 max-w-2xl space-y-2.5">
            {p.built.map((b) => (
              <li key={b} className="flex gap-3 leading-relaxed text-muted">
                <span aria-hidden className="mt-0.5 shrink-0 text-accent">
                  ▸
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <PipelineStrip steps={p.pipeline} />

          <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-xs text-muted">
            {p.stack.map((s, i) => (
              <span key={s}>
                {s}
                {i < p.stack.length - 1 && (
                  <span aria-hidden className="ml-2 text-line">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-under mt-6 inline-block text-sm text-accent"
          >
            code on GitHub ↗
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section
      id="work"
      className="relative z-10 border-y border-line bg-bg"
      aria-label="Selected projects"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading index="001" label="work" title="Selected systems" />
        <p className="mt-4 mb-12 max-w-xl leading-relaxed text-muted">
          Three production builds — an AI platform, a RAG pipeline, and a
          full-stack marketplace. Every claim below is real; nothing is
          padded.
        </p>
        {projects.map((p) => (
          <ProjectCase key={p.index} p={p} />
        ))}
      </div>
    </section>
  );
}
