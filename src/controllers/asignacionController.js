/*
// 📂 src/controllers/asignacionController.js
import Asignacion from "../models/Asignacion.js";
import Brigada from "../models/Brigada.js";
import Conglomerado from "../models/conglomerado.js";

// GET /api/asignaciones
export const getAsignaciones = async (req, res) => {
  try {
    const asignaciones = await Asignacion.findAll({ include: ["Brigada", "Conglomerado"] });
    res.json(asignaciones);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al obtener asignaciones" });
  }
};

// POST /api/asignaciones
export const crearAsignacion = async (req, res) => {
  const { brigada_id, usuario_id, conglomerado_id, rol } = req.body;

  if (!brigada_id || !usuario_id || !conglomerado_id || !rol) {
    return res.status(400).json({ mensaje: "Faltan datos obligatorios" });
  }

  try {
    const asignacion = await Asignacion.create({
      brigada_id,
      usuario_id,
      conglomerado_id,
      rol
    });

    res.json({ mensaje: "Asignación creada correctamente", asignacion });
  } catch (err) {
    console.error("❌ Error creando asignación:", err);
    res.status(500).json({ mensaje: "Error al crear asignación" });
  }
};



export const listarAsignaciones = async (req, res) => {
  try {
    const asignaciones = await Asignacion.findAll({
      include: [
        {
          model: Brigada,
          attributes: ["id", "codigo", "estado"]
        },
        {
          model: Conglomerado,
          attributes: ["id", "codigo"]
        }
      ]
    });

    res.json(asignaciones);

  } catch (error) {
    console.error("❌ Error listando asignaciones:", error);
    res.status(500).json({ mensaje: "Error obteniendo asignaciones" });
  }
};
*/

// 📂 src/controllers/asignacionController.js

import Asignacion from "../models/Asignacion.js";
import Brigada from "../models/Brigada.js";
import Conglomerado from "../models/conglomerado.js";

/* =====================================================
   1️⃣ LISTAR TODAS LAS ASIGNACIONES
===================================================== */
export const getAsignaciones = async (req, res) => {
  try {
    const asignaciones = await Asignacion.findAll({
      include: [
        { model: Brigada, attributes: ["id", "codigo", "estado"] },
        { model: Conglomerado, attributes: ["id", "codigo"] }
      ]
    });

    res.json(asignaciones);

  } catch (err) {
    console.error("❌ Error obteniendo asignaciones:", err);
    res.status(500).json({ mensaje: "Error al obtener asignaciones" });
  }
};

/* =====================================================
   2️⃣ CREAR ASIGNACIÓN (caso general)
   ⚠ Esto SOLO se usa como fallback si NO usas
   las rutas correctas de asignarConglomeradoRoutes.js
===================================================== */
export const crearAsignacion = async (req, res) => {
  try {
    const { brigada_id, usuario_id, conglomerado_id, rol } = req.body;

    // Validación flexible (según qué tipo de asignación)
    if (!brigada_id && !conglomerado_id) {
      return res.status(400).json({
        mensaje: "Debe enviar brigada_id o conglomerado_id."
      });
    }

    // Crear la asignación sin reglas estrictas
    const asignacion = await Asignacion.create({
      brigada_id: brigada_id || null,
      usuario_id: usuario_id || null,
      conglomerado_id: conglomerado_id || null,
      rol: rol || null
    });

    res.json({
      mensaje: "Asignación creada correctamente",
      asignacion
    });

  } catch (err) {
    console.error("❌ Error creando asignación:", err);
    res.status(500).json({ mensaje: "Error al crear asignación" });
  }
};




/*

import Asignacion from "../models/Asignacion.js";

export const crearAsignacion = async (req, res) => {
  try {
    const { conglomerado_id, brigada_id, usuario_id, rol } = req.body;

    if (!conglomerado_id || !brigada_id || !usuario_id || !rol) {
      return res.status(400).json({ mensaje: "Faltan datos obligatorios" });
    }

    const nuevaAsignacion = await Asignacion.create({
      conglomerado_id,
      brigada_id,
      usuario_id,
      rol
    });

    res.status(201).json({
      mensaje: "Asignación creada correctamente",
      asignacion: nuevaAsignacion,
    });
  } catch (error) {
    console.error("❌ Error creando asignación:", error);
    res.status(500).json({ mensaje: "Error creando asignación", error: error.message });
  }
};
*/