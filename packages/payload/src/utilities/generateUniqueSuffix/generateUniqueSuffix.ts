export function generateUniqueSuffix(base: string, existing: string[]): string {
  let val = base, count = 1;
  while (existing.includes(val)) { val = `${base}-${count++}`; }
  return val;
}