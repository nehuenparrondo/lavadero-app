-- No transforma devoluciones anteriores: sus estrellas quedan en NULL.
ALTER TABLE mensajes_cliente ADD COLUMN IF NOT EXISTS rating TINYINT UNSIGNED NULL
  CHECK (rating BETWEEN 1 AND 5);
-- statement-breakpoint
CREATE TABLE IF NOT EXISTS avisos_equipo (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  appointment_id BIGINT UNSIGNED NOT NULL,
  author_id BIGINT UNSIGNED NOT NULL,
  kind ENUM('cancellation','note') NOT NULL,
  body VARCHAR(2000) NOT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  CONSTRAINT fk_notice_appointment FOREIGN KEY (appointment_id) REFERENCES turnos(id),
  CONSTRAINT fk_notice_author FOREIGN KEY (author_id) REFERENCES usuarios(id),
  INDEX idx_notice_appointment (appointment_id,id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
-- statement-breakpoint
CREATE TABLE IF NOT EXISTS lecturas_avisos_equipo (
  notice_id BIGINT UNSIGNED NOT NULL,
  user_id BIGINT UNSIGNED NOT NULL,
  read_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (notice_id,user_id),
  CONSTRAINT fk_notice_read_notice FOREIGN KEY (notice_id) REFERENCES avisos_equipo(id),
  CONSTRAINT fk_notice_read_user FOREIGN KEY (user_id) REFERENCES usuarios(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
