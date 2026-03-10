/**
 * Centralized game constants. No logic — only values used by model, spawner, and generator.
 */

export const GAME_DEFAULTS = {
  gravity: 700,
  gravityStep: 100,
  gravityMin: 0,
  gravityMax: 2000,
  shapesPerSecond: 2,
  shapesPerSecondStep: 1,
  shapesPerSecondMin: 0,
  shapesPerSecondMax: 20,
} as const;

/** Vertical offset (px) above the play area when spawning from top. */
export const SPAWN_TOP_OFFSET_PX = 4;

/** Bounds for random shape dimensions [min, max] inclusive (radius or half-axis). */
export const SHAPE_SIZE_BOUNDS = {
  triangle: { min: 22, max: 42 },
  quadrilateral: { min: 22, max: 40 },
  pentagon: { min: 22, max: 40 },
  hexagon: { min: 22, max: 38 },
  circle: { min: 16, max: 34 },
  ellipseX: { min: 20, max: 40 },
  ellipseY: { min: 14, max: 30 },
} as const;
