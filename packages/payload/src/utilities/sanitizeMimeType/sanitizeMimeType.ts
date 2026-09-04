export function sanitizeMimeType(mime: string, allowed = ["image/jpeg", "image/png", "image/webp", "application/pdf"]): boolean {
  return allowed.includes(mime.toLowerCase().trim());
}