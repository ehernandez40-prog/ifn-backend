import express from "express";
import Asignacion from "../models/Asignacion.js";
import Usuario from "../models/Usuario.js";
import Brigada from "../models/Brigada.js";
import Conglomerado from "../models/Conglomerado.js";

const router = express.Router();

/* ------------------------------------------------------
   1️⃣ ASIGNAR UNA BRIGADA A UN CONGLOMERADO
------------------------------------------------------ */
router.post("/conglomerado", async (req, res) => {
  try {
    const { conglomerado_id, brigada_id } = req.body;

    if (!conglomerado_id || !brigada_id) {
      return res.status(400).json({ mensaje: "Conglomerado y brigada son obligatorios." });
    }

    const brigada = await Brigada.findByPk(brigada_id);
    const conglomerado = await Conglomerado.findByPk(conglomerado_id);

    if (!brigada || !conglomerado) {
      return res.status(404).json({ mensaje: "Brigada o conglomerado no encontrados." });
    }

    // Validar que el conglomerado no tenga ya brigada asignada
    const existente = await Asignacion.findOne({
      where: { conglomerado_id }
    });

    if (existente) {
      return res.status(400).json({ mensaje: "Este conglomerado ya tiene una brigada asignada." });
    }

    const nuevaAsignacion = await Asignacion.create({
      conglomerado_id,
      brigada_id,
      usuario_id: null,
      rol: null
    });

    res.json({ mensaje: "Brigada asignada correctamente al conglomerado.", nuevaAsignacion });

  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al asignar brigada al conglomerado." });
  }
});

/* ------------------------------------------------------
   2️⃣ ASIGNAR BRIGADISTAS A UNA BRIGADA
------------------------------------------------------ */
router.post("/brigadista", async (req, res) => {
  try {
    const { brigada_id, usuario_id } = req.body;

    if (!brigada_id || !usuario_id) {
      return res.status(400).json({ mensaje: "Brigada y usuario son obligatorios." });
    }

    const usuario = await Usuario.findByPk(usuario_id);
    const brigada = await Brigada.findByPk(brigada_id);

    if (!usuario || !brigada) {
      return res.status(404).json({ mensaje: "Usuario o brigada no encontrados." });
    }

    // Solo empleados pueden ser brigadistas
    if (usuario.rol !== "empleado") {
      return res.status(400).json({ mensaje: "Solo los usuarios con rol 'empleado' pueden ser brigadistas." });
    }

    // Rol que toma desde la brigada automáticamente
    const rolAsignado = brigada.rol_brigada;

    const nuevaAsignacion = await Asignacion.create({
      brigada_id,
      usuario_id,
      conglomerado_id: null,
      rol: rolAsignado
    });

    res.json({ mensaje: "Brigadista asignado correctamente.", nuevaAsignacion });

  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al asignar brigadista." });
  }
});

/* ------------------------------------------------------
   3️⃣ LISTAR ASIGNACIONES (brigadas ↔ conglomerados)
------------------------------------------------------ */
router.get("/", async (req, res) => {
  try {
    const asignaciones = await Asignacion.findAll({
      include: [
        { model: Brigada, attributes: ["id", "codigo"] },
        { model: Conglomerado, attributes: ["id", "codigo"] }
      ],
      where: { usuario_id: null }
    });

    res.json(asignaciones);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al obtener asignaciones." });
  }
});

/* ------------------------------------------------------
   4️⃣ LISTAR BRIGADISTAS DE UNA BRIGADA
------------------------------------------------------ */
router.get("/brigada/:id", async (req, res) => {
  try {
    const asignaciones = await Asignacion.findAll({
      where: { brigada_id: req.params.id },
      include: [
        { model: Usuario, attributes: ["id", "nombres", "apellidos", "correo"] }
      ]
    });

    res.json(asignaciones);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al obtener brigadistas." });
  }
});

