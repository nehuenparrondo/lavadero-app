import { useEffect, useState } from 'react';
import { useWindowDimensions } from 'react-native';
/** Sigue tamaño y desplazamiento de Safari cuando el teclado mueve la ventana visual.
 * @returns Altura visible y origen en la página; no confunde teclado con un simple resize.
 */
export function useAuthViewport() {
  const windowSize = useWindowDimensions();
  const [visible, setVisible] = useState<{ height: number; pageTop: number } | null>(null);
  useEffect(() => {
    const viewport = window.visualViewport;
    const update = () =>
      setVisible({
        height: viewport?.height ?? window.innerHeight,
        pageTop: viewport?.pageTop ?? window.scrollY,
      });
    update();
    viewport?.addEventListener('resize', update);
    viewport?.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update);
    return () => {
      viewport?.removeEventListener('resize', update);
      viewport?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update);
    };
  }, []);
  return {
    ...windowSize,
    height: visible?.height ?? windowSize.height,
    pageTop: visible?.pageTop ?? 0,
  };
}
