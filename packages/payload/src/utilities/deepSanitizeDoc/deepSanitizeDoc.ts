export function deepSanitizeDoc<T extends Record<string, any>>(doc: T, hidden = ["_id", "__v", "salt", "hash"]): Partial<T> {
  const res: any = {};
  for (const k of Object.keys(doc)) {
    if (!hidden.includes(k)) {
      res[k] = (typeof doc[k] === 'object' && doc[k] !== null && !Array.isArray(doc[k])) ? deepSanitizeDoc(doc[k], hidden) : doc[k];
    }
  }
  return res;
}