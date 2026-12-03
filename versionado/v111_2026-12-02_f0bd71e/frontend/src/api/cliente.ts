import axios from 'axios';
import { ensureBackendReady } from './backendConexion';
import { apiUrl } from './configuracion';
import { renewRequest } from './renovarSolicitud';
import type { AuthRequestConfig } from './renovarSolicitud';
import { getSession } from './almacenSesion';
import { validateResponse } from './validarRespuesta';
export { apiUrl } from './configuracion';
/** Transporte autenticado; espera disponibilidad antes de enviar una escritura. */
export const apiClient = axios.create({
  timeout: 65000,
  ...(apiUrl ? { baseURL: apiUrl } : {}),
});
apiClient.interceptors.request.use(async (config: AuthRequestConfig) => {
  await ensureBackendReady();
  const session = getSession();
  if (session) {
    config.headers.Authorization = `Bearer ${session.accessToken}`;
    config.actorId ??= session.user.id;
  }
  return config;
});
apiClient.interceptors.response.use(validateResponse, (error: unknown) =>
  renewRequest(error, (config) => apiClient(config)),
);
