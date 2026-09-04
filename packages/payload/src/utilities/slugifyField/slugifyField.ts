export function slugifyField(text: string, sep = "-"): string {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, sep).replace(new RegExp(`^${sep}+|${sep}+$`, 'g'), '');
}