/*
import { Router } from "express";
import Conglomerado from "../models/conglomeradoModel.js";

import {
  generarConglomerados,
  listarPendientes,
  aprobarConglomerado,
  rechazarConglomerado,
  listarAprobados
} from "../controllers/conglomeradoController.js";

const router = Router();

// GET /api/conglomerados → listar todos
router.get("/", async (req, res) => {
  try {
    const conglomerados = await Conglomerado.findAll();
    res.json(conglomerados);
  } catch (err) {
    console.error("❌ Error obteniendo conglomerados:", err);
    res.status(500).json({ mensaje: "Error al obtener conglomerados" });
  }
});



router.post("/generar", generarConglomerados);
router.get("/pendientes", listarPendientes);
router.put("/aprobar/:id", aprobarConglomerado);
router.put("/rechazar/:id", rechazarConglomerado);
router.get("/aprobados", listarAprobados);

export default router;
*/

import { Router } from "express";
import Conglomerado from "../models/conglomerado.js";
import Departamento from "../models/departamento.js";

import {
  generarConglomerados,
  listarPendientes,
  aprobarConglomerado,
  rechazarConglomerado,
  listarAprobados
} from "../controllers/conglomeradoController.js";


const router = Router();

// =============================
// GET /api/conglomerados → listar todos
// =============================
router.get("/", async (req, res) => {
  try {
    const conglomerados = await Conglomerado.findAll({
      include: [
        {
          model: Departamento,
          as: "departamento",
          attributes: ["id", "nombre"],
        },
      ],
    });

    res.json(conglomerados);
  } catch (err) {
    console.error("❌ Error obteniendo conglomerados:", err);
    res.status(500).json({ mensaje: "Error al obtener conglomerados" });
  }
});

// =============================
// Rutas de controlador
// =============================
router.post("/generar", generarConglomerados);
router.get("/pendientes", listarPendientes);
router.put("/aprobar/:id", aprobarConglomerado);
router.put("/rechazar/:id", rechazarConglomerado);
router.get("/aprobados", listarAprobados);

export default router;


