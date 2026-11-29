import type { Actor } from './dominio.js';
declare global {
  namespace Express {
    interface Request {
      actor?: Actor;
    }
  }
}
export {};
