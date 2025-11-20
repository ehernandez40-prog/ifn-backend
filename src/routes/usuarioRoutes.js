import { Router } from "express";
import { filtrarUsuarios, getUsuario, getUsuarios, updateUsuario, deleteUsuario } from "../controllers/usuarioController.js";
import { verificarToken } from "../middlewares/auth.js";

const router = Router();

// 🔹 FILTRAR USUARIOS — debe ir **ANTES** de /:numero_documento
router.get("/filtrar", verificarToken, filtrarUsuarios);

// 🔹 Obtener todos los usuarios
router.get("/", verificarToken, getUsuarios);

// 🔹 Obtener un usuario por número de documento
router.get("/:numero_documento", verificarToken, getUsuario);

// 🔹 Actualizar usuario
router.put("/:numero_documento", verificarToken, updateUsuario);

// 🔹 Eliminar usuario (soft delete)
router.delete("/:numero_documento", verificarToken, deleteUsuario);

export default router;


/*
import { Router } from "express";
import {
  getUsuarios,
  getUsuario,
  updateUsuario,
  deleteUsuario,
  filtrarUsuarios
} from "../controllers/usuarioController.js";
import { verificarToken } from "../middlewares/auth.js";

const router = Router();

router.get("/", verificarToken, getUsuarios);
router.get("/filtrar", verificarToken, filtrarUsuarios);  // 🔹 fija primero
router.get("/:numero_documento", verificarToken, getUsuario); // 🔹 dinámica después

router.put("/:numero_documento", verificarToken, updateUsuario);
router.delete("/:numero_documento", verificarToken, deleteUsuario);

export default router;
*/


/*
import { Router } from "express";
import { Op } from "sequelize";
import Usuario from "../models/Usuario.js";
import EstudioUsuario from "../models/EstudioUsuario.js";
import { verificarToken } from "../middlewares/auth.js";

const router = Router();

// 🔹 Listar todos los usuarios
router.get("/", verificarToken, async (req, res) => {
  const usuarios = await Usuario.findAll({ include: [{ model: EstudioUsuario, as: "estudios" }] });
  res.json(usuarios);
});

// 🔹 Consultar un usuario por número de documento
router.get("/:numero_documento", verificarToken, async (req, res) => {
  const usuario = await Usuario.findOne({
    where: { numero_documento: req.params.numero_documento },
    include: [{ model: EstudioUsuario, as: "estudios" }],
  });
  if (!usuario) return res.status(404).json({ msg: "Usuario no encontrado" });
  res.json(usuario);
});

// 🔹 Filtrar usuarios
router.get("/filtrar", verificarToken, async (req, res) => {
  try {
    const { numero_documento = "", municipio_residencia = "", nivel_academico = "" } = req.query;

    const whereUsuario = {};
    if (numero_documento) whereUsuario.numero_documento = { [Op.like]: `%${numero_documento}%` };
    if (municipio_residencia) whereUsuario.municipio_residencia = { [Op.like]: `%${municipio_residencia}%` };

    const includeEstudios = [];
    if (nivel_academico) {
      includeEstudios.push({
        model: EstudioUsuario,
        as: "EstudioUsuario", // <--- aquí debe coincidir con tu alias en el modelo
        required: true,
        where: { nivel: { [Op.like]: `%${nivel_academico}%` } },
      });
    } else {
      includeEstudios.push({
        model: EstudioUsuario,
        as: "EstudioUsuario", // <--- alias correcto
        required: false,
      });
    }

    const usuarios = await Usuario.findAll({
      where: whereUsuario,
      include: includeEstudios,
      order: [["nombres", "ASC"]],
    });

    res.json(usuarios);
  } catch (error) {
    console.error("ERROR filtrarUsuarios:", error);
    res.status(500).json({ mensaje: "Error consultando usuarios", error: error.message });
  }
});


// 🔹 Actualizar usuario
router.put("/:numero_documento", verificarToken, async (req, res) => {
  const usuario = await Usuario.findOne({ where: { numero_documento: req.params.numero_documento } });
  if (!usuario) return res.status(404).json({ msg: "Usuario no encontrado" });
  await usuario.update(req.body);
  res.json({ msg: "Usuario actualizado", usuario });
});

// 🔹 Eliminar usuario
router.delete("/:numero_documento", verificarToken, async (req, res) => {
  const usuario = await Usuario.findOne({ where: { numero_documento: req.params.numero_documento } });
  if (!usuario) return res.status(404).json({ msg: "Usuario no encontrado" });
  await usuario.destroy();
  res.json({ msg: "Usuario eliminado" });
});

export default router;
*/
