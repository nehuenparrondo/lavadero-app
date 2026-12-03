/** Aviso del cliente, persistente y con lectura independiente para cada integrante del equipo. */
export interface TeamNotice {
  id: string;
  appointmentId: string;
  kind: 'cancellation' | 'note';
  body: string;
  createdAt: string;
  startsAt: string;
  clientName: string;
  plate: string | null;
}
/** El contador incluye los avisos no cargados en la primera tanda de cincuenta. */
export interface TeamInbox {
  items: TeamNotice[];
  total: number;
}
