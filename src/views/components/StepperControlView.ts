type ButtonHandler = () => void;

export class StepperControlView {
  public constructor(
    private readonly valueField: HTMLInputElement,
    private readonly decreaseButton: HTMLButtonElement,
    private readonly increaseButton: HTMLButtonElement,
  ) {}

  public setValue(value: string): void {
    this.valueField.value = value;
  }

  public onDecrease(handler: ButtonHandler): void {
    this.decreaseButton.addEventListener('click', handler);
  }

  public onIncrease(handler: ButtonHandler): void {
    this.increaseButton.addEventListener('click', handler);
  }
}
