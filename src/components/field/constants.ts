/**
 * Shared math for the latent field.
 * One perspective camera, fixed at CAM_Z looking at the origin — all
 * screen<->world conversions below assume the z=0 plane.
 */

export const FOV = 40;
export const CAM_Z = 10;

/** World radius of the "query vector" influence around the cursor. */
export const QUERY_RADIUS = 1.2;

/** Half the visible world height at z=0. */
export function halfH(): number {
  return Math.tan((FOV / 2) * (Math.PI / 180)) * CAM_Z;
}

export function screenToWorld(
  px: number,
  py: number,
  w: number,
  h: number,
): { x: number; y: number } {
  const hh = halfH();
  const hw = hh * (w / h);
  return {
    x: ((px / w) * 2 - 1) * hw,
    y: -((py / h) * 2 - 1) * hh,
  };
}

export function worldToScreen(
  wx: number,
  wy: number,
  w: number,
  h: number,
): { x: number; y: number } {
  const hh = halfH();
  const hw = hh * (w / h);
  return {
    x: ((wx / hw) * 0.5 + 0.5) * w,
    y: (-(wy / hh) * 0.5 + 0.5) * h,
  };
}

/**
 * Mutable state shared between the DOM overlay loop (FieldRoot) and the
 * WebGL render loop (Scene). Written every frame — deliberately not React
 * state.
 */
export interface FieldState {
  /** Query position, screen px (already smoothed). */
  qx: number;
  qy: number;
  /** 0..1 — how present the query interaction is. */
  active: number;
  /** 0..1 — scroll-driven dispersal of the field. */
  scatter: number;
}

export function createFieldState(): FieldState {
  return { qx: -9999, qy: -9999, active: 0, scatter: 0 };
}
