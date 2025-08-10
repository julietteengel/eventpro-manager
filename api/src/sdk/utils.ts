export function applyAdjustment(
  base: number,
  type: 'increase' | 'decrease',
  value: number,
  type_unit: '%' | 'unit'
): number {
  if (type_unit === '%') {
    if (type === 'increase') {
      return base * (1 + value / 100);
    } else {
      return base * (1 - value / 100);
    }
  } else {
    if (type === 'increase') {
      return base + value;
    } else {
      return base - value;
    }
  }
}
