import type { ShapeType } from './BaseShape';
import { randomIntBetween } from '../utils/mathUtils';
import { SHAPE_SIZE_BOUNDS } from '../config/gameConfig';

export type ShapeConfig =
  | {
      readonly type: 'triangle' | 'quadrilateral' | 'pentagon' | 'hexagon';
      readonly color: number;
      readonly radius: number;
    }
  | {
      readonly type: 'circle';
      readonly color: number;
      readonly radius: number;
    }
  | {
      readonly type: 'ellipse';
      readonly color: number;
      readonly radiusX: number;
      readonly radiusY: number;
    };

export class RandomShapeGenerator {
  private static readonly polygonTypes: Extract<
    ShapeType,
    'triangle' | 'quadrilateral' | 'pentagon' | 'hexagon'
  >[] = ['triangle', 'quadrilateral', 'pentagon', 'hexagon'];

  public static createRandomConfig(): ShapeConfig {
    const type = this.pickRandomType();
    const color = this.createRandomColor();
    const b = SHAPE_SIZE_BOUNDS;

    switch (type) {
      case 'triangle':
        return {
          type,
          color,
          radius: randomIntBetween(b.triangle.min, b.triangle.max),
        };
      case 'quadrilateral':
        return {
          type,
          color,
          radius: randomIntBetween(b.quadrilateral.min, b.quadrilateral.max),
        };
      case 'pentagon':
        return {
          type,
          color,
          radius: randomIntBetween(b.pentagon.min, b.pentagon.max),
        };
      case 'hexagon':
        return {
          type,
          color,
          radius: randomIntBetween(b.hexagon.min, b.hexagon.max),
        };
      case 'circle':
        return {
          type,
          color,
          radius: randomIntBetween(b.circle.min, b.circle.max),
        };
      case 'ellipse':
        return {
          type,
          color,
          radiusX: randomIntBetween(b.ellipseX.min, b.ellipseX.max),
          radiusY: randomIntBetween(b.ellipseY.min, b.ellipseY.max),
        };
    }
  }

  public static createRandomColor(): number {
    const channel = (): number => Math.floor(80 + Math.random() * 150);

    return (channel() << 16) | (channel() << 8) | channel();
  }

  private static pickRandomType(): ShapeType {
    const types: ShapeType[] = [
      ...this.polygonTypes,
      'circle',
      'ellipse',
    ];

    const index = Math.floor(Math.random() * types.length);
    return types[index]!;
  }
}

