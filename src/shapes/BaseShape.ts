import { Graphics } from 'pixi.js';
import {
  AreaCalculator,
  type RegularPolygonSideCount,
} from '../utils/AreaCalculator';

export type ShapeType =
  | 'triangle'
  | 'quadrilateral'
  | 'pentagon'
  | 'hexagon'
  | 'circle'
  | 'ellipse';

export interface BaseShapeOptions {
  readonly shapeId: string;
  readonly color: number;
}

export abstract class BaseShape extends Graphics {
  public readonly shapeId: string;
  public readonly shapeType: ShapeType;

  private color: number;
  private area = 0;
  private leftExtent = 0;
  private rightExtent = 0;
  private topExtent = 0;
  private bottomExtent = 0;

  protected constructor(shapeType: ShapeType, options: BaseShapeOptions) {
    super();
    this.shapeId = options.shapeId;
    this.shapeType = shapeType;
    this.color = options.color;
  }

  public getArea(): number {
    return this.area;
  }

  public getLeftExtent(): number {
    return this.leftExtent;
  }

  public getRightExtent(): number {
    return this.rightExtent;
  }

  public getTopExtent(): number {
    return this.topExtent;
  }

  public getBottomExtent(): number {
    return this.bottomExtent;
  }

  public setColor(color: number): void {
    this.color = color;
    this.redraw();
  }

  protected getColor(): number {
    return this.color;
  }

  protected commitMetrics(area: number): void {
    this.area = area;

    // Cache explicit edge extents because some polygons are not vertically
    // centered around their local origin.
    const bounds = this.getLocalBounds();
    this.leftExtent = Math.max(0, -bounds.x);
    this.rightExtent = Math.max(0, bounds.x + bounds.width);
    this.topExtent = Math.max(0, -bounds.y);
    this.bottomExtent = Math.max(0, bounds.y + bounds.height);
  }

  protected drawCircleShape(radius: number): void {
    this.clear();
    this.circle(0, 0, radius)
      .fill({ color: this.color, alpha: 0.95 })
      .stroke({ color: 0x0f172a, width: 2 });
    this.commitMetrics(AreaCalculator.calculateCircleArea(radius));
  }

  protected drawEllipseShape(radiusX: number, radiusY: number): void {
    this.clear();
    this.ellipse(0, 0, radiusX, radiusY)
      .fill({ color: this.color, alpha: 0.95 })
      .stroke({ color: 0x0f172a, width: 2 });
    this.commitMetrics(AreaCalculator.calculateEllipseArea(radiusX, radiusY));
  }

  protected drawRegularPolygonShape(
    sideCount: RegularPolygonSideCount,
    radius: number,
    rotationOffset = -Math.PI / 2,
  ): void {
    this.clear();
    this.poly(this.createPolygonPoints(sideCount, radius, rotationOffset), true)
      .fill({ color: this.color, alpha: 0.95 })
      .stroke({ color: 0x0f172a, width: 2 });
    this.commitMetrics(
      AreaCalculator.calculateRegularPolygonArea(sideCount, radius),
    );
  }

  private createPolygonPoints(
    sideCount: RegularPolygonSideCount,
    radius: number,
    rotationOffset: number,
  ): number[] {
    const points: number[] = [];

    for (let index = 0; index < sideCount; index += 1) {
      const angle = rotationOffset + (index * Math.PI * 2) / sideCount;
      points.push(Math.cos(angle) * radius, Math.sin(angle) * radius);
    }

    return points;
  }

  protected abstract redraw(): void;
}

abstract class RegularPolygonShape extends BaseShape {
  protected readonly sideCount: RegularPolygonSideCount;
  protected readonly radius: number;
  protected readonly rotationOffset: number;

  protected constructor(
    shapeType: ShapeType,
    options: BaseShapeOptions,
    sideCount: RegularPolygonSideCount,
    radius: number,
    rotationOffset = -Math.PI / 2,
  ) {
    super(shapeType, options);
    this.sideCount = sideCount;
    this.radius = radius;
    this.rotationOffset = rotationOffset;
    this.redraw();
  }

  protected redraw(): void {
    this.drawRegularPolygonShape(
      this.sideCount,
      this.radius,
      this.rotationOffset,
    );
  }
}

export class TriangleShape extends RegularPolygonShape {
  public constructor(options: BaseShapeOptions, radius: number) {
    super('triangle', options, 3, radius);
  }
}

export class QuadrilateralShape extends RegularPolygonShape {
  public constructor(options: BaseShapeOptions, radius: number) {
    super('quadrilateral', options, 4, radius, -Math.PI / 4);
  }
}

export class PentagonShape extends RegularPolygonShape {
  public constructor(options: BaseShapeOptions, radius: number) {
    super('pentagon', options, 5, radius);
  }
}

export class HexagonShape extends RegularPolygonShape {
  public constructor(options: BaseShapeOptions, radius: number) {
    super('hexagon', options, 6, radius, 0);
  }
}

export class CircleShape extends BaseShape {
  public constructor(
    options: BaseShapeOptions,
    private readonly radius: number,
  ) {
    super('circle', options);
    this.redraw();
  }

  protected redraw(): void {
    this.drawCircleShape(this.radius);
  }
}

export class EllipseShape extends BaseShape {
  public constructor(
    options: BaseShapeOptions,
    private readonly radiusX: number,
    private readonly radiusY: number,
  ) {
    super('ellipse', options);
    this.redraw();
  }

  protected redraw(): void {
    this.drawEllipseShape(this.radiusX, this.radiusY);
  }
}
