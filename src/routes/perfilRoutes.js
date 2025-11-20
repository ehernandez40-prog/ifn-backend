// 📁 src/routes/perfilRoutes.js
import express from "express";
import { verificarToken } from "../middlewares/auth.js";
import Usuario from "../models/Usuario.js";
import EstudioUsuario from "../models/EstudioUsuario.js";

const router = express.Router();

/* ======================================================
   Middleware: validar token y obtener usuario DB
   o marcar primer ingreso
====================================================== */
const validarUsuario = async (req, res, next) => {
  try {
    const email = req.usuario?.email;
    if (!email) return res.status(401).json({ message: "Token inválido o no contiene email" });

    let usuario = await Usuario.findOne({
      where: { correo: email },
      include: [{ model: EstudioUsuario, as: "estudios", required: false }],
    });

    if (!usuario) {
      // Primer ingreso: se pasará info para crear usuario
      req.primerIngreso = true;
      req.email = email;
      req.rolMongo = req.usuario?.rol || "usuario"; // tomar rol de MongoDB
      req.usuarioDB = null;
      return next();
    }

    req.usuarioDB = usuario;
    next();
  } catch (err) {
    console.error("ERROR validando usuario:", err);
    res.status(500).json({ message: "Error verificando usuario", error: err.message });
  }
};

/* ======================================================
   GET /api/perfil → Obtener perfil completo
====================================================== */
router.get("/", verificarToken, validarUsuario, (req, res) => {
  try {
    if (req.primerIngreso) {
      return res.status(200).json({
        message: "Perfil vacío, por favor actualice su información.",
        usuario: {
          correo: req.email,
          nombres: "",
          apellidos: "",
          numero_documento: "",
          direccion: "",
          departamento_residencia: "",
          municipio_residencia: "",
          celular: "",
          tipo_documento_id: null,
          rol: req.rolMongo,
          estado: "activo",
          estudios: [],
        },
      });
    }
    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR GET /api/perfil:", err);
    res.status(500).json({ message: "Error cargando perfil", error: err.message });
  }
});

/* ======================================================
   PUT /api/perfil → Crear o actualizar perfil
====================================================== */
router.put("/", verificarToken, validarUsuario, async (req, res) => {
  try {
    const campos = [
      "nombres",
      "apellidos",
      "tipo_documento_id",
      "numero_documento",
      "direccion",
      "departamento_residencia",
      "municipio_residencia",
      "celular",
      "estado"
    ];

    const datosActualizar = {};
    campos.forEach(c => {
      if (req.body[c] !== undefined) datosActualizar[c] = req.body[c];
    });

    let usuario = req.usuarioDB;

    if (req.primerIngreso || !usuario) {
      // Crear usuario en MariaDB
      usuario = await Usuario.create({
        correo: req.email,
        rol: req.rolMongo || "usuario",
        ...datosActualizar
      });
    } else {
      // Actualizar usuario existente
      await usuario.update(datosActualizar);
    }

    // Refrescar estudios
    const estudios = await EstudioUsuario.findAll({ where: { usuario_id: usuario.id } });

    res.json({ message: "Perfil actualizado correctamente", usuario, estudios });
  } catch (err) {
    console.error("ERROR PUT /api/perfil:", err);
    res.status(500).json({ message: "Error actualizando perfil", error: err.message });
  }
});

/* ======================================================
   POST /api/perfil/estudios → Agregar estudio
====================================================== */
router.post("/estudios", verificarToken, validarUsuario, async (req, res) => {
  try {
    if (req.primerIngreso) return res.status(400).json({ message: "Completa primero tu perfil" });

    const { titulo, institucion, anio, nivel, descripcion } = req.body;

    const nuevoEstudio = await EstudioUsuario.create({
      usuario_id: req.usuarioDB.id,
      titulo, institucion, anio, nivel, descripcion
    });

    const estudios = await EstudioUsuario.findAll({ where: { usuario_id: req.usuarioDB.id } });

    res.json({ message: "Estudio agregado", usuario: req.usuarioDB, estudios });
  } catch (err) {
    console.error("ERROR POST /api/perfil/estudios:", err);
    res.status(500).json({ message: "Error agregando estudio", error: err.message });
  }
});

