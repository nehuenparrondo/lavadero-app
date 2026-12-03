-- Eventos separados del estado actual: reprogramar nunca borra una cancelación.
CREATE TABLE IF NOT EXISTS cancelaciones_turno (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  appointment_id BIGINT UNSIGNED NOT NULL,
  cancelled_by_id BIGINT UNSIGNED NOT NULL,
  actor_role VARCHAR(16) NOT NULL,
  reason VARCHAR(500) NULL,
  booked_at DATETIME(3) NOT NULL,
  cancelled_at DATETIME(3) NOT NULL,
  starts_at DATETIME(3) NOT NULL,
  elapsed_seconds BIGINT UNSIGNED NOT NULL,
  classification VARCHAR(32) NOT NULL,
  CONSTRAINT fk_cancellation_appointment FOREIGN KEY (appointment_id) REFERENCES turnos(id),
  CONSTRAINT fk_cancellation_actor FOREIGN KEY (cancelled_by_id) REFERENCES usuarios(id),
  INDEX idx_cancellation_role (actor_role,cancelled_at,id),
  INDEX idx_cancellation_appointment (appointment_id,id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
-- statement-breakpoint
CREATE TABLE IF NOT EXISTS reprogramaciones_turno (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  appointment_id BIGINT UNSIGNED NOT NULL,
  changed_by_id BIGINT UNSIGNED NOT NULL,
  previous_starts_at DATETIME(3) NOT NULL,
  previous_ends_at DATETIME(3) NOT NULL,
  starts_at DATETIME(3) NOT NULL,
  ends_at DATETIME(3) NOT NULL,
  changed_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  CONSTRAINT fk_reschedule_appointment FOREIGN KEY (appointment_id) REFERENCES turnos(id),
  CONSTRAINT fk_reschedule_actor FOREIGN KEY (changed_by_id) REFERENCES usuarios(id),
  INDEX idx_reschedule_appointment (appointment_id,id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
-- statement-breakpoint
-- Recupera solo la última cancelación conocida de los turnos aún cancelados.
-- No atribuye motivos actuales a eventos históricos para los que no hay evidencia.
INSERT INTO cancelaciones_turno
 (appointment_id,cancelled_by_id,actor_role,reason,booked_at,cancelled_at,starts_at,elapsed_seconds,classification)
SELECT a.id,a.cancelled_by_id,r.code,a.cancellation_reason,a.created_at,
 COALESCE(h.created_at,a.updated_at),a.starts_at,
 GREATEST(0,TIMESTAMPDIFF(SECOND,a.created_at,COALESCE(h.created_at,a.updated_at))),
 CASE WHEN r.code<>'client' THEN 'team'
 WHEN TIMESTAMPDIFF(MICROSECOND,a.created_at,COALESCE(h.created_at,a.updated_at))<=600000000 THEN 'possible_booking_error'
 WHEN TIMESTAMPDIFF(MICROSECOND,a.created_at,COALESCE(h.created_at,a.updated_at))>=172800000000 THEN 'possible_unforeseen'
 ELSE 'later_cancellation' END
FROM turnos a JOIN estados_turno s ON s.id=a.status_id
 JOIN usuarios u ON u.id=a.cancelled_by_id JOIN roles r ON r.id=u.role_id
 LEFT JOIN historial_estados_turno h ON h.id=(SELECT MAX(h2.id) FROM historial_estados_turno h2
  WHERE h2.appointment_id=a.id AND h2.status_id=a.status_id)
WHERE s.code='cancelled' AND NOT EXISTS
 (SELECT 1 FROM cancelaciones_turno c WHERE c.appointment_id=a.id);
