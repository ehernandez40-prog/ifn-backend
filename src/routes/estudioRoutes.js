import { Router } from "express";
import {
  obtenerEstudiosPorUsuario,
  crearEstudio,
  actualizarEstudio,
  eliminarEstudio
} from "../controllers/estudioController.js";

const router = Router();

// 📌 Obtener estudios de un usuario
router.get("/:usuario_id", obtenerEstudiosPorUsuario);

// 📌 Crear estudio
router.post("/", crearEstudio);

// 📌 Actualizar estudio
router.put("/:id", actualizarEstudio);

// 📌 Eliminar estudio
router.delete("/:id", eliminarEstudio);

export default router;
