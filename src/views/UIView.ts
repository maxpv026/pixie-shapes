type ButtonHandler = () => void;

export class UIView {
  private readonly shapeCountField: HTMLInputElement;
  private readonly totalAreaField: HTMLInputElement;
  private readonly spawnRateField: HTMLInputElement;
  private readonly gravityField: HTMLInputElement;
  private readonly spawnRateDecreaseButton: HTMLButtonElement;
  private readonly spawnRateIncreaseButton: HTMLButtonElement;
  private readonly gravityDecreaseButton: HTMLButtonElement;
  private readonly gravityIncreaseButton: HTMLButtonElement;

  public constructor(private readonly documentRef: Document) {
    this.shapeCountField = this.requireElement('shape-count', HTMLInputElement);
    this.totalAreaField = this.requireElement('total-area', HTMLInputElement);
    this.spawnRateField = this.requireElement('spawn-rate-value', HTMLInputElement);
    this.gravityField = this.requireElement('gravity-value', HTMLInputElement);
    this.spawnRateDecreaseButton = this.requireElement(
      'spawn-rate-decrease',
      HTMLButtonElement,
    );
    this.spawnRateIncreaseButton = this.requireElement(
      'spawn-rate-increase',
      HTMLButtonElement,
    );
    this.gravityDecreaseButton = this.requireElement(
      'gravity-decrease',
      HTMLButtonElement,
    );
    this.gravityIncreaseButton = this.requireElement(
      'gravity-increase',
      HTMLButtonElement,
    );
  }

  public updateStats(shapeCount: number, totalArea: number): void {
    this.shapeCountField.value = String(shapeCount);
    this.totalAreaField.value = `${Math.round(totalArea).toLocaleString()} px^2`;
  }

  public updateControls(
    shapesPerSecondText: string,
    gravityText: string,
  ): void {
    this.spawnRateField.value = shapesPerSecondText;
    this.gravityField.value = gravityText;
  }

  public onDecreaseShapesPerSecond(handler: ButtonHandler): void {
    this.spawnRateDecreaseButton.addEventListener('click', handler);
  }

  public onIncreaseShapesPerSecond(handler: ButtonHandler): void {
    this.spawnRateIncreaseButton.addEventListener('click', handler);
  }

  public onDecreaseGravity(handler: ButtonHandler): void {
    this.gravityDecreaseButton.addEventListener('click', handler);
  }

  public onIncreaseGravity(handler: ButtonHandler): void {
    this.gravityIncreaseButton.addEventListener('click', handler);
  }

  private requireElement<T extends HTMLElement>(
    id: string,
    constructor: { new (): T },
  ): T {
    const element = this.documentRef.getElementById(id);

    if (!(element instanceof constructor)) {
      throw new Error(`Expected "${id}" to be a ${constructor.name}.`);
    }

    return element;
  }
}
