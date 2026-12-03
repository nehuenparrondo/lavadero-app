import { writeFile } from 'node:fs/promises';
import { z } from 'zod';
import * as auth from '../src/modules/auth/autenticacion.esquema.js';
import * as recovery from '../src/modules/auth/recuperacion.esquema.js';
import * as users from '../src/modules/users/usuarios.esquema.js';
import * as vehicles from '../src/modules/vehicles/vehiculos.esquema.js';
import * as services from '../src/modules/services/servicios.esquema.js';
import * as rescheduling from '../src/modules/appointments/reprogramacion.esquema.js';
import * as appointments from '../src/modules/appointments/turnos.esquema.js';
import * as work from '../src/modules/appointments/trabajo.esquema.js';
import * as messages from '../src/modules/customerMessages/mensajes.esquema.js';
import { vehicleTypeSchema } from '../src/modules/vehicleTypes/vehiculoTipos.esquema.js';
import { settingsSchema } from '../src/modules/settings/configuracion.esquema.js';
import { paymentSchema } from '../src/modules/payments/cobros.esquema.js';
import { oauthExchangeSchema } from '../src/modules/auth/oauth.esquema.js';
import { walkInSchema } from '../src/modules/appointments/ingresoSinTurno.esquema.js';

/** Esquemas de entrada OpenAPI obtenidos de las mismas validaciones que ejecuta Express. */
const schemas = {
  ...auth,
  ...recovery,
  ...users,
  ...vehicles,
  ...services,
  ...appointments,
  ...rescheduling,
  ...work,
  ...messages,
  vehicleTypeSchema,
  settingsSchema,
  paymentSchema,
  oauthExchangeSchema,
  walkInSchema,
};
const exported = Object.fromEntries(
  Object.entries(schemas).map(([name, schema]) => [
    name,
    z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
  ]),
);
await writeFile('docs/request-schemas.json', JSON.stringify(exported, null, 2) + '\n');
console.info('Esquemas de entrada exportados desde Zod.');
