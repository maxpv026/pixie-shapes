import type { CanvasView } from '../views/CanvasView';
import type { BaseShape } from '../shapes/BaseShape';
import { ShapeFactory } from '../shapes/ShapeFactory';
import { RandomShapeGenerator } from '../shapes/RandomShapeGenerator';
import { randomBetween } from '../utils/mathUtils';
import { SPAWN_TOP_OFFSET_PX } from '../config/gameConfig';

export type SpawnCallback = (shape: BaseShape, x: number, y: number) => void;

export class ShapeSpawner {
  private spawnAccumulator = 0;

  public constructor(
    private readonly canvasView: CanvasView,
    private readonly onSpawn: SpawnCallback,
  ) {}

  public updateAutoSpawn(shapesPerSecond: number, deltaSeconds: number): void {
    if (shapesPerSecond <= 0) {
      this.spawnAccumulator = 0;
      return;
    }

    this.spawnAccumulator += deltaSeconds * shapesPerSecond;

    while (this.spawnAccumulator >= 1) {
      this.spawnAccumulator -= 1;
      this.spawnShapeFromTop();
    }
  }

  public spawnAt(x: number, y: number): void {
    const config = RandomShapeGenerator.createRandomConfig();
    const shape = ShapeFactory.createShape(config);
    this.onSpawn(shape, x, y);
  }

  private spawnShapeFromTop(): void {
    const config = RandomShapeGenerator.createRandomConfig();
    const shape = ShapeFactory.createShape(config);

    const halfWidth = shape.getHalfWidth();
    const x = randomBetween(
      halfWidth,
      this.canvasView.getWidth() - halfWidth,
    );
    const y = -shape.getHalfHeight() - SPAWN_TOP_OFFSET_PX;

    this.onSpawn(shape, x, y);
  }
}

