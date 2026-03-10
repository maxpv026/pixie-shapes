/**
 * Pure aggregation: given an iterable of shape-like objects with getArea(),
 * returns total count and sum of areas. No side effects, no view or model.
 */
export interface ShapeLike {
  getArea(): number;
}

export function computeStatsFromShapes(
  shapes: Iterable<ShapeLike>,
): { count: number; totalArea: number } {
  let count = 0;
  let totalArea = 0;

  for (const shape of shapes) {
    count += 1;
    totalArea += shape.getArea();
  }

  return { count, totalArea };
}
