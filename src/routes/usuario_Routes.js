import express from "express";
import {
  crearUsuario,
  listarUsuarios,
  asignarABrigada,
  finalizarBrigada
} from "../controllers/usuarioController.js";

const router = express.Router();

router.post("/crear", crearUsuario);
router.get("/listar", listarUsuarios);
router.put("/asignar-brigada", asignarABrigada);
router.put("/finalizar-brigada", finalizarBrigada);

export default router;
