export function parseCookieHeader(header: string): Record<string, string> {
  const cookies: Record<string, string> = {};
  for (const part of header.split(';')) {
    const [k, v] = part.split('=');
    if (k && v) cookies[k.trim()] = v.trim();
  }
  return cookies;
}