/* ======================================================
   PUT /api/perfil/estudios/:id → Editar estudio
====================================================== */
router.put("/estudios/:id", verificarToken, validarUsuario, async (req, res) => {
  try {
    const estudio = await EstudioUsuario.findByPk(req.params.id);
    if (!estudio) return res.status(404).json({ message: "Estudio no encontrado" });

    if (estudio.usuario_id !== req.usuarioDB.id)
      return res.status(403).json({ message: "No puedes editar estudios de otro usuario" });

    await estudio.update(req.body);

    res.json({ message: "Estudio actualizado", usuario: req.usuarioDB, estudio });
  } catch (err) {
    console.error("ERROR PUT /api/perfil/estudios/:id:", err);
    res.status(500).json({ message: "Error actualizando estudio", error: err.message });
  }
});

/* ======================================================
   DELETE /api/perfil/estudios/:id → Eliminar estudio
====================================================== */
router.delete("/estudios/:id", verificarToken, validarUsuario, async (req, res) => {
  try {
    const estudio = await EstudioUsuario.findByPk(req.params.id);
    if (!estudio) return res.status(404).json({ message: "Estudio no encontrado" });

    if (estudio.usuario_id !== req.usuarioDB.id)
      return res.status(403).json({ message: "No puedes eliminar estudios de otro usuario" });

    await estudio.destroy();

    const estudios = await EstudioUsuario.findAll({ where: { usuario_id: req.usuarioDB.id } });

    res.json({ message: "Estudio eliminado", usuario: req.usuarioDB, estudios });
  } catch (err) {
    console.error("ERROR DELETE /api/perfil/estudios/:id:", err);
    res.status(500).json({ message: "Error eliminando estudio", error: err.message });
  }
});

export default router;





/* Funciona - 7:00 PM
// 📁 src/routes/perfilRoutes.js
import express from "express";
import { verificarToken } from "../middlewares/auth.js";
import Usuario from "../models/Usuario.js";
import EstudioUsuario from "../models/EstudioUsuario.js";

const router = express.Router();

/* ======================================================
   Middleware: validar token y obtener usuario DB
====================================================== *-/
const validarUsuario = async (req, res, next) => {
  try {
    const email = req.usuario?.email;
    if (!email) return res.status(401).json({ message: "Token inválido o no contiene email" });

    let usuario = await Usuario.findOne({
      where: { correo: email },
      include: [{ model: EstudioUsuario, as: "estudios", required: false }],
    });

    if (!usuario) {
      return res.status(200).json({
        message: "Perfil vacío, por favor actualice su información.",
        usuario: {
          correo: email,
          nombres: "",
          apellidos: "",
          numero_documento: "",
          direccion: "",
          departamento_residencia: "",
          municipio_residencia: "",
          celular: "",
          tipo_documento_id: null,
          rol: "Coordinador",
          estado: "Activo",
          estudios: [],
        },
      });
    }

    req.usuarioDB = usuario;
    next();
  } catch (err) {
    console.error("ERROR validando usuario:", err);
    res.status(500).json({ message: "Error verificando usuario", error: err.message });
  }
};

/* ======================================================
   GET /api/perfil → Obtener perfil completo
====================================================== *-/
router.get("/", verificarToken, validarUsuario, (req, res) => {
  try {
    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR GET /api/perfil:", err);
    res.status(500).json({ message: "Error cargando perfil", error: err.message });
  }
});

/* ======================================================
   PUT /api/perfil → Actualizar perfil
====================================================== *-/
router.put("/", verificarToken, validarUsuario, async (req, res) => {
  try {
    const { nombres, apellidos, direccion, departamento_residencia, municipio_residencia, celular } = req.body;

    await req.usuarioDB.update({ nombres, apellidos, direccion, departamento_residencia, municipio_residencia, celular });

    res.json({ message: "Perfil actualizado correctamente", usuario: req.usuarioDB });
  } catch (err) {
    console.error("ERROR PUT /api/perfil:", err);
    res.status(500).json({ message: "Error actualizando perfil", error: err.message });
  }
});

/* ======================================================
   POST /api/perfil/estudios → Agregar estudio
====================================================== *-/
router.post("/estudios", verificarToken, validarUsuario, async (req, res) => {
  try {
    const { titulo, institucion, anio, nivel, descripcion } = req.body;

    const nuevoEstudio = await EstudioUsuario.create({
      usuario_id: req.usuarioDB.id,
      titulo, institucion, anio, nivel, descripcion,
    });

    req.usuarioDB.estudios.push(nuevoEstudio);
    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR POST /api/perfil/estudios:", err);
    res.status(500).json({ message: "Error agregando estudio", error: err.message });
  }
});

/* ======================================================
   DELETE /api/perfil/estudios/:id → Eliminar estudio
====================================================== *-/
router.delete("/estudios/:id", verificarToken, validarUsuario, async (req, res) => {
  try {
    const estudio = await EstudioUsuario.findByPk(req.params.id);
    if (!estudio) return res.status(404).json({ message: "Estudio no encontrado" });
    if (estudio.usuario_id !== req.usuarioDB.id) return res.status(403).json({ message: "No puedes eliminar estudios de otro usuario" });

    await estudio.destroy();
    req.usuarioDB.estudios = req.usuarioDB.estudios.filter(e => e.id !== estudio.id);

    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR DELETE /api/perfil/estudios/:id:", err);
    res.status(500).json({ message: "Error eliminando estudio", error: err.message });
  }
});

export default router;
*/



