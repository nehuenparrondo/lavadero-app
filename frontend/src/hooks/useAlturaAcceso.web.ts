import { useEffect, useState } from 'react';
import { useWindowDimensions } from 'react-native';
/** Sigue el área realmente visible cuando Safari/Chrome muestran el teclado.
 * @returns Dimensiones visuales sin imponer un mínimo que desborde bajo el teclado.
 */
export function useAuthViewport() {
  const windowSize = useWindowDimensions();
  const [height, setHeight] = useState<number | null>(null);
  useEffect(() => {
    const viewport = window.visualViewport;
    const update = () => setHeight(viewport?.height ?? window.innerHeight);
    update();
    viewport?.addEventListener('resize', update);
    window.addEventListener('resize', update);
    return () => {
      viewport?.removeEventListener('resize', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return { ...windowSize, height: height ?? windowSize.height };
}