/* ------------------------------------------------------
   5️⃣ ELIMINAR UNA ASIGNACIÓN
------------------------------------------------------ */
router.delete("/:id", async (req, res) => {
  try {
    const asignacion = await Asignacion.findByPk(req.params.id);
    if (!asignacion) return res.status(404).json({ mensaje: "Asignación no encontrada." });

    await asignacion.destroy();

    res.json({ mensaje: "Asignación eliminada correctamente." });

  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al eliminar la asignación." });
  }
});

export default router;


/* Funciona 1:07PM
import express from "express";
import Asignacion from "../models/Asignacion.js";
import Usuario from "../models/Usuario.js";
import Brigada from "../models/Brigada.js";
import Conglomerado from "../models/Conglomerado.js";

const router = express.Router();

const rolesBrigada = ["jefe_brigada", "tecnico", "coinvestigador", "botanico"];

/* ------------------------------------------------------
   1️⃣ CREAR ASIGNACIÓN
------------------------------------------------------ *-/
router.post("/", async (req, res) => {
  try {
    const { conglomerado_id, brigada_id, usuario_id, rol } = req.body;

    if (!conglomerado_id || !brigada_id || !usuario_id || !rol) {
      return res.status(400).json({ mensaje: "Todos los campos son obligatorios." });
    }

    if (!rolesBrigada.includes(rol)) {
      return res.status(400).json({ mensaje: "Rol inválido." });
    }

    const usuario = await Usuario.findByPk(usuario_id);
    const brigada = await Brigada.findByPk(brigada_id);
    const conglomerado = await Conglomerado.findByPk(conglomerado_id);

    if (!usuario || !brigada || !conglomerado) {
      return res.status(404).json({ mensaje: "Entidad no encontrada." });
    }

    const asignacionExistente = await Asignacion.findOne({
      where: { usuario_id, conglomerado_id }
    });

    if (asignacionExistente) {
      return res.status(400).json({ mensaje: "El usuario ya está asignado." });
    }

    const nuevaAsignacion = await Asignacion.create({
      conglomerado_id,
      brigada_id,
      usuario_id,
      rol
    });

    res.json({ mensaje: "Asignación creada correctamente.", asignacion: nuevaAsignacion });

  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al crear la asignación." });
  }
});

/* ------------------------------------------------------
   2️⃣ LISTAR TODAS LAS ASIGNACIONES
------------------------------------------------------ *-/
router.get("/", async (req, res) => {
  try {
    const asignaciones = await Asignacion.findAll({
      include: [
       // { model: Usuario, attributes: ["id", "nombres", "apellidos", "correo"] },
        { model: Brigada, attributes: ["id", "codigo"] },
        { model: Conglomerado, attributes: ["id", "codigo"] }
      ]
    });

    res.json(asignaciones);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al obtener asignaciones." });
  }
});


/* ------------------------------------------------------
   3️⃣ LISTAR ASIGNACIONES POR BRIGADA
------------------------------------------------------ *-/
router.get("/brigada/:id", async (req, res) => {
  try {
    const asignaciones = await Asignacion.findAll({
      where: { brigada_id: req.params.id },
      include: [
        { model: Usuario, attributes: ["nombres", "apellidos", "correo"] },
        { model: Conglomerado, attributes: ["nombre"] }
      ]
    });

    res.json(asignaciones);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al obtener asignaciones por brigada." });
  }
});

/* ------------------------------------------------------
   4️⃣ LISTAR ASIGNACIONES POR USUARIO
------------------------------------------------------ *-/
router.get("/usuario/:id", async (req, res) => {
  try {
    const asignaciones = await Asignacion.findAll({
      where: { usuario_id: req.params.id },
      include: [
        { model: Brigada, attributes: ["codigo"] },
        { model: Conglomerado, attributes: ["nombre"] }
      ]
    });

    res.json(asignaciones);

  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al obtener asignaciones del usuario." });
  }
});

/* ------------------------------------------------------
   5️⃣ ACTUALIZAR UNA ASIGNACIÓN
------------------------------------------------------ *-/
router.put("/:id", async (req, res) => {
  try {
    const { rol } = req.body;

    if (rol && !rolesBrigada.includes(rol)) {
      return res.status(400).json({ mensaje: "Rol de brigada inválido." });
    }

    const asignacion = await Asignacion.findByPk(req.params.id);
    if (!asignacion) return res.status(404).json({ mensaje: "Asignación no encontrada." });

    await asignacion.update(req.body);

    res.json({ mensaje: "Asignación actualizada correctamente.", asignacion });

  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al actualizar la asignación." });
  }
});

/* ------------------------------------------------------
   6️⃣ ELIMINAR UNA ASIGNACIÓN
------------------------------------------------------ *-/
router.delete("/:id", async (req, res) => {
  try {
    const asignacion = await Asignacion.findByPk(req.params.id);
    if (!asignacion) return res.status(404).json({ mensaje: "Asignación no encontrada." });

    await asignacion.destroy();

    res.json({ mensaje: "Asignación eliminada correctamente." });

  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al eliminar la asignación." });
  }
});



export default router;
*/

