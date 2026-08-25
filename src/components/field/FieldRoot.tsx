"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { fieldConcepts, identity } from "@/content";
import {
  QUERY_RADIUS,
  createFieldState,
  halfH,
  screenToWorld,
  worldToScreen,
} from "./constants";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const MAX_LABELS = 3;

/**
 * Frame-loop store shared by the DOM overlay rAF and the WebGL render loop.
 * Deliberately lives outside React state — it is written every frame and
 * never drives a re-render. Module scope is safe: the field mounts once.
 */
const state = createFieldState();

interface Concept {
  term: string;
  wx: number;
  wy: number;
}

/**
 * Owns the whole "cursor as query vector" interaction:
 *  - tracks the real pointer; when idle, an autonomous query drifts through
 *    the field so the mechanic demonstrates itself (and works untouched on
 *    mobile),
 *  - renders the query ring + nearest-concept "retrieval" labels as pooled
 *    DOM nodes mutated directly in rAF — zero React churn per frame,
 *  - maps scroll to the field's dispersal.
 */
export default function FieldRoot({
  onFormed,
  onFail,
}: {
  onFormed: () => void;
  onFail: () => void;
}) {
  const formedRef = useRef(false);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    let lastPointerT = -1e9;
    const pointer = { x: -9999, y: -9999 };
    let concepts: Concept[] = [];

    const layoutConcepts = () => {
      // Spread concept vectors through the letterform region with a
      // golden-angle distribution — even, but not grid-like.
      const hh = halfH();
      const hw = hh * (window.innerWidth / window.innerHeight);
      const mobile = window.innerWidth < 768;
      const cy = mobile ? 0.9 : 0.35;
      const rx = Math.min(hw * 0.62, 4.6);
      const ry = mobile ? 2.2 : 1.7;
      concepts = fieldConcepts.map((term, i) => {
        const a = i * 2.399963; // golden angle
        const r = Math.sqrt((i + 0.5) / fieldConcepts.length);
        return {
          term,
          wx: Math.cos(a) * r * rx,
          wy: cy + Math.sin(a) * r * ry,
        };
      });
    };
    layoutConcepts();

    const onPointer = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      lastPointerT = performance.now();
    };
    const onScroll = () => {
      state.scatter = Math.min(
        1,
        Math.max(0, window.scrollY / (window.innerHeight * 0.9)),
      );
    };
    const onResize = () => {
      layoutConcepts();
      onScroll();
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    const step = (now: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const idle = now - lastPointerT > 3500;
      const mobile = w < 768;

      // Target: the real pointer, or an autonomous drifting query when idle.
      let tx: number, ty: number;
      if (idle) {
        const t = now / 1000;
        const c = worldToScreen(0, mobile ? 0.9 : 0.35, w, h);
        tx = c.x + Math.sin(t * 0.31) * w * 0.3;
        ty = c.y + Math.sin(t * 0.23 + 1.7) * h * 0.16;
      } else {
        tx = pointer.x;
        ty = pointer.y;
      }
      if (state.qx < -5000) {
        state.qx = tx;
        state.qy = ty;
      }
      const k = idle ? 0.03 : 0.16;
      state.qx += (tx - state.qx) * k;
      state.qy += (ty - state.qy) * k;
      state.active = formedRef.current
        ? 1 - Math.min(1, state.scatter * 2)
        : 0;

      // --- query ring ---
      const ring = ringRef.current;
      if (ring) {
        const rpx = (QUERY_RADIUS / halfH()) * (h / 2);
        ring.style.width = `${rpx * 2}px`;
        ring.style.height = `${rpx * 2}px`;
        ring.style.transform = `translate3d(${state.qx - rpx}px, ${state.qy - rpx}px, 0)`;
        ring.style.opacity = String(0.9 * state.active);
      }

      // --- retrieval labels: nearest concepts inside the query radius ---
      const q = screenToWorld(state.qx, state.qy, w, h);
      const hits = concepts
        .map((c) => ({ c, d: Math.hypot(c.wx - q.x, c.wy - q.y) }))
        .filter((r) => r.d < QUERY_RADIUS)
        .sort((a, b) => a.d - b.d)
        .slice(0, MAX_LABELS);

      for (let i = 0; i < MAX_LABELS; i++) {
        const el = labelRefs.current[i];
        if (!el) continue;
        const hit = hits[i];
        if (!hit || state.active < 0.05) {
          el.style.opacity = "0";
          continue;
        }
        const s = worldToScreen(hit.c.wx, hit.c.wy, w, h);
        const rel = 1 - hit.d / QUERY_RADIUS;
        el.style.transform = `translate3d(${s.x + 12}px, ${s.y - 24}px, 0)`;
        el.style.opacity = String(Math.min(1, rel * 1.6) * state.active);
        const simEl = el.firstElementChild as HTMLElement | null;
        const termEl = el.lastElementChild as HTMLElement | null;
        if (simEl) simEl.textContent = `sim ${(0.55 + rel * 0.44).toFixed(2)}`;
        if (termEl) termEl.textContent = hit.c.term;
      }
    };

    // `?pump=1` — timer-driven frames for environments that suspend rAF.
    const pump = new URLSearchParams(window.location.search).has("pump");
    let interval: ReturnType<typeof setInterval> | null = null;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      step(now);
    };
    if (pump) interval = setInterval(() => step(performance.now()), 120);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      if (interval) clearInterval(interval);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const handleFormed = () => {
    formedRef.current = true;
    onFormed();
  };

  return (
    <>
      <div className="fixed inset-0 z-0" aria-hidden>
        <SceneBoundary onFail={onFail}>
          <Scene
            state={state}
            word={identity.heroWord}
            onFormed={handleFormed}
          />
        </SceneBoundary>
      </div>
      <div ref={ringRef} className="query-ring" aria-hidden />
      {Array.from({ length: MAX_LABELS }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            labelRefs.current[i] = el;
          }}
          className="concept-label"
          aria-hidden
        >
          <span className="sim" />
          <span />
        </div>
      ))}
    </>
  );
}

/** Catches WebGL/scene crashes so the hero can fall back to static type. */
class SceneBoundary extends React.Component<
  { children: React.ReactNode; onFail: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
