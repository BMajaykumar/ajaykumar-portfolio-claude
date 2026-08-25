import { contact } from "@/content";

const LINKS = [
  { href: "#work", label: "work" },
  { href: "#about", label: "about" },
  { href: "#stack", label: "stack" },
  { href: "#credentials", label: "credentials" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded bg-accent px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-bg/70 backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10"
        >
          <a
            href="#main"
            className="font-mono text-sm tracking-wide text-text"
          >
            <span className="text-accent">_</span>ajaykumar
          </a>
          <div className="flex items-center gap-6">
            <ul className="hidden items-center gap-6 sm:flex">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="link-under font-mono text-xs tracking-wider text-muted uppercase hover:text-text"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={contact.resumeHref}
              download={contact.resumeFilename}
              className="rounded-full border border-line px-4 py-1.5 font-mono text-xs tracking-wider text-text uppercase transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              résumé ↓
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
