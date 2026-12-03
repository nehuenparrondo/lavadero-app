import { APPOINTMENT_STATUS } from '../constants/negocio';
type AppointmentStatus = (typeof APPOINTMENT_STATUS)[number];
/** Proyección de una reserva según el rol. Importes pueden faltar para empleados sin cobros. */
export interface Appointment {
  id: string;
  clientId?: string | null;
  isWalkIn?: boolean;
  employeeId?: string | null;
  vehicleId?: string | null;
  vehicleTypeId?: string;
  status: AppointmentStatus;
  startsAt: string;
  endsAt: string;
  plate: string | null;
  brand: string | null;
  model: string | null;
  color: string | null;
  clientName: string;
  clientPhone: string | null;
  employeeName?: string | null;
  canWork?: boolean;
  sharedWithTeam?: boolean;
  canReassign?: boolean;
  canReschedule?: boolean;
  rescheduledAt?: string | null;
  cancellationHistory?: import('./cancelacion').CancellationEvent[];
  vehicleType?: string;
  vehiclePending?: boolean;
  vehicleDescription?: string | null;
  cancellationReason?: string | null;
  cancelledByName?: string | null;
  wash?: import('./operaciones').WashSubmission | null;
  /** Total histórico del contrato, expresado en centavos ARS. */
  totalCents?: number;
  /** Suma registrada de cobros en centavos; no ejecuta transferencias. */
  paidCents?: number;
  currencyCode?: string;
  version: number;
  services?: {
    serviceId: string;
    name: string;
    priceCents?: number;
    durationMinutes: number;
  }[];
  serviceSummary?: string;
  notes?: { id: string; body: string; authorName: string; createdAt: string }[];
}
