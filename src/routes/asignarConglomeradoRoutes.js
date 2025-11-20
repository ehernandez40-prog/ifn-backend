/*
// routes/asignarConglomeradoRoutes.js
import express from "express";
import Brigada from "../models/Brigada.js";
import Conglomerado from "../models/Conglomerado.js";

const router = express.Router();

// 🔹 Asignar un conglomerado a una brigada
router.post("/", async (req, res) => {
  try {
    const { brigada_id, conglomerado_id } = req.body;

    if (!brigada_id || !conglomerado_id) {
      return res.status(400).json({ mensaje: "Brigada y conglomerado son obligatorios" });
    }

    // Verificar existencia de la brigada
    const brigada = await Brigada.findByPk(brigada_id);
    if (!brigada) return res.status(404).json({ mensaje: "Brigada no encontrada" });

    // Verificar existencia del conglomerado
    const conglomerado = await Conglomerado.findByPk(conglomerado_id);
    if (!conglomerado) return res.status(404).json({ mensaje: "Conglomerado no encontrado" });

    // Actualizar la brigada con el conglomerado
    await brigada.update({ conglomerado_id });

    // Devolver la brigada actualizada
    const brigadaActualizada = await Brigada.findByPk(brigada_id, {
      include: { model: Conglomerado, as: "conglomerado" }
    });

    res.json({ mensaje: "Conglomerado asignado correctamente", brigada: brigadaActualizada });
  } catch (err) {
    console.error("Error al asignar conglomerado:", err);
    res.status(500).json({ mensaje: "Error al asignar conglomerado", error: err.message });
  }
});

// 🔹 Obtener todas las brigadas con su conglomerado
router.get("/brigadas", async (req, res) => {
  try {
    const brigadas = await Brigada.findAll({
      include: { model: Conglomerado, as: "conglomerado" }
    });
    res.json(brigadas);
  } catch (err) {
    console.error("Error al obtener brigadas:", err);
    res.status(500).json({ mensaje: "Error al obtener brigadas", error: err.message });
  }
});

// 🔹 Obtener todos los conglomerados
router.get("/conglomerados", async (req, res) => {
  try {
    const conglomerados = await Conglomerado.findAll();
    res.json(conglomerados);
  } catch (err) {
    console.error("Error al obtener conglomerados:", err);
    res.status(500).json({ mensaje: "Error al obtener conglomerados", error: err.message });
  }
});

export default router;
*/




// 📂 src/routes/asignarConglomeradoRoutes.js
import express from "express";
import Conglomerado from "../models/Conglomerado.js";
import Brigada from "../models/Brigada.js";

const router = express.Router();

// GET /api/asignarConglomerado/conglomerados
router.get("/conglomerados", async (req, res) => {
  try {
    const conglomerados = await Conglomerado.findAll();
    res.json(conglomerados);
  } catch (err) {
    console.error("Error al obtener conglomerados:", err);
    res.status(500).json({ mensaje: "Error al obtener conglomerados" });
  }
});

// GET /api/asignarConglomerado/brigadas
router.get("/brigadas", async (req, res) => {
  try {
    const brigadas = await Brigada.findAll({
      include: [
        {
          model: Conglomerado,
          as: "conglomerado", // alias debe coincidir con la relación en el modelo
          attributes: ["id_conglomerado", "codigo", "departamento"]
        }
      ]
    });
    res.json(brigadas);
  } catch (err) {
    console.error("Error al obtener brigadas:", err);
    res.status(500).json({ mensaje: "Error al obtener brigadas" });
  }
});

// POST /api/asignarConglomerado
router.post("/", async (req, res) => {
  try {
    const { brigada_id, conglomerado_id } = req.body;
    if (!brigada_id || !conglomerado_id) {
      return res.status(400).json({ mensaje: "Faltan campos" });
    }

    const brigada = await Brigada.findByPk(brigada_id);
    if (!brigada) return res.status(404).json({ mensaje: "Brigada no encontrada" });

    // Actualizar la brigada con el conglomerado
    await brigada.update({ conglomerado_id });

    res.json({ mensaje: "Conglomerado asignado correctamente" });
  } catch (err) {
    console.error("Error al asignar conglomerado:", err);
    res.status(500).json({ mensaje: "Error al asignar conglomerado" });
  }
});

export default router;
