export function validateArrayMinMax(arr: any[], min = 0, max = 100): boolean {
  return arr.length >= min && arr.length <= max;
}