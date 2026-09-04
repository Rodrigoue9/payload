export function validateSvgSanitized(svg: string): boolean {
  return !/<script|onload|onerror|onclick|javascript:/i.test(svg);
}