/*
import express from "express";
import Asignacion from "../models/Asignacion.js";
import Usuario from "../models/Usuario.js";
import Brigada from "../models/Brigada.js";
import Conglomerado from "../models/Conglomerado.js";

const router = express.Router();

// 🔹 GET /api/conglomerados - Traer todos los conglomerados
router.get("/conglomerados", async (req, res) => {
  try {
    const conglomerados = await Conglomerado.findAll();
    res.json(conglomerados);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al obtener conglomerados" });
  }
});

// 🔹 GET /api/brigadas - Traer todas las brigadas
router.get("/brigadas", async (req, res) => {
  try {
    const brigadas = await Brigada.findAll();
    res.json(brigadas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al obtener brigadas" });
  }
});

// 🔹 GET /api/usuarios - Traer todos los usuarios
router.get("/usuarios", async (req, res) => {
  try {
    const usuarios = await Usuario.findAll();
    res.json(usuarios);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al obtener usuarios" });
  }
});

// 🔹 POST /api/asignaciones - Crear asignación
router.post("/asignaciones", async (req, res) => {
  const { conglomerado_id, brigada_id, usuario_id, rol } = req.body;

  if (!conglomerado_id || !brigada_id) {
    return res.status(400).json({ mensaje: "Conglomerado y brigada son obligatorios" });
  }

  try {
    const nuevaAsignacion = await Asignacion.create({
      conglomerado_id,
      brigada_id,
      usuario_id: usuario_id || null, // opcional
      rol: rol || "jefe_brigada",     // valor por defecto
    });

    res.json({ mensaje: "Conglomerado asignado a la brigada correctamente", asignacion: nuevaAsignacion });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al crear la asignación" });
  }
});

router.post("/asignaciones", async (req, res) => {
  const { conglomerado_id, brigada_id, usuario_id, rol } = req.body;

  if (!conglomerado_id || !brigada_id || !usuario_id) {
    return res.status(400).json({
      mensaje: "Conglomerado, brigada y usuario son obligatorios."
    });
  }

  const rolesBrigada = ["jefe_brigada", "tecnico", "coinvestigador", "botanico"];
  if (!rolesBrigada.includes(rol)) {
    return res.status(400).json({
      mensaje: "Rol inválido. Roles permitidos: jefe_brigada, tecnico, coinvestigador, botanico."
    });
  }

  try {
    const nuevaAsignacion = await Asignacion.create({
      conglomerado_id,
      brigada_id,
      usuario_id,
      rol
    });

    res.json({
      mensaje: "Usuario asignado correctamente a la brigada.",
      asignacion: nuevaAsignacion
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al crear la asignación." });
  }
});


export default router;
*/