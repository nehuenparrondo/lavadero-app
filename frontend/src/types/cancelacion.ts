/** Aviso de cancelación del equipo, pendiente de lectura por el titular. */
export interface CancellationNotice {
  id: string;
  startsAt: string;
  cancelledAt: string;
  reason: string | null;
  plate: string | null;
  vehicleType: string;
}

/** Evento permanente reservado a administración; las categorías son orientativas. */
export interface CancellationEvent {
  id: string;
  appointmentId: string;
  clientName: string | null;
  actorName: string;
  actorRole: 'client' | 'employee' | 'admin';
  reason: string | null;
  bookedAt: string;
  cancelledAt: string;
  startsAt: string;
  elapsedSeconds: number;
  classification: string;
}