/* Funciona actualmente 6_40 PM
// 📁 src/routes/perfilRoutes.js
import express from "express";
import { verificarToken } from "../middlewares/auth.js";
import Usuario from "../models/Usuario.js";
import EstudioUsuario from "../models/EstudioUsuario.js";

const router = express.Router();

/* ======================================================
   Middleware: validar token y obtener usuario DB
====================================================== *-/
const validarUsuario = async (req, res, next) => {
  try {
    const correo = req.usuario?.correo || req.usuario?.email;
    if (!correo) return res.status(401).json({ message: "Token inválido" });

    const usuario = await Usuario.findOne({
      where: { correo },
      include: [{ model: EstudioUsuario, as: "estudios", required: false }],
    });

    if (!usuario) {
      // Usuario no encontrado → avisar que debe completar su perfil
      return res.status(404).json({ message: "Perfil no encontrado. Por favor actualice su información." });
    }

    req.usuarioDB = usuario;
    next();
  } catch (err) {
    console.error("ERROR validando usuario:", err);
    res.status(500).json({ message: "Error verificando usuario", error: err.message });
  }
};

/* ======================================================
   GET /api/perfil → Obtener perfil completo
====================================================== *-/
router.get("/", verificarToken, validarUsuario, (req, res) => {
  try {
    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR GET /api/perfil:", err);
    res.status(500).json({ message: "Error cargando perfil", error: err.message });
  }
});

/* ======================================================
   GET /api/perfil/brigada → Verificar rol brigada
====================================================== *-/
router.get("/brigada", verificarToken, validarUsuario, (req, res) => {
  try {
    const rolesBrigada = ["jefe_brigada", "tecnico", "coinvestigador", "botanico"];
    const asignado = rolesBrigada.includes(req.usuarioDB.rol);
    res.json({ asignado, rol: req.usuarioDB.rol });
  } catch (err) {
    console.error("ERROR GET /api/perfil/brigada:", err);
    res.status(500).json({ asignado: false, error: err.message });
  }
});

/* ======================================================
   PUT /api/perfil → Actualizar perfil
====================================================== *-/
router.put("/", verificarToken, validarUsuario, async (req, res) => {
  try {
    const { nombres, apellidos, direccion, departamento_residencia, municipio_residencia, celular } = req.body;

    await req.usuarioDB.update({
      nombres,
      apellidos,
      direccion,
      departamento_residencia,
      municipio_residencia,
      celular,
    });

    res.json({ message: "Perfil actualizado correctamente", usuario: req.usuarioDB });
  } catch (err) {
    console.error("ERROR PUT /api/perfil:", err);
    res.status(500).json({ message: "Error actualizando perfil", error: err.message });
  }
});

/* ======================================================
   POST /api/perfil/estudios → Agregar estudio
====================================================== *-/
router.post("/estudios", verificarToken, validarUsuario, async (req, res) => {
  try {
    const { titulo, institucion, anio, nivel, descripcion } = req.body;

    const nuevoEstudio = await EstudioUsuario.create({
      usuario_id: req.usuarioDB.id,
      titulo,
      institucion,
      anio,
      nivel,
      descripcion,
    });

    req.usuarioDB.estudios.push(nuevoEstudio);
    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR POST /api/perfil/estudios:", err);
    res.status(500).json({ message: "Error agregando estudio", error: err.message });
  }
});

/* ======================================================
   PUT /api/perfil/estudios/:id → Editar estudio
====================================================== *-/
router.put("/estudios/:id", verificarToken, validarUsuario, async (req, res) => {
  try {
    const estudio = await EstudioUsuario.findByPk(req.params.id);
    if (!estudio) return res.status(404).json({ message: "Estudio no encontrado" });

    if (estudio.usuario_id !== req.usuarioDB.id)
      return res.status(403).json({ message: "No puedes editar estudios de otro usuario" });

    await estudio.update(req.body);

    const index = req.usuarioDB.estudios.findIndex(e => e.id === estudio.id);
    if (index >= 0) req.usuarioDB.estudios[index] = estudio;

    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR PUT /api/perfil/estudios/:id:", err);
    res.status(500).json({ message: "Error actualizando estudio", error: err.message });
  }
});

/* ======================================================
   DELETE /api/perfil/estudios/:id → Eliminar estudio
====================================================== *-/
router.delete("/estudios/:id", verificarToken, validarUsuario, async (req, res) => {
  try {
    const estudio = await EstudioUsuario.findByPk(req.params.id);
    if (!estudio) return res.status(404).json({ message: "Estudio no encontrado" });

    if (estudio.usuario_id !== req.usuarioDB.id)
      return res.status(403).json({ message: "No puedes eliminar estudios de otro usuario" });

    await estudio.destroy();
    req.usuarioDB.estudios = req.usuarioDB.estudios.filter(e => e.id !== estudio.id);

    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR DELETE /api/perfil/estudios/:id:", err);
    res.status(500).json({ message: "Error eliminando estudio", error: err.message });
  }
});

export default router;
*/

