import { vehicleColorSchema } from '../../utils/coloresVehiculo.js';
import { plateSchema } from '../../utils/datosContacto.js';
import { z } from 'zod';
import { paginationSchema } from '../../utils/paginacion.js';
/** Filtros validados; el servicio ignora ownerId para actores que no son administradores. */
export const vehicleQuerySchema = paginationSchema.extend({
  ownerId: z
    .string()
    .regex(/^[1-9]\d{0,18}$/u)
    .optional(),
});
/** Formulario de vehículo: el cliente no puede seleccionar un dueño ajeno. */
export const vehicleSchema = z
  .object({
    plate: plateSchema,
    brand: z.string().trim().min(1).max(80),
    model: z.string().trim().min(1).max(80),
    color: vehicleColorSchema,
    vehicleTypeId: z.string().regex(/^[1-9]\d*$/u),
    ownerId: z
      .string()
      .regex(/^[1-9]\d*$/u)
      .optional(),
  })
  .strict();
/** Edición parcial, siempre validada como vehículo completo al combinarse en el servicio. */
export const vehiclePatchSchema = vehicleSchema.partial();
