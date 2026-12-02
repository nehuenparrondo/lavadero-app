import { focusScrollDelta } from './focoVisible';

/** Desplaza solo el formulario: scrollIntoView también movería la página y provocaría huecos en iOS. */
function revealField(node: HTMLElement, browser: Window & typeof globalThis) {
  const field = browser.document.activeElement;
  if (!field || !node.contains(field) || !/^(INPUT|TEXTAREA|SELECT)$/u.test(field.tagName))
    return;
  const viewport = browser.visualViewport;
  const viewportTop = viewport?.offsetTop ?? 0;
  const bounds = node.getBoundingClientRect();
  const delta = focusScrollDelta(
    field.getBoundingClientRect(),
    Math.max(bounds.top, viewportTop),
    Math.min(bounds.bottom, viewportTop + (viewport?.height ?? browser.innerHeight)),
  );
  if (delta) node.scrollTop += delta;
}

/** Observa foco, animación del teclado y cambios de layout; no lee ni guarda valores de campos.
 * @param node Región desplazable del acceso, nunca document.body.
 * @param browser Ventana actual; se inyecta para probar un teclado que reduce solo visualViewport.
 * @returns Limpieza de eventos, observador y frame pendiente al desmontar.
 */
export function observeAuthFocus(node: HTMLElement, browser: Window & typeof globalThis) {
  let frame = 0;
  const schedule = () => {
    browser.cancelAnimationFrame(frame);
    frame = browser.requestAnimationFrame(() => revealField(node, browser));
  };
  const sources: [EventTarget, string][] = [
    [node, 'focusin'],
    [browser, 'resize'],
  ];
  if (browser.visualViewport)
    sources.push([browser.visualViewport, 'resize'], [browser.visualViewport, 'scroll']);
  sources.forEach(([target, type]) => target.addEventListener(type, schedule));
  const observer = new browser.ResizeObserver(schedule);
  observer.observe(node);
  schedule();
  return () => {
    sources.forEach(([target, type]) => target.removeEventListener(type, schedule));
    observer.disconnect();
    browser.cancelAnimationFrame(frame);
  };
}