/*
// 📁 src/routes/perfilRoutes.js
import express from "express";
import { verificarToken } from "../middlewares/auth.js";
import Usuario from "../models/Usuario.js";
import EstudioUsuario from "../models/EstudioUsuario.js";

const router = express.Router();

/* ======================================================
   Middleware: validar token y obtener usuario DB
====================================================== *-/
const validarUsuario = async (req, res, next) => {
  try {
    if (!req.usuario?.correo) {
      return res.status(401).json({ message: "Token inválido o no contiene correo" });
    }

    const usuario = await Usuario.findOne({
      where: { correo: req.usuario.correo },
      include: [{ model: EstudioUsuario, as: "estudios", required: false }],
    });

    if (!usuario) {
      // Crear registro vacío si no existe
      const nuevoUsuario = await Usuario.create({
        correo: req.usuario.correo,
        nombres: "",
        apellidos: "",
        numero_documento: "",
        direccion: "",
        departamento_residencia: "",
        municipio_residencia: "",
        celular: "",
        tipo_documento_id: null,
        rol: "Coordinador",
        estado: "Activo",
      });

      req.usuarioDB = nuevoUsuario;
    } else {
      req.usuarioDB = usuario;
    }

    next();
  } catch (err) {
    console.error("ERROR validando usuario:", err);
    res.status(500).json({ message: "Error verificando usuario", error: err.message });
  }
};

/* ======================================================
   GET /api/perfil → Obtener perfil completo del usuario logueado
====================================================== *-/
router.get("/", verificarToken, validarUsuario, (req, res) => {
  try {
    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR GET /api/perfil:", err);
    res.status(500).json({ message: "Error cargando perfil", error: err.message });
  }
});

/* ======================================================
   GET /api/perfil/brigada → Verificar si rol pertenece a brigada
====================================================== *-/
router.get("/brigada", verificarToken, validarUsuario, (req, res) => {
  try {
    const rolesBrigada = ["jefe_brigada", "tecnico", "coinvestigador", "botanico"];
    const asignado = rolesBrigada.includes(req.usuarioDB.rol);
    res.json({ asignado, rol: req.usuarioDB.rol });
  } catch (err) {
    console.error("ERROR GET /api/perfil/brigada:", err);
    res.status(500).json({ asignado: false, error: err.message });
  }
});

/* ======================================================
   PUT /api/perfil → Actualizar perfil
====================================================== *-/
router.put("/", verificarToken, validarUsuario, async (req, res) => {
  try {
    const { nombres, apellidos, direccion, departamento_residencia, municipio_residencia, celular } = req.body;

    await req.usuarioDB.update({
      nombres, apellidos, direccion, departamento_residencia, municipio_residencia, celular
    });

    res.json({ message: "Perfil actualizado correctamente", usuario: req.usuarioDB });
  } catch (err) {
    console.error("ERROR PUT /api/perfil:", err);
    res.status(500).json({ message: "Error actualizando perfil", error: err.message });
  }
});

/* ======================================================
   POST /api/perfil/estudios → Agregar estudio
====================================================== *-/
router.post("/estudios", verificarToken, validarUsuario, async (req, res) => {
  try {
    const { titulo, institucion, anio, nivel, descripcion } = req.body;

    const nuevoEstudio = await EstudioUsuario.create({
      usuario_id: req.usuarioDB.id,
      titulo, institucion, anio, nivel, descripcion,
    });

    req.usuarioDB.estudios.push(nuevoEstudio);
    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR POST /api/perfil/estudios:", err);
    res.status(500).json({ message: "Error agregando estudio", error: err.message });
  }
});

/* ======================================================
   PUT /api/perfil/estudios/:id → Editar estudio
====================================================== *-/
router.put("/estudios/:id", verificarToken, validarUsuario, async (req, res) => {
  try {
    const estudio = await EstudioUsuario.findByPk(req.params.id);
    if (!estudio) return res.status(404).json({ message: "Estudio no encontrado" });
    if (estudio.usuario_id !== req.usuarioDB.id)
      return res.status(403).json({ message: "No puedes editar estudios de otro usuario" });

    await estudio.update(req.body);

    const index = req.usuarioDB.estudios.findIndex(e => e.id === estudio.id);
    if (index >= 0) req.usuarioDB.estudios[index] = estudio;

    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR PUT /api/perfil/estudios/:id:", err);
    res.status(500).json({ message: "Error actualizando estudio", error: err.message });
  }
});

/* ======================================================
   DELETE /api/perfil/estudios/:id → Eliminar estudio
====================================================== *-/
router.delete("/estudios/:id", verificarToken, validarUsuario, async (req, res) => {
  try {
    const estudio = await EstudioUsuario.findByPk(req.params.id);
    if (!estudio) return res.status(404).json({ message: "Estudio no encontrado" });
    if (estudio.usuario_id !== req.usuarioDB.id)
      return res.status(403).json({ message: "No puedes eliminar estudios de otro usuario" });

    await estudio.destroy();
    req.usuarioDB.estudios = req.usuarioDB.estudios.filter(e => e.id !== estudio.id);

    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR DELETE /api/perfil/estudios/:id:", err);
    res.status(500).json({ message: "Error eliminando estudio", error: err.message });
  }
});

/* ======================================================
   GET /api/perfil/:correo → Obtener perfil por correo
   ⚠️ Colocar al final para que no bloquee otras rutas
====================================================== *-/
router.get("/:correo", verificarToken, async (req, res) => {
  try {
    const { correo } = req.params;

    let usuario = await Usuario.findOne({
      where: { correo },
      include: [{ model: EstudioUsuario, as: "estudios", required: false }],
    });

    if (!usuario) {
      // Crear registro vacío si no existe
      usuario = await Usuario.create({
        correo,
        nombres: "",
        apellidos: "",
        numero_documento: "",
        direccion: "",
        departamento_residencia: "",
        municipio_residencia: "",
        celular: "",
        tipo_documento_id: null,
        rol: "Coordinador",
        estado: "Activo",
      });
    }

    res.json(usuario);
  } catch (err) {
    console.error("ERROR GET /api/perfil/:correo:", err);
    res.status(500).json({ message: "Error al obtener o crear perfil", error: err.message });
  }
});

export default router;
*/

