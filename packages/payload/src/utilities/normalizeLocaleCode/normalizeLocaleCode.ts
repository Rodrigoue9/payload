export function normalizeLocaleCode(tag: string): string {
  const parts = tag.trim().split(/[-_]/);
  if (parts.length === 1) return parts[0].toLowerCase();
  return `${parts[0].toLowerCase()}-${parts[1].toUpperCase()}`;
}