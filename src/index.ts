import { GameController } from './controllers/GameController';
import { GameModel } from './models/GameModel';
import { CanvasView } from './views/CanvasView';
import { UIView } from './views/UIView';

async function bootstrap(): Promise<void> {
  const canvasHost = document.getElementById('game-canvas-root');

  if (!(canvasHost instanceof HTMLDivElement)) {
    throw new Error('Unable to find the Pixi canvas host.');
  }

  const model = new GameModel();
  const uiView = new UIView(document);
  const canvasView = await CanvasView.create(canvasHost);
  const controller = new GameController(model, canvasView, uiView);

  controller.initialize();

  window.addEventListener(
    'beforeunload',
    () => {
      controller.destroy();
    },
    { once: true },
  );
}

void bootstrap().catch((error: unknown) => {
  console.error('Failed to bootstrap the game.', error);

  const errorMessage = document.getElementById('app-error');

  if (errorMessage instanceof HTMLParagraphElement) {
    errorMessage.hidden = false;
    errorMessage.textContent =
      'The game could not be started. Please refresh the page and try again.';
  }
});
