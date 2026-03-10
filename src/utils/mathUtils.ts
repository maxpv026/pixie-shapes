/**
 * Returns a random float in [min, max). Use for positions and continuous values.
 */
export function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/**
 * Returns a random integer in [min, max] inclusive.
 */
export function randomIntBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