/* Funciona bien 

// 📁 src/routes/perfilRoutes.js
import express from "express";
import { verificarToken } from "../middlewares/auth.js";
import Usuario from "../models/Usuario.js";
import EstudioUsuario from "../models/EstudioUsuario.js";

const router = express.Router();


 /* ======================================================
   Middleware: validar token y obtener usuario DB
====================================================== *-/
const validarUsuario = async (req, res, next) => {
  try {
    if (!req.usuario?.email) {
      return res.status(401).json({ message: "Token inválido o no contiene email" });
    }

    const usuario = await Usuario.findOne({
      where: { correo: req.usuario.email },
      include: [{ model: EstudioUsuario, as: "estudios", required: false }],
    });

    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });

    req.usuarioDB = usuario;
    next();
  } catch (err) {
    console.error("ERROR validando usuario:", err);
    res.status(500).json({ message: "Error verificando usuario", error: err.message });
  }
};


/* ======================================================
   GET /api/perfil → Obtener perfil completo
====================================================== *-/
router.get("/", verificarToken, validarUsuario, (req, res) => {
  try {
    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR GET /api/perfil:", err);
    res.status(500).json({ message: "Error cargando perfil", error: err.message });
  }
});

/* ======================================================
   GET /api/perfil/brigada → Verificar si rol pertenece a brigada
====================================================== *-/
router.get("/brigada", verificarToken, validarUsuario, (req, res) => {
  try {
    const rolesBrigada = ["jefe_brigada", "tecnico", "coinvestigador", "botanico"];

    const asignado = rolesBrigada.includes(req.usuarioDB.rol);
    res.json({ asignado, rol: req.usuarioDB.rol });
  } catch (err) {
    console.error("ERROR GET /api/perfil/brigada:", err);
    res.status(500).json({ asignado: false, error: err.message });
  }
});

/* ======================================================
   PUT /api/perfil → Actualizar perfil
====================================================== *-/
router.put("/", verificarToken, validarUsuario, async (req, res) => {
  try {
    const { nombres, apellidos, direccion, departamento_residencia, municipio_residencia, celular } = req.body;

    await req.usuarioDB.update({
      nombres, apellidos, direccion, departamento_residencia, municipio_residencia, celular
    });

    res.json({ message: "Perfil actualizado correctamente", usuario: req.usuarioDB });
  } catch (err) {
    console.error("ERROR PUT /api/perfil:", err);
    res.status(500).json({ message: "Error actualizando perfil", error: err.message });
  }
});

/* ======================================================
   POST /api/perfil/estudios → Agregar estudio
====================================================== *-/
router.post("/estudios", verificarToken, validarUsuario, async (req, res) => {
  try {
    const { titulo, institucion, anio, nivel, descripcion } = req.body;

    const nuevoEstudio = await EstudioUsuario.create({
      usuario_id: req.usuarioDB.id,
      titulo, institucion, anio, nivel, descripcion,
    });

    req.usuarioDB.estudios.push(nuevoEstudio);
    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR POST /api/perfil/estudios:", err);
    res.status(500).json({ message: "Error agregando estudio", error: err.message });
  }
});

/* ======================================================
   PUT /api/perfil/estudios/:id → Editar estudio
====================================================== *-/
router.put("/estudios/:id", verificarToken, validarUsuario, async (req, res) => {
  try {
    const estudio = await EstudioUsuario.findByPk(req.params.id);
    if (!estudio) return res.status(404).json({ message: "Estudio no encontrado" });

    if (estudio.usuario_id !== req.usuarioDB.id)
      return res.status(403).json({ message: "No puedes editar estudios de otro usuario" });

    await estudio.update(req.body);

    const index = req.usuarioDB.estudios.findIndex(e => e.id === estudio.id);
    if (index >= 0) req.usuarioDB.estudios[index] = estudio;

    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR PUT /api/perfil/estudios/:id:", err);
    res.status(500).json({ message: "Error actualizando estudio", error: err.message });
  }
});

/* ======================================================
   DELETE /api/perfil/estudios/:id → Eliminar estudio
====================================================== *-/
router.delete("/estudios/:id", verificarToken, validarUsuario, async (req, res) => {
  try {
    const estudio = await EstudioUsuario.findByPk(req.params.id);
    if (!estudio) return res.status(404).json({ message: "Estudio no encontrado" });

    if (estudio.usuario_id !== req.usuarioDB.id)
      return res.status(403).json({ message: "No puedes eliminar estudios de otro usuario" });

    await estudio.destroy();

    req.usuarioDB.estudios = req.usuarioDB.estudios.filter(e => e.id !== estudio.id);

    res.json(req.usuarioDB);
  } catch (err) {
    console.error("ERROR DELETE /api/perfil/estudios/:id:", err);
    res.status(500).json({ message: "Error eliminando estudio", error: err.message });
  }
});

export default router;
*/


