export interface InstructionCardContent {
  readonly title: string;
  readonly spawnInstruction: string;
  readonly recolorInstruction: string;
}

export class InstructionCardView {
  public constructor(
    private readonly titleElement: HTMLElement,
    private readonly spawnInstructionElement: HTMLElement,
    private readonly recolorInstructionElement: HTMLElement,
  ) {}

  public update(content: InstructionCardContent): void {
    this.titleElement.textContent = content.title;
    this.spawnInstructionElement.textContent = content.spawnInstruction;
    this.recolorInstructionElement.textContent = content.recolorInstruction;
  }
}
