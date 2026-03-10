export type RegularPolygonSideCount = 3 | 4 | 5 | 6;

export class AreaCalculator {
  public static calculateRegularPolygonArea(
    sideCount: RegularPolygonSideCount,
    radius: number,
  ): number {
    return 0.5 * sideCount * radius * radius * Math.sin((2 * Math.PI) / sideCount);
  }

  public static calculateCircleArea(radius: number): number {
    return Math.PI * radius * radius;
  }

  public static calculateEllipseArea(radiusX: number, radiusY: number): number {
    return Math.PI * radiusX * radiusY;
  }
}
