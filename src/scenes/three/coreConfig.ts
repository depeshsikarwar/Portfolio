export interface LayerTransform {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
}

/**
 * Smoothstep helper for deterministic, reversible easing between two thresholds.
 */
export function smoothRange(p: number, start: number, end: number): number {
  const t = Math.min(1, Math.max(0, (p - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

/**
 * Computes a deterministic explosion curve across the 6 portfolio stages:
 * 0.00 - 0.12: Hero (assembled)
 * 0.12 - 0.28: About (initial top/bottom separation)
 * 0.28 - 0.48: Skills (internal optics & chiplets emerge)
 * 0.48 - 0.72: Projects (full exploded engineering view)
 * 0.72 - 0.86: Achievements (tilted inspection of silicon die & bus)
 * 0.86 - 1.00: Contact (organized convergence back toward compact state)
 */
export function computeExplosionFactor(progress: number): number {
  const open = smoothRange(progress, 0.06, 0.56);
  const close = smoothRange(progress, 0.80, 0.99);
  return open * (1 - close * 0.78);
}

export function computeInspectionTilt(progress: number): number {
  const rise = smoothRange(progress, 0.58, 0.76);
  const settle = smoothRange(progress, 0.84, 0.98);
  return rise * (1 - settle * 0.65);
}
