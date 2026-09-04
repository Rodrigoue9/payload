export function parseWhereQueryFilter(field: string, op: string, val: any): Record<string, any> {
  const allowedOps = ["equals", "not_equals", "in", "not_in", "greater_than", "less_than", "like"];
  if (!allowedOps.includes(op)) return { [field]: { equals: val } };
  return { [field]: { [op]: val } };
}