
import express from "express";
import { 
  crearBrigada,
  listarBrigada,
  actualizarBrigada,
  usuariosDisponibles,
  usuariosRecomendados,
  asignarUsuarios,
  eliminarBrigada
} from "../controllers/brigadaController.js";

const router = express.Router();

router.post("/", crearBrigada);
router.get("/", listarBrigada);
router.put("/:id", actualizarBrigada);

router.get("/usuarios/disponibles", usuariosDisponibles);
router.get("/usuarios/recomendados", usuariosRecomendados);

router.post("/asignar-usuarios/:id", asignarUsuarios);

router.delete("/:id", eliminarBrigada);

export default router;



/*
import express from "express";
import {
  crearBrigada,
  listarBrigada,
  actualizarBrigada,
  usuariosDisponibles,
  usuariosRecomendados,
  asignarUsuarios
} from "../controllers/brigadaController.js";



const router = express.Router();

router.post("/", crearBrigada);
router.get("/", listarBrigada);
router.put("/:id", actualizarBrigada);

router.get("/usuarios/disponibles", usuariosDisponibles);
router.get("/usuarios/recomendados", usuariosRecomendados);
router.post("/asignar-usuarios/:id", asignarUsuarios);


export default router;
*/