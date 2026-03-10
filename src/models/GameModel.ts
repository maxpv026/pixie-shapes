import { GAME_DEFAULTS } from '../config/gameConfig';

export interface GameStateSnapshot {
  readonly gravity: number;
  readonly shapesPerSecond: number;
  readonly shapeCount: number;
  readonly totalArea: number;
}

export class GameModel {
  private gravity: number = GAME_DEFAULTS.gravity;
  private shapesPerSecond: number = GAME_DEFAULTS.shapesPerSecond;
  private shapeCount = 0;
  private totalArea = 0;

  public getGravity(): number {
    return this.gravity;
  }

  public getShapesPerSecond(): number {
    return this.shapesPerSecond;
  }

  public getShapeCount(): number {
    return this.shapeCount;
  }

  public getTotalArea(): number {
    return this.totalArea;
  }

  public increaseGravity(step = GAME_DEFAULTS.gravityStep): void {
    this.gravity = Math.min(GAME_DEFAULTS.gravityMax, this.gravity + step);
  }

  public decreaseGravity(step = GAME_DEFAULTS.gravityStep): void {
    this.gravity = Math.max(GAME_DEFAULTS.gravityMin, this.gravity - step);
  }

  public increaseShapesPerSecond(step = GAME_DEFAULTS.shapesPerSecondStep): void {
    this.shapesPerSecond = Math.min(GAME_DEFAULTS.shapesPerSecondMax, this.shapesPerSecond + step);
  }

  public decreaseShapesPerSecond(step = GAME_DEFAULTS.shapesPerSecondStep): void {
    this.shapesPerSecond = Math.max(GAME_DEFAULTS.shapesPerSecondMin, this.shapesPerSecond - step);
  }

  public setMetrics(shapeCount: number, totalArea: number): void {
    this.shapeCount = Math.max(0, shapeCount);
    this.totalArea = Math.max(0, totalArea);
  }

  public getSnapshot(): GameStateSnapshot {
    return {
      gravity: this.gravity,
      shapesPerSecond: this.shapesPerSecond,
      shapeCount: this.shapeCount,
      totalArea: this.totalArea,
    };
  }
}
