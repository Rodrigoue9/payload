export function clampNumberField(val: number, min = 0, max = 100): number {
  return Math.min(Math.max(val, min), max);
}