/* Funciona pero no cambia de usuario el perfil
// 📁 src/routes/perfilRoutes.js
import express from "express";
import { verificarToken } from "../utils/token.js";
import Usuario from "../models/Usuario.js";
import EstudioUsuario from "../models/EstudioUsuario.js";

import { getPerfil } from "../controllers/perfilController.js";
import { verificarToken } from "../middlewares/auth.js";


const router = express.Router();

// Ruta para obtener perfil del usuario autenticado
router.get("/", verificarToken, getPerfil);

// Middleware para validar token y usuario
const validarUsuario = async (req, res, next) => {
  if (!req.usuario?.email) return res.status(401).json({ message: "Token inválido o no contiene email" });

  try {
    const usuario = await Usuario.findOne({ where: { correo: req.usuario.email } });
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });

    req.usuarioDB = usuario; // guardamos el usuario encontrado
    next();
  } catch (err) {
    console.error("ERROR validando usuario:", err);
    return res.status(500).json({ message: "Error verificando usuario", error: err.message });
  }
};

/* ======================================================
   GET /api/perfil → Obtener perfil con estudios
====================================================== *-/
router.get("/", verificarToken, validarUsuario, async (req, res) => {
  try {
    const usuario = await Usuario.findOne({
      where: { id: req.usuarioDB.id },
      include: [{ model: EstudioUsuario, as: "estudios", required: false }],
    });
    res.json(usuario);
  } catch (err) {
    console.error("ERROR GET /api/perfil:", err);
    res.status(500).json({ message: "Error cargando perfil", error: err.message });
  }
});

/* ======================================================
   PUT /api/perfil → Actualizar perfil
====================================================== *-/
router.put("/", verificarToken, validarUsuario, async (req, res) => {
  try {
    const { nombres, apellidos, direccion, departamento_residencia, municipio_residencia, celular } = req.body;
    await req.usuarioDB.update({ nombres, apellidos, direccion, departamento_residencia, municipio_residencia, celular });
    res.json({ message: "Perfil actualizado correctamente", usuario: req.usuarioDB });
  } catch (err) {
    console.error("ERROR PUT /api/perfil:", err);
    res.status(500).json({ message: "Error actualizando perfil", error: err.message });
  }
});

/* ======================================================
   POST /api/perfil/estudios → Agregar estudio
====================================================== *-/
router.post("/estudios", verificarToken, validarUsuario, async (req, res) => {
  try {
    const { titulo, institucion, anio, nivel, descripcion } = req.body;
    const nuevoEstudio = await EstudioUsuario.create({
      usuario_id: req.usuarioDB.id,
      titulo, institucion, anio, nivel, descripcion,
    });
    res.json(nuevoEstudio);
  } catch (err) {
    console.error("ERROR POST /api/perfil/estudios:", err);
    res.status(500).json({ message: "Error agregando estudio", error: err.message });
  }
});

/* ======================================================
   PUT /api/perfil/estudios/:id → Editar estudio
====================================================== *-/
router.put("/estudios/:id", verificarToken, validarUsuario, async (req, res) => {
  try {
    const estudio = await EstudioUsuario.findByPk(req.params.id);
    if (!estudio) return res.status(404).json({ message: "Estudio no encontrado" });
    if (estudio.usuario_id !== req.usuarioDB.id) return res.status(403).json({ message: "No puedes editar estudios de otro usuario" });

    await estudio.update(req.body);
    res.json({ message: "Estudio actualizado", estudio });
  } catch (err) {
    console.error("ERROR PUT /api/perfil/estudios/:id:", err);
    res.status(500).json({ message: "Error actualizando estudio", error: err.message });
  }
});

/* ======================================================
   DELETE /api/perfil/estudios/:id → Eliminar estudio
====================================================== *-/
router.delete("/estudios/:id", verificarToken, validarUsuario, async (req, res) => {
  try {
    const estudio = await EstudioUsuario.findByPk(req.params.id);
    if (!estudio) return res.status(404).json({ message: "Estudio no encontrado" });
    if (estudio.usuario_id !== req.usuarioDB.id) return res.status(403).json({ message: "No puedes eliminar estudios de otro usuario" });

    await estudio.destroy();
    res.json({ message: "Estudio eliminado correctamente" });
  } catch (err) {
    console.error("ERROR DELETE /api/perfil/estudios/:id:", err);
    res.status(500).json({ message: "Error eliminando estudio", error: err.message });
  }
});

/* ======================================================
   GET /api/perfil/existe → Verificar datos mínimos
====================================================== *-/
router.get("/existe", verificarToken, validarUsuario, async (req, res) => {
  try {
    const tieneDatos = req.usuarioDB.nombres && req.usuarioDB.apellidos && req.usuarioDB.numero_documento && req.usuarioDB.tipo_documento_id;
    res.json({ existe: !!tieneDatos });
  } catch (err) {
    console.error("ERROR GET /api/perfil/existe:", err);
    res.status(500).json({ message: "Error verificando perfil", error: err.message });
  }
});

/* ======================================================
   GET /api/perfil/brigada → Verificar rol con brigada
====================================================== *-/
router.get("/brigada", verificarToken, validarUsuario, async (req, res) => {
  try {
    const rolesBrigada = ["jefe_brigada", "tecnico", "coinvestigador", "botanico"];
    const asignado = rolesBrigada.includes(req.usuarioDB.role);
    res.json({ asignado, rol: req.usuarioDB.role });
  } catch (err) {
    console.error("ERROR GET /api/perfil/brigada:", err);
    res.status(500).json({ asignado: false, message: "Error verificando brigada", error: err.message });
  }
});

export default router;
*/