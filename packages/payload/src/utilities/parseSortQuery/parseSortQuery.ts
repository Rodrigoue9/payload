export function parseSortQuery(sortStr: string): Record<string, 1 | -1> {
  const res: Record<string, 1 | -1> = {};
  for (const field of sortStr.split(",")) {
    const clean = field.trim();
    if (clean.startsWith("-")) res[clean.slice(1)] = -1; else if (clean) res[clean] = 1;
  }
  return res;
}