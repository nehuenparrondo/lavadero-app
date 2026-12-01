import { test } from 'node:test';
import assert from 'node:assert/strict';
import { observeAuthFocus } from '../src/utils/focoAcceso.web';
import { focusScrollDelta } from '../src/utils/focoVisible';

/** Simula WebKit: el teclado cambia visualViewport, pero no innerHeight ni el foco. */
function keyboardFixture() {
  const viewport = Object.assign(new EventTarget(), { height: 844, offsetTop: 0 });
  const frames = new Map<number, FrameRequestCallback>();
  let nextFrame = 0,
    fieldTop = 400,
    disconnected = false;
  const node = Object.assign(new EventTarget(), {
    scrollTop: 0,
    contains: (element: unknown) => element === field,
    getBoundingClientRect: () => ({ top: 64, bottom: viewport.offsetTop + viewport.height }),
  });
  const field = {
    tagName: 'INPUT',
    getBoundingClientRect: () => ({
      top: fieldTop - node.scrollTop,
      bottom: fieldTop + 52 - node.scrollTop,
    }),
  };
  const document = { activeElement: field as unknown };
  const browser = Object.assign(new EventTarget(), {
    innerHeight: 844,
    visualViewport: viewport,
    document,
    requestAnimationFrame: (callback: FrameRequestCallback) => {
      frames.set(++nextFrame, callback);
      return nextFrame;
    },
    cancelAnimationFrame: (id: number) => {
      frames.delete(id);
    },
    ResizeObserver: class {
      observe() {
        /* La fixture usa eventos de viewport para iniciar el cambio. */
      }
      disconnect() {
        disconnected = true;
      }
    },
  });
  const flush = () => {
    const callbacks = [...frames.values()];
    frames.clear();
    callbacks.forEach((callback) => callback(0));
  };
  const stop = observeAuthFocus(
    node as unknown as HTMLElement,
    browser as unknown as Window & typeof globalThis,
  );
  return {
    viewport,
    node,
    document,
    browser,
    field,
    flush,
    stop,
    setTop: (top: number) => {
      fieldTop = top;
    },
    disconnected: () => disconnected,
  };
}

test('el teclado de WebKit reduce solo la ventana visual y el campo enfocado se vuelve a mostrar', () => {
  const f = keyboardFixture();
  f.flush();
  assert.equal(f.node.scrollTop, 0);
  f.viewport.height = 300;
  f.viewport.dispatchEvent(new Event('resize'));
  f.flush();
  assert.equal(f.browser.innerHeight, 844, 'La ventana de layout no cambió.');
  assert.equal(f.document.activeElement, f.field, 'El campo no recibió un nuevo focus.');
  assert.equal(f.field.getBoundingClientRect().bottom, 220);
  f.viewport.height = 260;
  f.viewport.dispatchEvent(new Event('resize'));
  f.flush();
  assert.equal(
    f.field.getBoundingClientRect().bottom,
    180,
    'Sigue la animación posterior del teclado.',
  );
  f.stop();
});

test('el paneo de Safari cambia el inicio visible y deja accesible el campo anterior', () => {
  const f = keyboardFixture();
  f.viewport.height = 300;
  f.flush();
  f.viewport.offsetTop = 100;
  f.viewport.dispatchEvent(new Event('scroll'));
  f.flush();
  assert.ok(f.field.getBoundingClientRect().top >= 116);
  assert.ok(f.field.getBoundingClientRect().bottom <= 320);
  f.setTop(120);
  f.node.dispatchEvent(new Event('focusin'));
  f.flush();
  assert.equal(f.field.getBoundingClientRect().top, 116);
  f.stop();
});

test('no desplaza al usuario si el foco está fuera del formulario ni por cambios tardíos tras desmontar', () => {
  const f = keyboardFixture();
  f.viewport.height = 300;
  f.document.activeElement = null;
  f.flush();
  assert.equal(f.node.scrollTop, 0);
  f.document.activeElement = f.field;
  f.viewport.dispatchEvent(new Event('resize'));
  f.stop();
  f.flush();
  assert.equal(f.node.scrollTop, 0, 'Cancela el frame pendiente.');
  f.node.dispatchEvent(new Event('focusin'));
  f.viewport.dispatchEvent(new Event('scroll'));
  f.flush();
  assert.equal(f.node.scrollTop, 0, 'Quitó todos los listeners.');
  assert.ok(f.disconnected());
});

test('el ajuste reserva espacio para el flotante, evita saltos innecesarios y tolera poco espacio', () => {
  assert.equal(focusScrollDelta({ top: 60, bottom: 112 }, 0, 300), 0);
  assert.equal(focusScrollDelta({ top: 240, bottom: 292 }, 0, 300), 72);
  assert.equal(focusScrollDelta({ top: 0, bottom: 52 }, 0, 300), -16);
  assert.equal(focusScrollDelta({ top: 60, bottom: 412 }, 0, 300), 44);
  assert.equal(focusScrollDelta({ top: 60, bottom: 112 }, 0, 80), 0);
});
