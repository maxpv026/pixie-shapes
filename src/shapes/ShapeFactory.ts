import {
  BaseShape,
  CircleShape,
  EllipseShape,
  HexagonShape,
  PentagonShape,
  QuadrilateralShape,
  TriangleShape,
} from './BaseShape';
import type { ShapeConfig } from './RandomShapeGenerator';

export class ShapeFactory {
  private static nextId = 0;

  public static createShape(config: ShapeConfig): BaseShape {
    const shapeId = `shape-${++this.nextId}`;

    switch (config.type) {
      case 'triangle':
        return new TriangleShape(
          { shapeId, color: config.color },
          config.radius,
        );
      case 'quadrilateral':
        return new QuadrilateralShape(
          { shapeId, color: config.color },
          config.radius,
        );
      case 'pentagon':
        return new PentagonShape(
          { shapeId, color: config.color },
          config.radius,
        );
      case 'hexagon':
        return new HexagonShape(
          { shapeId, color: config.color },
          config.radius,
        );
      case 'circle':
        return new CircleShape(
          { shapeId, color: config.color },
          config.radius,
        );
      case 'ellipse':
        return new EllipseShape(
          { shapeId, color: config.color },
          config.radiusX,
          config.radiusY,
        );
    }
  }
}

