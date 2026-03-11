export class StatSummaryView {
  public constructor(
    private readonly shapeCountField: HTMLInputElement,
    private readonly totalAreaField: HTMLInputElement,
  ) {}

  public update(shapeCount: number, totalArea: number): void {
    this.shapeCountField.value = String(shapeCount);
    this.totalAreaField.value = `${Math.round(totalArea).toLocaleString()} px^2`;
  }
}
