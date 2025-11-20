import express from "express";
import {
  listarBrigadistas,
  crearBrigadista,
  actualizarBrigadista,
  eliminarBrigadista
} from "../controllers/brigadistaController.js";

const router = express.Router();

router.get("/", listarBrigadistas);
router.post("/", crearBrigadista);
router.put("/:id", actualizarBrigadista);
router.delete("/:id", eliminarBrigadista);

export default router;
