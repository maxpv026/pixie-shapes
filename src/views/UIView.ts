import {
  InstructionCardView,
  type InstructionCardContent,
} from './components/InstructionCardView';
import { StatSummaryView } from './components/StatSummaryView';
import { StepperControlView } from './components/StepperControlView';

export class UIView {
  private readonly statsView: StatSummaryView;
  private readonly spawnRateControl: StepperControlView;
  private readonly gravityControl: StepperControlView;
  private readonly instructionCardView: InstructionCardView;

  public constructor(private readonly documentRef: Document) {
    this.statsView = new StatSummaryView(
      this.requireElement('shape-count', HTMLInputElement),
      this.requireElement('total-area', HTMLInputElement),
    );

    this.spawnRateControl = new StepperControlView(
      this.requireElement('spawn-rate-value', HTMLInputElement),
      this.requireElement('spawn-rate-decrease', HTMLButtonElement),
      this.requireElement('spawn-rate-increase', HTMLButtonElement),
    );

    this.gravityControl = new StepperControlView(
      this.requireElement('gravity-value', HTMLInputElement),
      this.requireElement('gravity-decrease', HTMLButtonElement),
      this.requireElement('gravity-increase', HTMLButtonElement),
    );

    this.instructionCardView = new InstructionCardView(
      this.requireElement('interaction-title', HTMLParagraphElement),
      this.requireElement('interaction-spawn', HTMLParagraphElement),
      this.requireElement('interaction-recolor', HTMLParagraphElement),
    );

    this.updateInstructionCard({
      title: 'How To Play',
      spawnInstruction: 'Click or tap empty space to spawn a new shape.',
      recolorInstruction:
        'Click or tap a shape to recolor every shape of the same type.',
    });
  }

  public updateStats(shapeCount: number, totalArea: number): void {
    this.statsView.update(shapeCount, totalArea);
  }

  public updateControls(
    shapesPerSecondText: string,
    gravityText: string,
  ): void {
    this.spawnRateControl.setValue(shapesPerSecondText);
    this.gravityControl.setValue(gravityText);
  }

  public onDecreaseShapesPerSecond(handler: () => void): void {
    this.spawnRateControl.onDecrease(handler);
  }

  public onIncreaseShapesPerSecond(handler: () => void): void {
    this.spawnRateControl.onIncrease(handler);
  }

  public onDecreaseGravity(handler: () => void): void {
    this.gravityControl.onDecrease(handler);
  }

  public onIncreaseGravity(handler: () => void): void {
    this.gravityControl.onIncrease(handler);
  }

  private updateInstructionCard(content: InstructionCardContent): void {
    this.instructionCardView.update(content);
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
