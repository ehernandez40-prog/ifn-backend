import express from "express";
import { verificarPerfil, guardarPerfilEmpleado } from "../controllers/perfilEmpleadoController.js";
import { verificarToken } from "../middlewares/auth.js"; // middleware para auth con JWT

const router = express.Router();

// 🔹 Verificar si ya completó perfil
router.get("/existe/:id", verificarToken, verificarPerfil);

// 🔹 Guardar datos del perfil
router.post("/guardar/:id", verificarToken, guardarPerfilEmpleado);

export default router;
