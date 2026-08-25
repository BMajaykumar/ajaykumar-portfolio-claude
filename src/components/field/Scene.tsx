"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, advance, useFrame, useThree } from "@react-three/fiber";
import {
  CAM_Z,
  FOV,
  QUERY_RADIUS,
  halfH,
  screenToWorld,
  type FieldState,
} from "./constants";
import { sampleWord } from "./sampleText";

const VERT = /* glsl */ `
attribute vec3 aStart;
attribute vec3 aTarget;
attribute float aSeed;
attribute float aKind; // 1 = letterform particle, 0 = ambient cloud

uniform float uTime;
uniform float uForm;     // 0..1 formation progress
uniform float uScatter;  // 0..1 scroll dispersal
uniform vec2  uMouse;    // world xy of the query vector
uniform float uActive;   // 0..1 query presence
uniform float uSize;
uniform float uPR;

varying float vGlow;
varying float vSeed;
varying float vKind;

float ease(float t) { return t * t * (3.0 - 2.0 * t); }

void main() {
  // Staggered formation: each particle starts converging at its own moment.
  float f = ease(clamp(uForm * 1.5 - aSeed * 0.5, 0.0, 1.0));
  vec3 pos = mix(aStart, aTarget, f);

  // Idle drift — the space breathes.
  float amp = mix(0.05, 0.016, aKind);
  pos.x += sin(uTime * 0.42 + aSeed * 43.7) * amp;
  pos.y += cos(uTime * 0.31 + aSeed * 91.3) * amp;
  pos.z += sin(uTime * 0.23 + aSeed * 17.9) * amp;

  // Scroll dispersal: blow the field back out into a wide dim cloud.
  vec3 scattered = aStart * 1.55;
  pos = mix(pos, scattered, ease(uScatter));

  // The query vector: nearby points are retrieved — pulled in and lit up.
  vec2 toQuery = uMouse - pos.xy;
  float d = length(toQuery);
  float infl = smoothstep(${QUERY_RADIUS.toFixed(2)}, 0.0, d)
             * uActive * (1.0 - ease(uScatter)) * f;
  pos.xy += normalize(toQuery + 1e-4) * infl * 0.4;

  vGlow = infl;
  vSeed = aSeed;
  vKind = aKind;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  float base = uSize * mix(0.7, 1.0, aKind) * (0.75 + aSeed * 0.5);
  gl_PointSize = base * uPR * (1.0 + vGlow * 1.8) * (10.0 / -mv.z);
}
`;

const FRAG = /* glsl */ `
precision mediump float;

uniform vec3  uColA;
uniform vec3  uColB;
uniform float uDim;

varying float vGlow;
varying float vSeed;
varying float vKind;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float disc = smoothstep(0.5, 0.08, d);
  vec3 col = mix(uColA, uColB, smoothstep(0.2, 0.9, vSeed));
  col = mix(col, vec3(1.0), vGlow * 0.6);
  float alpha = disc * mix(0.16, 0.5, vKind) * (1.0 + vGlow * 1.4);
  gl_FragColor = vec4(col, alpha * uDim);
}
`;

interface GeomData {
  start: Float32Array;
  target: Float32Array;
  seed: Float32Array;
  kind: Float32Array;
  count: number;
}

