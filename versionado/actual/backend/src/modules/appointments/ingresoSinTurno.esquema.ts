import { vehicleColorSchema } from '../../utils/coloresVehiculo.js';
import { phoneSchema } from '../../utils/datosContacto.js';
import { z } from 'zod';
import { vehicleSchema } from '../vehicles/vehiculos.esquema.js';

/** Alta presencial mínima; el servidor decide horario, importes y responsable. */
export const walkInSchema = z
  .object({
    requestId: z.uuid(),
    plate: vehicleSchema.shape.plate,
    vehicleTypeId: vehicleSchema.shape.vehicleTypeId,
    serviceIds: z
      .array(z.string().regex(/^[1-9]\d*$/u))
      .min(1)
      .max(10)
      .refine((ids) => new Set(ids).size === ids.length),
    customerName: z.string().trim().max(160).default(''),
    customerPhone: phoneSchema.default(''),
    brand: z.string().trim().max(80).default(''),
    model: z.string().trim().max(80).default(''),
    color: z.union([z.literal(''), vehicleColorSchema]).default(''),
    notes: z.string().trim().max(2000).default(''),
  })
  .strict();
