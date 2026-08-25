"use client";

import { useEffect, useRef, useState } from "react";
import { contact, identity } from "@/content";
import Reveal, { SectionHeading } from "./Reveal";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked — fall back to opening the mail client.
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className={`group rounded-full border px-6 py-3 font-mono text-sm transition-all duration-300 ${
        copied
          ? "border-accent bg-accent text-bg"
          : "border-line text-text hover:border-accent hover:text-accent"
      }`}
    >
      {copied ? "copied to clipboard ✓" : contact.email}
      {!copied && (
        <span aria-hidden className="ml-3 text-muted group-hover:text-accent">
          ⧉
        </span>
      )}
    </button>
  );
}

function PhoneReveal() {
  const [shown, setShown] = useState(false);
  // Assembled only on click — the number never exists in the served HTML.
  const number = () => contact.phoneParts.join(" ");
  const tel = () => contact.phoneParts.join("").replace(/\s/g, "");

  if (shown) {
    return (
      <a
        href={`tel:${tel()}`}
        className="link-under font-mono text-sm text-text"
      >
        {number()}
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={() => setShown(true)}
      className="link-under font-mono text-sm text-muted hover:text-text"
    >
      reveal phone number
    </button>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 border-t border-line bg-bg"
      aria-label="Contact"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-36">
        <SectionHeading index="005" label="contact" title="Run a query on me" />
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Hiring for AI engineering or full-stack roles? The fastest route
            is email — it lands in my inbox, not a form.
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <CopyEmail />
            <a
              href={`mailto:${contact.email}`}
              className="link-under text-sm text-muted hover:text-text"
            >
              or open mail app ↗
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-under font-mono text-sm text-text"
            >
              {contact.githubLabel} ↗
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-under font-mono text-sm text-text"
            >
              {contact.linkedinLabel} ↗
            </a>
            <a
              href={contact.resumeHref}
              download={contact.resumeFilename}
              className="link-under font-mono text-sm text-text"
            >
              résumé.pdf ↓
            </a>
            <PhoneReveal />
          </div>
        </Reveal>
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-8 font-mono text-xs text-muted md:flex-row md:items-center md:px-10">
          <p>
            © 2026 {identity.name} — designed &amp; built with Next.js, React
            Three Fiber &amp; Motion.
          </p>
          <p>
            every point in the field is a vector
            <span className="text-accent">_</span>
          </p>
        </div>
      </footer>
    </section>
  );
}