function Particles({
  state,
  word,
  onFormed,
}: {
  state: FieldState;
  word: string;
  onFormed: () => void;
}) {
  const { size } = useThree();
  const [data, setData] = useState<GeomData | null>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const formStart = useRef<number | null>(null);
  const formedFired = useRef(false);
  // Resample only when the viewport bucket actually changes.
  const bucket = Math.round(size.width / 220);

  useEffect(() => {
    let alive = true;
    (async () => {
      const hh = halfH();
      const hw = hh * (size.width / size.height);
      const isMobile = size.width < 768;
      const count = isMobile ? 6500 : 16000;
      const textWidth = Math.min(hw * 2 * 0.9, 8.8);
      const yCenter = isMobile ? 0.9 : 0.35;
      let pts: Float32Array;
      try {
        pts = await sampleWord(word, textWidth, yCenter);
      } catch {
        pts = new Float32Array(0);
      }
      if (!alive) return;

      const nPts = pts.length / 2;
      const textFrac = nPts > 0 ? 0.74 : 0;
      const start = new Float32Array(count * 3);
      const target = new Float32Array(count * 3);
      const seed = new Float32Array(count);
      const kind = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        seed[i] = Math.random();
        // Start: a rough shell far outside the view.
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        const r = 5.5 + Math.random() * 4.5;
        start[i * 3] = Math.sin(ph) * Math.cos(th) * r * 1.4;
        start[i * 3 + 1] = Math.sin(ph) * Math.sin(th) * r;
        start[i * 3 + 2] = Math.cos(ph) * r * 0.6 - 1.0;

        if (i < count * textFrac) {
          const j = (Math.random() * nPts) | 0;
          target[i * 3] = pts[j * 2] + (Math.random() - 0.5) * 0.03;
          target[i * 3 + 1] = pts[j * 2 + 1] + (Math.random() - 0.5) * 0.03;
          target[i * 3 + 2] = (Math.random() - 0.5) * 0.35;
          kind[i] = 1;
        } else {
          target[i * 3] = (Math.random() - 0.5) * hw * 2.5;
          target[i * 3 + 1] = (Math.random() - 0.5) * hh * 2.3;
          target[i * 3 + 2] = -1.8 + Math.random() * 2.4;
          kind[i] = 0;
        }
      }
      setData({ start, target, seed, kind, count });
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word, bucket]);

  const geometry = useMemo(() => {
    if (!data) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(data.start, 3));
    g.setAttribute("aStart", new THREE.BufferAttribute(data.start, 3));
    g.setAttribute("aTarget", new THREE.BufferAttribute(data.target, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(data.seed, 1));
    g.setAttribute("aKind", new THREE.BufferAttribute(data.kind, 1));
    // The cloud spans the view — skip per-frame culling checks entirely.
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 50);
    return g;
  }, [data]);

  useEffect(() => () => geometry?.dispose(), [geometry]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uForm: { value: 0 },
      uScatter: { value: 0 },
      uMouse: { value: new THREE.Vector2(999, 999) },
      uActive: { value: 0 },
      uSize: { value: 2.6 },
      uPR: { value: 1 },
      uDim: { value: 1 },
      uColA: { value: new THREE.Color("#3ef08c") },
      uColB: { value: new THREE.Color("#7bd8ff") },
    }),
    [],
  );

  useFrame(({ clock, gl }, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    const u = mat.uniforms;
    const t = clock.elapsedTime;
    u.uTime.value = t;
    u.uPR.value = gl.getPixelRatio();

    if (data && formStart.current === null) {
      formStart.current = t + 0.1;
    }
    if (formStart.current !== null) {
      const f = Math.min(Math.max((t - formStart.current) / 2.4, 0), 1);
      u.uForm.value = f;
      if (!formedFired.current && f > 0.02) {
        formedFired.current = true;
        onFormed();
      }
    }

    // Smooth everything toward the shared state.
    const k = Math.min(1, delta * 5);
    u.uScatter.value += (state.scatter - u.uScatter.value) * k;
    u.uDim.value = 1 - u.uScatter.value * 0.68;
    u.uActive.value += (state.active - u.uActive.value) * k;

    const wpos = screenToWorld(state.qx, state.qy, size.width, size.height);
    const m = u.uMouse.value as THREE.Vector2;
    m.x += (wpos.x - m.x) * Math.min(1, delta * 7);
    m.y += (wpos.y - m.y) * Math.min(1, delta * 7);
  });

  if (!geometry) return null;
  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Minimal clock implementing the THREE.Clock surface R3F consumes —
 * THREE.Clock itself is deprecated and warns on construction.
 */
class FrameClock {
  autoStart = true;
  running = true;
  elapsedTime = 0;
  private last = performance.now();
  start() {
    this.running = true;
    this.last = performance.now();
  }
  stop() {
    this.running = false;
  }
  getElapsedTime() {
    this.getDelta();
    return this.elapsedTime;
  }
  getDelta() {
    const now = performance.now();
    const d = this.running ? (now - this.last) / 1000 : 0;
    this.last = now;
    this.elapsedTime += d;
    return d;
  }
}

/**
 * Dev/verification hook: `?pump=1` drives frames from a timer instead of
 * rAF, so the field still renders in environments that suspend rAF
 * (embedded/hidden webviews). Harmless in production.
 */
function usePump(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const id = setInterval(() => {
      (window as unknown as Record<string, number>).__pumped =
        ((window as unknown as Record<string, number>).__pumped ?? 0) + 1;
      advance(performance.now());
    }, 120);
    return () => clearInterval(id);
  }, [enabled]);
}

export default function Scene({
  state,
  word,
  onFormed,
}: {
  state: FieldState;
  word: string;
  onFormed: () => void;
}) {
  const pump =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).has("pump");
  usePump(pump);
  return (
    <Canvas
      frameloop={pump ? "never" : "always"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, CAM_Z], fov: FOV, near: 0.1, far: 60 }}
      clock={new FrameClock() as unknown as THREE.Clock}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
        // Keeps the drawing buffer readable — screenshots of the field work
        // (share-ability beats the negligible cost at this particle count).
        preserveDrawingBuffer: true,
      }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <Particles state={state} word={word} onFormed={onFormed} />
    </Canvas>
  );
}
