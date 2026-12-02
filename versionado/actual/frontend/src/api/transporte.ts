import axios from 'axios';
import { ensureBackendReady } from './backendConexion';
import { apiUrl } from './configuracion';
import { validateResponse } from './validarRespuesta';
export { apiUrl, requireApi } from './configuracion';
/** Transporte público; la preparación de conexión nunca reenvía una mutación. */
export const publicTransport = axios.create({
  timeout: 65000,
  ...(apiUrl ? { baseURL: apiUrl } : {}),
});
publicTransport.interceptors.request.use(async (config) => {
  await ensureBackendReady();
  return config;
});
publicTransport.interceptors.response.use(validateResponse);
