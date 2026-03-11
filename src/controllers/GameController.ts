import { Ticker } from 'pixi.js';
import { GameModel } from '../models/GameModel';
import type { BaseShape, ShapeType } from '../shapes/BaseShape';
import { RandomShapeGenerator } from '../shapes/RandomShapeGenerator';
import { CanvasView } from '../views/CanvasView';
import type { CanvasPointerPosition } from '../views/CanvasView';
import { UIView } from '../views/UIView';
import { computeStatsFromShapes } from '../utils/statsAggregator';
import { PhysicsSystem, type ActiveShapeState } from './PhysicsSystem';
import { ShapeSpawner } from './ShapeSpawner';

export class GameController {
  private readonly ticker = new Ticker();
  private readonly activeShapes = new Map<string, ActiveShapeState>();
  private readonly spawner: ShapeSpawner;

  public constructor(
    private readonly model: GameModel,
    private readonly canvasView: CanvasView,
    private readonly uiView: UIView,
  ) {
    this.spawner = new ShapeSpawner(this.canvasView, (shape, x, y) => {
      this.addShape(shape, x, y);
    });
  }

  public initialize(): void {
    this.bindUiEvents();
    this.bindCanvasEvents();
    this.refreshControls();
    this.refreshStats();

    this.ticker.add(this.update, this);
    this.ticker.start();
  }

  public destroy(): void {
    this.ticker.stop();
    this.ticker.destroy();
    this.canvasView.destroy();
  }

  private bindUiEvents(): void {
    this.uiView.onDecreaseShapesPerSecond(() => {
      this.model.decreaseShapesPerSecond();
      this.refreshControls();
    });

    this.uiView.onIncreaseShapesPerSecond(() => {
      this.model.increaseShapesPerSecond();
      this.refreshControls();
    });

    this.uiView.onDecreaseGravity(() => {
      this.model.decreaseGravity();
      this.refreshControls();
    });

    this.uiView.onIncreaseGravity(() => {
      this.model.increaseGravity();
      this.refreshControls();
    });
  }

  private bindCanvasEvents(): void {
    this.canvasView.onBackgroundClick((position) => {
      this.spawnInteractiveShape(position);
    });

    this.canvasView.onShapePrimaryClick((shape) => {
      this.recolorShapeFamily(shape.shapeType);
    });

    this.canvasView.onShapeSecondaryClick((shape) => {
      this.recolorShapeFamily(shape.shapeType);
    });
  }

  private update(): void {
    const deltaSeconds = this.ticker.deltaMS / 1000;
    const gravity = this.model.getGravity();

    this.spawner.updateAutoSpawn(
      this.model.getShapesPerSecond(),
      deltaSeconds,
    );

    const expiredShapeIds = PhysicsSystem.applyGravityStep(
      this.activeShapes,
      gravity,
      deltaSeconds,
      this.canvasView.getHeight(),
    );

    expiredShapeIds.forEach((shapeId) => {
      this.removeShape(shapeId);
    });

    this.refreshStats();
  }

  private spawnInteractiveShape(position: CanvasPointerPosition): void {
    this.spawner.spawnAt(position.x, position.y);
  }

  private addShape(shape: BaseShape, x: number, y: number): void {
    this.canvasView.updateShapePosition(shape, x, y);
    this.canvasView.addShape(shape);
    this.activeShapes.set(shape.shapeId, { view: shape, velocityY: 0 });
    this.refreshStats();
  }

  private removeShape(shapeId: string): void {
    const activeShape = this.activeShapes.get(shapeId);

    if (!activeShape) {
      return;
    }

    this.activeShapes.delete(shapeId);
    this.canvasView.removeShape(activeShape.view);
    this.refreshStats();
  }

  private recolorShapeFamily(shapeType: ShapeType): void {
    const nextColor = RandomShapeGenerator.createRandomColor();

    for (const { view } of this.activeShapes.values()) {
      if (view.shapeType === shapeType) {
        view.setColor(nextColor);
      }
    }
  }

  private refreshControls(): void {
    const snapshot = this.model.getSnapshot();
    this.uiView.updateControls(
      snapshot.shapesPerSecond.toString(),
      snapshot.gravity.toString(),
    );
  }

  private refreshStats(): void {
    const views = Array.from(
      this.activeShapes.values(),
      (activeShape) => activeShape.view,
    ).filter((shape) => this.isShapeVisible(shape));
    const { count, totalArea } = computeStatsFromShapes(views);
    this.model.setMetrics(count, totalArea);
    const snapshot = this.model.getSnapshot();
    this.uiView.updateStats(snapshot.shapeCount, snapshot.totalArea);
  }

  private isShapeVisible(shape: BaseShape): boolean {
    return (
      shape.x + shape.getRightExtent() >= 0 &&
      shape.x - shape.getLeftExtent() <= this.canvasView.getWidth() &&
      shape.y + shape.getBottomExtent() >= 0 &&
      shape.y - shape.getTopExtent() <= this.canvasView.getHeight()
    );
  }
}
