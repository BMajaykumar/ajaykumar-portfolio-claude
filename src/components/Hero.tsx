"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { contact, identity } from "@/content";

const FieldRoot = dynamic(() => import("./field/FieldRoot"), { ssr: false });

type Status = "boot" | "live" | "formed" | "fallback";

function webglAvailable(): boolean {
  try {
    const cv = document.createElement("canvas");
    return !!(cv.getContext("webgl2") || cv.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Hero() {
  const [status, setStatus] = useState<Status>("boot");

  useEffect(() => {
    // Client-capability detection (matchMedia + WebGL) can only run after
    // hydration; a single mount-time setState is the intended pattern here.
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // ?static=1 — manual escape hatch to the no-WebGL hero.
    const forced = new URLSearchParams(window.location.search).has("static");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus(reduced || forced || !webglAvailable() ? "fallback" : "live");
  }, []);

  const fieldOn = status === "live" || status === "formed";
  // The DOM name renders instantly (LCP), then dissolves as the particles
  // converge and take over the word.
  const nameVisible = status !== "formed";

  return (
    <section className="relative min-h-svh" aria-label="Introduction">
      {fieldOn && (
        <FieldRoot
          onFormed={() => setStatus("formed")}
          onFail={() => setStatus("fallback")}
        />
      )}

      {/* Static texture for the reduced-motion / no-WebGL hero */}
      {status === "fallback" && (
        <div
          aria-hidden
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(62,240,140,0.16) 1px, transparent 1.5px), radial-gradient(circle, rgba(123,216,255,0.10) 1px, transparent 1.5px)",
            backgroundSize: "26px 26px, 42px 42px",
            backgroundPosition: "0 0, 13px 21px",
            maskImage:
              "radial-gradient(ellipse 90% 70% at 50% 40%, black 30%, transparent 100%)",
          }}
        />
      )}

      <h1 className="sr-only">
        {identity.name} — {identity.title}
      </h1>

      <div className="relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col justify-between px-6 pt-28 pb-10 md:px-10">
        {/* status line */}
        <div className="flex items-baseline justify-between font-mono text-[11px] tracking-wider text-muted uppercase">
          <span>
            {status === "formed"
              ? "retrieval live — move your cursor"
              : status === "fallback"
                ? "static mode"
                : "initializing embedding space…"}
          </span>
          <span className="hidden sm:inline">{identity.location}</span>
        </div>

        {/* the visual name — carried by particles once formed */}
        <div
          aria-hidden
          className="pointer-events-none select-none text-center transition-opacity duration-1000"
          style={{ opacity: nameVisible ? 1 : 0 }}
        >
          <p className="mb-3 font-mono text-xs tracking-[0.35em] text-accent uppercase">
            B M
          </p>
          <p className="font-display text-[clamp(2.6rem,10.5vw,9.5rem)] leading-[0.95] font-bold tracking-tight uppercase">
            {identity.heroWord}
          </p>
        </div>

        {/* bottom row: pitch + CTAs */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div
            className="max-w-xl"
            style={{
              textShadow: "0 0 24px rgba(6,9,9,0.9), 0 0 8px rgba(6,9,9,0.9)",
            }}
          >
            <p className="font-mono text-xs tracking-wider text-accent uppercase">
              {identity.roles.join(" / ")}
            </p>
            <p className="mt-3 text-lg leading-relaxed text-text md:text-xl">
              {identity.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-transform duration-300 hover:scale-[1.04] focus-visible:scale-[1.04]"
              >
                View the work ↓
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-under text-sm text-muted hover:text-text"
              >
                GitHub ↗
              </a>
              <a
                href={contact.resumeHref}
                download={contact.resumeFilename}
                className="link-under text-sm text-muted hover:text-text"
              >
                Résumé ↓
              </a>
            </div>
          </div>

          <div className="hidden font-mono text-[11px] leading-relaxed tracking-wider text-muted uppercase md:block md:text-right">
            <p>every point is a vector</p>
            <p>
              the cursor is the query<span className="text-accent">_</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
