export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Maps `v` from [inMin, inMax] to [outMin, outMax], clamped to the output range. */
export const mapRange = (
  v: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
) => {
  const t = clamp01((v - inMin) / (inMax - inMin));
  return lerp(outMin, outMax, t);
};
