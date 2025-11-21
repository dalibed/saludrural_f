-- SaludRural - Triggers adicionales
-- Este archivo incluye la definición de los triggers agregados para facilitar su importación independiente.

DELIMITER ;;

/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_usuario_status_audit`
BEFORE UPDATE ON `usuario` FOR EACH ROW
BEGIN
    IF NEW.Activo = 0 AND OLD.Activo = 1 THEN
        IF NEW.MotivoInactivacion IS NULL OR TRIM(NEW.MotivoInactivacion) = '' THEN
            SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Debe proporcionar MotivoInactivacion al desactivar un usuario.';
        END IF;
        SET NEW.FechaInactivacion = COALESCE(NEW.FechaInactivacion, NOW());
    ELSEIF NEW.Activo = 1 AND OLD.Activo = 0 THEN
        SET NEW.MotivoInactivacion = NULL;
        SET NEW.FechaInactivacion = NULL;
    END IF;
END */;;

/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_cita_slot_lock`
AFTER INSERT ON `cita` FOR EACH ROW
BEGIN
    IF NEW.ID_Agenda IS NOT NULL THEN
        UPDATE Agenda
        SET Disponible = FALSE
        WHERE ID_Agenda = NEW.ID_Agenda;
    END IF;
END */;;

/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_cita_slot_state`
AFTER UPDATE ON `cita` FOR EACH ROW
BEGIN
    IF NEW.ID_Agenda IS NOT NULL THEN
        IF NEW.Estado = 'Cancelada' AND OLD.Estado <> 'Cancelada' THEN
            UPDATE Agenda
            SET Disponible = TRUE
            WHERE ID_Agenda = NEW.ID_Agenda;
        ELSEIF NEW.Estado <> 'Cancelada' AND OLD.Estado = 'Cancelada' THEN
            UPDATE Agenda
            SET Disponible = FALSE
            WHERE ID_Agenda = NEW.ID_Agenda;
        END IF;
    END IF;
END */;;

/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_cita_slot_release`
AFTER DELETE ON `cita` FOR EACH ROW
BEGIN
    IF OLD.ID_Agenda IS NOT NULL THEN
        UPDATE Agenda
        SET Disponible = TRUE
        WHERE ID_Agenda = OLD.ID_Agenda;
    END IF;
END */;;

DELIMITER ;

-- Fin del archivo

