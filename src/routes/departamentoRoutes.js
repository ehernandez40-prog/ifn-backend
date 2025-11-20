// 📂 src/routes/departamentoRoutes.js
import express from "express";
import Departamento from "../models/Departamento.js";
import Municipio from "../models/Municipio.js";
// import { verificarToken } from "../middlewares/auth.js"; // opcional

const router = express.Router();

// =============================
// GET /api/departamentos → Listar todos los departamentos
// =============================
router.get("/", /*verificarToken,*/ async (req, res) => {
  try {
    const departamentos = await Departamento.findAll({
      order: [["nombre", "ASC"]],
    });
    res.json(departamentos);
  } catch (error) {
    console.error("Error al cargar departamentos:", error);
    res.status(500).json({ msg: "Error al cargar departamentos", error: error.message });
  }
});

// =============================
// GET /api/departamentos/:codigo/municipios → Listar municipios por departamento
// =============================
router.get("/:codigo/municipios", /*verificarToken,*/ async (req, res) => {
  try {
    let { codigo } = req.params;

    // Formatear código con ceros a la izquierda (2 dígitos)
    codigo = codigo.toString().padStart(2, "0");
    console.log("Código formateado para consultar municipios:", codigo);

    const municipios = await Municipio.findAll({
      where: { departamento_codigo: codigo },
      order: [["nombre", "ASC"]],
    });

    if (!municipios.length) {
      return res.status(404).json({ msg: "No se encontraron municipios para ese departamento" });
    }

    res.json(municipios);
  } catch (error) {
    console.error("Error al cargar municipios:", error);
    res.status(500).json({ msg: "Error al cargar municipios", error: error.message });
  }
});

export default router;


/*
import express from "express";
import { listarDepartamentos, listarMunicipios } from "../controllers/departamentoController.js";

const router = express.Router();

// GET /api/departamentos
router.get("/", listarDepartamentos);

// GET /api/departamentos/:codigo/municipios
router.get("/:codigo/municipios", listarMunicipios);

export default router;
*/

/*
// 📂 src/routes/departamentoRoutes.js
import express from "express";
import Departamento from "../models/departamentoModel.js";
import Municipio from "../models/municipioModel.js";
//import { verificarToken } from "../middlewares/auth.js"; // opcional

const router = express.Router();

// =============================
// GET /api/departamentos → Listar todos los departamentos
// =============================
router.get("/", /*verificarToken,*-/ async (req, res) => {
  try {
    const departamentos = await Departamento.findAll({
      order: [["nombre", "ASC"]],
    });
    res.json(departamentos);
  } catch (error) {
    console.error("Error al cargar departamentos:", error);
    res.status(500).json({ msg: "Error al cargar departamentos", error: error.message });
  }
});

// =============================
// GET /api/departamentos/:codigo/municipios → Listar municipios por departamento
// =============================
router.get("/:codigo/municipios", /*verificarToken,*-/ async (req, res) => {
  try {
    let { codigo } = req.params;

    // Formatear código con ceros a la izquierda (2 dígitos)
    codigo = codigo.toString().padStart(2, "0");
    console.log("Código formateado para consultar municipios:", codigo);

    const municipios = await Municipio.findAll({
      where: { departamento_codigo: codigo },
      order: [["nombre", "ASC"]],
    });

    if (!municipios.length) {
      return res.status(404).json({ msg: "No se encontraron municipios para ese departamento" });
    }

    res.json(municipios);
  } catch (error) {
    console.error("Error al cargar municipios:", error);
    res.status(500).json({ msg: "Error al cargar municipios", error: error.message });
  }
});

export default router;


import express from "express";
import { listarDepartamentos, listarMunicipios } from "../controllers/departamentoController.js";

const router = express.Router();

// Listar todos los departamentos
router.get("/", listarDepartamentos);

// Listar municipios por código de departamento
router.get("/:codigo/municipios", listarMunicipios);

export default router;

/*
import express from "express";
import Departamento from "../models/Departamento.js";
import Municipio from "../models/Municipio.js";
import { verificarToken } from "../middlewares/auth.js";

const router = express.Router();

// =============================
// GET /api/departamentos → Listar todos los departamentos
// =============================
router.get("/", /*verificarToken,*-/ async (req, res) => { // quitar verificarToken si es público
  try {
    const departamentos = await Departamento.findAll({
      order: [["nombre", "ASC"]],
    });
    res.json(departamentos);
  } catch (error) {
    console.error("Error al cargar departamentos:", error);
    res.status(500).json({ msg: "Error al cargar departamentos", error: error.message });
  }
});

// =============================
// GET /api/departamentos/:codigo/municipios → Listar municipios por departamento
// =============================
router.get("/:codigo/municipios", /*verificarToken,*-/ async (req, res) => { // quitar verificarToken si es público
  try {
    const { codigo } = req.params;
    const municipios = await Municipio.findAll({
      where: { departamento_codigo: codigo },
      order: [["nombre", "ASC"]],
    });

    if (!municipios.length)
      return res.status(404).json({ msg: "No se encontraron municipios para ese departamento" });

    res.json(municipios);
  } catch (error) {
    console.error("Error al cargar municipios:", error);
    res.status(500).json({ msg: "Error al cargar municipios", error: error.message });
  }
});

export default router;
*/

/* funciona
import express from "express";
import { listarDepartamentos } from "../controllers/departamentoController.js";

const router = express.Router();

// Ruta: GET /api/departamentos
router.get("/", listarDepartamentos);

export default router;*/
/*
import express from "express";
import {
  listarDepartamentos,
  crearDepartamento,
  obtenerDepartamento,
  actualizarDepartamento,
  eliminarDepartamento
} from "../controllers/departamentoController.js";

const router = express.Router();

router.get("/", listarDepartamentos);
router.post("/", crearDepartamento);
router.get("/:id", obtenerDepartamento);
router.put("/:id", actualizarDepartamento);
router.delete("/:id", eliminarDepartamento);

export default router;
*/
