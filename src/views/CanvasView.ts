import {
  Application,
  Container,
  type FederatedPointerEvent,
  Graphics,
} from 'pixi.js';
import type { BaseShape } from '../shapes/BaseShape';

export interface CanvasPointerPosition {
  readonly x: number;
  readonly y: number;
}

type BackgroundClickHandler = (position: CanvasPointerPosition) => void;
type ShapeInteractionHandler = (shape: BaseShape) => void;

export class CanvasView {
  public static readonly WIDTH = 800;
  public static readonly HEIGHT = 600;

  private readonly scene = new Container();
  private readonly background = new Graphics();
  private readonly shapesLayer = new Container();
  private readonly backgroundClickHandlers: BackgroundClickHandler[] = [];
  private readonly primaryShapeHandlers: ShapeInteractionHandler[] = [];
  private readonly secondaryShapeHandlers: ShapeInteractionHandler[] = [];
  private readonly resizeObserver: ResizeObserver;

  private constructor(
    private readonly app: Application,
    private readonly host: HTMLDivElement,
    private readonly width: number,
    private readonly height: number,
  ) {
    this.host.appendChild(this.app.canvas);
    this.app.canvas.addEventListener('contextmenu', this.preventContextMenu);

    this.drawBackground();
    this.scene.addChild(this.background);
    this.scene.addChild(this.shapesLayer);
    this.app.stage.addChild(this.scene);

    this.resizeObserver = new ResizeObserver(() => {
      this.layoutScene();
    });
    this.resizeObserver.observe(this.host);
    this.layoutScene();
  }

  public static async create(
    host: HTMLDivElement,
    width = CanvasView.WIDTH,
    height = CanvasView.HEIGHT,
  ): Promise<CanvasView> {
    const app = new Application();

    await app.init({
      resizeTo: host,
      antialias: true,
      autoDensity: true,
      backgroundAlpha: 0,
      resolution: Math.max(window.devicePixelRatio || 1, 1),
    });

    return new CanvasView(app, host, width, height);
  }

  public getWidth(): number {
    return this.width;
  }

  public getHeight(): number {
    return this.height;
  }

  public addShape(shape: BaseShape): void {
    shape.eventMode = 'static';
    shape.cursor = 'pointer';

    // Stop propagation so the background handler only fires for empty space.
    shape.on('pointerdown', (event: FederatedPointerEvent) => {
      event.stopPropagation();

      if (event.button === 2) {
        this.secondaryShapeHandlers.forEach((handler) => handler(shape));
        return;
      }

      if (event.button === 0) {
        this.primaryShapeHandlers.forEach((handler) => handler(shape));
      }
    });

    this.shapesLayer.addChild(shape);
  }

  public removeShape(shape: BaseShape): void {
    shape.removeAllListeners();
    this.shapesLayer.removeChild(shape);
    shape.destroy();
  }

  public updateShapePosition(shape: BaseShape, x: number, y: number): void {
    shape.position.set(x, y);
  }

  public onBackgroundClick(handler: BackgroundClickHandler): void {
    this.backgroundClickHandlers.push(handler);
  }

  public onShapePrimaryClick(handler: ShapeInteractionHandler): void {
    this.primaryShapeHandlers.push(handler);
  }

  public onShapeSecondaryClick(handler: ShapeInteractionHandler): void {
    this.secondaryShapeHandlers.push(handler);
  }

  public destroy(): void {
    this.resizeObserver.disconnect();
    this.app.canvas.removeEventListener('contextmenu', this.preventContextMenu);
    this.background.removeAllListeners();
    this.app.destroy(true);
  }

  private drawBackground(): void {
    this.background
      .rect(0, 0, this.width, this.height)
      .fill({ color: 0x0f172a })
      .stroke({ color: 0x334155, width: 3 });

    this.background.eventMode = 'static';
    this.background.cursor = 'crosshair';
    this.background.on('pointerdown', (event: FederatedPointerEvent) => {
      if (event.button !== 0) {
        return;
      }

      const position = event.getLocalPosition(this.background);
      this.backgroundClickHandlers.forEach((handler) => {
        handler({
          x: this.clamp(position.x, 0, this.width),
          y: this.clamp(position.y, 0, this.height),
        });
      });
    });
  }

  private layoutScene(): void {
    const availableWidth = Math.max(this.host.clientWidth, 1);
    const availableHeight = Math.max(this.host.clientHeight, 1);
    const scale = Math.min(
      availableWidth / this.width,
      availableHeight / this.height,
    );

    this.scene.scale.set(scale);
    this.scene.position.set(
      (availableWidth - this.width * scale) / 2,
      (availableHeight - this.height * scale) / 2,
    );
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, value));
  }

  private preventContextMenu = (event: MouseEvent): void => {
    event.preventDefault();
  };
}
