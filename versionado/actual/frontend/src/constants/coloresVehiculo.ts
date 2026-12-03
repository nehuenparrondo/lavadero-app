import { vehicleColors } from './vehiculoColores';
const samples: Record<string, string> = {
  Blanco: '#F8FAFC',
  Negro: '#18212B',
  Gris: '#7D8896',
  Plata: '#BFC9D5',
  Rojo: '#D34C52',
  Azul: '#3975BD',
  Verde: '#43836A',
  Beige: '#D6C4A6',
  Marrón: '#8C6754',
  Amarillo: '#E7BD46',
  Naranja: '#DC8847',
  Violeta: '#9171B7',
  Dorado: '#C7A64D',
  Bordó: '#833E53',
  Rosa: '#DB8FAB',
  Celeste: '#83BDDF',
  Multicolor: '#8F8AAD',
};
/** Muestras decorativas derivadas del catálogo único que también valida la API. */
export const vehicleColorPalette = vehicleColors.map((name) => ({
  name,
  hex: samples[name] ?? '#7D8896',
}));
