import Usuario from "../models/Usuario.js";
import EstudioUsuario from "../models/EstudioUsuario.js";


router.get("/", verificarToken, getPerfil);         // GET /api/perfil
router.put("/", verificarToken, updatePerfil);      // PUT /api/perfil
router.get("/brigada", verificarToken, getBrigada); // GET /api/perfil/brigada

// 🔹 Obtener perfil del usuario autenticado
export const getPerfil = async (req, res) => {
  try {
    const usuarioId = req.usuario.id;

    const usuario = await Usuario.findByPk(usuarioId, {
      include: { model: EstudioUsuario, as: "estudios" }
    });

    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });

    res.json(usuario);
  } catch (error) {
    console.error("Error al obtener perfil:", error);
    res.status(500).json({ mensaje: "Error al obtener perfil." });
  }
};

// 🔹 Actualizar perfil + estudios
export const updatePerfil = async (req, res) => {
  try {
    const usuarioId = req.usuario.id;
    const { nombres, apellidos, numero_documento, direccion, departamento_residencia, municipio_residencia, celular, estudios } = req.body;

    await Usuario.update(
      { nombres, apellidos, numero_documento, direccion, departamento_residencia, municipio_residencia, celular },
      { where: { id: usuarioId } }
    );

    if (Array.isArray(estudios)) {
      await EstudioUsuario.destroy({ where: { usuario_id: usuarioId } });
      for (let est of estudios) {
        await EstudioUsuario.create({
          usuario_id: usuarioId,
          titulo: est.titulo,
          institucion: est.institucion || null,
          anio: est.anio || null,
          nivel: est.nivel || "Otro",
          descripcion: est.descripcion || null,
        });
      }
    }

    res.json({ mensaje: "Perfil actualizado correctamente." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al actualizar perfil." });
  }
};

// 🔹 Obtener brigada del usuario
export const getBrigada = async (req, res) => {
  try {
    const usuarioId = req.usuario.id;
    // Ejemplo: reemplaza con tu lógica real de obtener la brigada
    const brigada = { id: 1, nombre: "Brigada IFN", usuarioId };
    res.json(brigada);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al obtener brigada" });
  }
};



/*
import Usuario from "../models/Usuario.js";
import TipoDocumento from "../models/TipoDocumento.js";
import EstudioUsuario from "../models/EstudioUsuario.js";

// Obtener perfil del usuario
export const obtenerPerfil = async (req, res) => {
  try {
    const correo = req.user?.correo;
    if (!correo) return res.status(400).json({ msg: "Correo no definido en token" });

    const usuario = await Usuario.findOne({
      where: { correo },
      include: [
        { model: TipoDocumento, as: "tipoDocumento" },
        { model: EstudioUsuario, as: "estudios" }
      ]
    });

    if (!usuario) return res.status(404).json({ msg: "Usuario no encontrado" });

    res.json(usuario);
  } catch (err) {
    console.error("Error obteniendo perfil:", err);
    res.status(500).json({ msg: "Error al obtener perfil" });
  }
};

// Actualizar datos del usuario
export const actualizarPerfil = async (req, res) => {
  try {
    const correo = req.user?.correo;
    const { nombre, apellido, telefono } = req.body;

    const usuario = await Usuario.findOne({ where: { correo } });
    if (!usuario) return res.status(404).json({ msg: "Usuario no encontrado" });

    usuario.nombre = nombre || usuario.nombre;
    usuario.apellido = apellido || usuario.apellido;
    usuario.telefono = telefono || usuario.telefono;

    await usuario.save();
    res.json({ msg: "Perfil actualizado correctamente", usuario });
  } catch (err) {
    console.error("Error actualizando perfil:", err);
    res.status(500).json({ msg: "Error al actualizar perfil" });
  }
};

// Agregar un nuevo estudio
export const agregarEstudio = async (req, res) => {
  try {
    const correo = req.user?.correo;
    const { titulo, institucion, anio, nivel, descripcion } = req.body;

    const usuario = await Usuario.findOne({ where: { correo } });
    if (!usuario) return res.status(404).json({ msg: "Usuario no encontrado" });

    const nuevoEstudio = await EstudioUsuario.create({
      usuario_id: usuario.id,
      titulo,
      institucion,
      anio,
      nivel,
      descripcion
    });

    res.json({ msg: "Estudio agregado", estudio: nuevoEstudio });
  } catch (err) {
    console.error("Error agregando estudio:", err);
    res.status(500).json({ msg: "Error al agregar estudio" });
  }
};

// Eliminar un estudio
export const eliminarEstudio = async (req, res) => {
  try {
    const correo = req.user?.correo;
    const { id } = req.params;

    const usuario = await Usuario.findOne({ where: { correo } });
    if (!usuario) return res.status(404).json({ msg: "Usuario no encontrado" });

    const estudio = await EstudioUsuario.findOne({ where: { id, usuario_id: usuario.id } });
    if (!estudio) return res.status(404).json({ msg: "Estudio no encontrado" });

    await estudio.destroy();
    res.json({ msg: "Estudio eliminado" });
  } catch (err) {
    console.error("Error eliminando estudio:", err);
    res.status(500).json({ msg: "Error al eliminar estudio" });
  }
};
*/



/*
import Usuario from "../models/Usuario.js";
import Estudio from "../models/EstudioUsuario.js";

// 🔹 Obtener perfil del usuario autenticado
export const getPerfil = async (req, res) => {
  try {
    const usuarioId = req.usuario.id; // viene del token (asegúrate de tener middleware de auth)
    
    // Traer usuario
    const usuario = await Usuario.findByPk(usuarioId);

    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });

    // Traer estudios del usuario
    const estudios = await Estudio.findAll({ where: { usuario_id: usuarioId } });

    res.json({ ...usuario.dataValues, estudios });
  } catch (error) {
    console.error("Error al obtener perfil:", error);
    res.status(500).json({ mensaje: "Error al obtener perfil." });
  }
};

// 🔹 Actualizar perfil y estudios
export const updatePerfil = async (req, res) => {
  try {
    const usuarioId = req.usuario.id;
    const {
      nombres,
      apellidos,
      numero_documento,
      direccion,
      departamento_residencia,
      municipio_residencia,
      celular,
      estudios, // Array de estudios desde frontend
    } = req.body;

    // 1️⃣ Actualizar datos básicos del usuario
    await Usuario.update(
      { nombres, apellidos, numero_documento, direccion, departamento_residencia, municipio_residencia, celular },
      { where: { id: usuarioId } }
    );

    // 2️⃣ Guardar estudios
    if (Array.isArray(estudios)) {
      // Eliminar estudios anteriores para sincronizar
      await Estudio.destroy({ where: { usuario_id: usuarioId } });

      // Insertar todos los estudios nuevos
      for (let est of estudios) {
        await Estudio.create({
          usuario_id: usuarioId,
          titulo: est.titulo,
          institucion: est.institucion || null,
          anio: est.anio || null,
          nivel: est.nivel || "Otro",
          descripcion: est.descripcion || null,
        });
      }
    }

    res.json({ mensaje: "Perfil actualizado correctamente." });
  } catch (error) {
    console.error("Error al actualizar perfil:", error);
    res.status(500).json({ mensaje: "Error al actualizar perfil." });
  }
};
*/



/*
import Usuario from "../models/Usuario.js";
import Estudio from "../models/EstudioUsuario.js";

// 🔹 Obtener perfil del usuario autenticado
export const getPerfil = async (req, res) => {
  try {
    const usuarioId = req.usuario.id; // viene del token (asegúrate de tener middleware de auth)
    
    // Traer usuario
    const usuario = await Usuario.findByPk(usuarioId);

    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });

    // Traer estudios del usuario
    const estudios = await Estudio.findAll({ where: { usuario_id: usuarioId } });

    res.json({ ...usuario.dataValues, estudios });
  } catch (error) {
    console.error("Error al obtener perfil:", error);
    res.status(500).json({ mensaje: "Error al obtener perfil." });
  }
};

// 🔹 Actualizar perfil y estudios
export const updatePerfil = async (req, res) => {
  try {
    const usuarioId = req.usuario.id;
    const {
      nombres,
      apellidos,
      numero_documento,
      direccion,
      departamento_residencia,
      municipio_residencia,
      celular,
      estudios, // Array de estudios desde frontend
    } = req.body;

    // 1️⃣ Actualizar datos básicos del usuario
    await Usuario.update(
      { nombres, apellidos, numero_documento, direccion, departamento_residencia, municipio_residencia, celular },
      { where: { id: usuarioId } }
    );

    // 2️⃣ Guardar estudios
    if (Array.isArray(estudios)) {
      // Eliminar estudios anteriores para sincronizar
      await Estudio.destroy({ where: { usuario_id: usuarioId } });

      // Insertar todos los estudios nuevos
      for (let est of estudios) {
        await Estudio.create({
          usuario_id: usuarioId,
          titulo: est.titulo,
          institucion: est.institucion || null,
          anio: est.anio || null,
          nivel: est.nivel || "Otro",
          descripcion: est.descripcion || null,
        });
      }
    }

    res.json({ mensaje: "Perfil actualizado correctamente." });
  } catch (error) {
    console.error("Error al actualizar perfil:", error);
    res.status(500).json({ mensaje: "Error al actualizar perfil." });
  }
};
*/
