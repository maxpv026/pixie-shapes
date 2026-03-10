import type { BaseShape } from '../shapes/BaseShape';

export interface ActiveShapeState {
  readonly view: BaseShape;
  velocityY: number;
}

export class PhysicsSystem {
  public static applyGravityStep(
    shapes: Map<string, ActiveShapeState>,
    gravity: number,
    deltaSeconds: number,
    playAreaHeight: number,
  ): string[] {
    const expiredShapeIds: string[] = [];

    for (const [shapeId, activeShape] of shapes) {
      activeShape.velocityY += gravity * deltaSeconds;
      const nextY = activeShape.view.y + activeShape.velocityY * deltaSeconds;

      activeShape.view.position.set(activeShape.view.x, nextY);

      if (nextY - activeShape.view.getHalfHeight() > playAreaHeight) {
        expiredShapeIds.push(shapeId);
      }
    }

    return expiredShapeIds;
  }
}
