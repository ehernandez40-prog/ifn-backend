import Usuario from "../models/Usuario.js";
import EstudioUsuario from "../models/EstudioUsuario.js";
import { Op } from "sequelize";

export const getUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({
      include: { model: EstudioUsuario, as: "estudios" }
    });
    res.json(usuarios);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al obtener usuarios" });
  }
};

export const getUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findOne({
      where: { numero_documento: req.params.numero_documento },
      include: { model: EstudioUsuario, as: "estudios" }
    });
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado" });
    res.json(usuario);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al buscar usuario" });
  }
};

export const updateUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findOne({ where: { numero_documento: req.params.numero_documento } });
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado" });
    await usuario.update(req.body);
    res.json({ mensaje: "Usuario actualizado", datos: usuario });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al actualizar usuario" });
  }
};

export const deleteUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findOne({ where: { numero_documento: req.params.numero_documento } });
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado" });
    await usuario.update({ estado: "inactivo" });
    res.json({ mensaje: "Usuario inactivado", datos: usuario });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al inactivar usuario" });
  }
};

export const filtrarUsuarios = async (req, res) => {
  try {
    const { numero_documento, municipio_residencia, nivel_academico } = req.query;

    const where = {};
    if (numero_documento) where.numero_documento = { [Op.like]: `%${numero_documento}%` };
    if (municipio_residencia) where.municipio_residencia = { [Op.like]: `%${municipio_residencia}%` };

    const usuarios = await Usuario.findAll({
      where,
      include: [{
        model: EstudioUsuario,
        as: "estudios",
        where: nivel_academico ? { nivel: { [Op.like]: `%${nivel_academico}%` } } : undefined,
        required: false
      }]
    });

    res.json(usuarios);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al filtrar usuarios" });
  }
};


/*
import Usuario from "../models/Usuario.js";
import EstudioUsuario from "../models/EstudioUsuario.js";
import { Op } from "sequelize";

/* ======================================================
   CONTROLADORES DE USUARIOS — FUNCIONALES Y CORREGIDOS
====================================================== *-/

// 🔹 Obtener todos los usuarios con sus estudios
export const getUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({
      include: { model: EstudioUsuario, as: "estudios" }
    });

    res.json(usuarios);
  } catch (err) {
    console.error("❌ Error en getUsuarios:", err);
    res.status(500).json({ mensaje: "Error al obtener usuarios" });
  }
};

// 🔹 Consultar un usuario por número de documento
export const getUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findOne({
      where: { numero_documento: req.params.numero_documento },
      include: { model: EstudioUsuario, as: "estudios" }
    });

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    res.json(usuario);
  } catch (err) {
    console.error("❌ Error en getUsuario:", err);
    res.status(500).json({ mensaje: "Error al buscar usuario" });
  }
};

// 🔹 Actualizar usuario por número de documento
export const updateUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findOne({
      where: { numero_documento: req.params.numero_documento }
    });

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    await usuario.update(req.body);

    res.json({
      mensaje: "Usuario actualizado ✅",
      datos: usuario
    });

  } catch (err) {
    console.error("❌ Error en updateUsuario:", err);
    res.status(500).json({ mensaje: "Error al actualizar usuario" });
  }
};

// 🔹 Inactivar usuario (soft delete)
export const deleteUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findOne({
      where: { numero_documento: req.params.numero_documento }
    });

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    await usuario.update({ estado: "inactivo" });

    res.json({
      mensaje: "Usuario inactivado ✅",
      datos: usuario
    });

  } catch (err) {
    console.error("❌ Error en deleteUsuario:", err);
    res.status(500).json({ mensaje: "Error al inactivar usuario" });
  }
};

// 🔹 Filtro avanzado
export const filtrarUsuarios = async (req, res) => {
  const { numero_documento, municipio_residencia, nivel_academico, estado } =
    req.query;

  const where = {
    estado: estado || "activo"
  };

  if (numero_documento) {
    where.numero_documento = numero_documento;
  }

  if (municipio_residencia) {
    where.municipio_residencia = {
      [Op.like]: `%${municipio_residencia}%`
    };
  }

  try {
    const usuarios = await Usuario.findAll({
      where,
      include: [
        {
          model: EstudioUsuario,
          as: "estudios",
          where: nivel_academico
            ? { nivel: nivel_academico }
            : undefined,
          required: false
        }
      ]
    });

    res.json(usuarios);

  } catch (err) {
    console.error("❌ Error en filtrarUsuarios:", err);
    res.status(500).json({ mensaje: "Error al filtrar usuarios" });
  }
};

// 🔹 Registrar primer acceso
export const registrarPrimerAcceso = async (req, res) => {
  try {
    const { numero_documento, datos } = req.body;

    const usuario = await Usuario.findOne({
      where: { numero_documento }
    });

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    await usuario.update(datos);

    res.json({
      mensaje: "Primer acceso registrado ✅",
      datos: usuario
    });

  } catch (err) {
    console.error("❌ Error en registrarPrimerAcceso:", err);
    res.status(500).json({
      mensaje: "Error al registrar primer acceso"
    });
  }
};
*/


/*
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";

// ✔ Correcciones: importar desde /models/
import TipoDocumento from "../models/TipoDocumento.js";
import Municipio from "../models/Municipio.js";
import EstudioUsuario from "../models/EstudioUsuario.js";

const Usuario = sequelize.define("Usuario", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  nombres: { type: DataTypes.STRING(100), allowNull: false },
  apellidos: { type: DataTypes.STRING(100), allowNull: false },

  tipo_documento_id: { type: DataTypes.INTEGER, allowNull: false },
  numero_documento: { type: DataTypes.STRING(30), allowNull: false, unique: true },

  direccion: { type: DataTypes.STRING(150), allowNull: true },

  departamento_residencia: { type: DataTypes.STRING(100), allowNull: true },
  municipio_residencia: { type: DataTypes.STRING(100), allowNull: true },

  celular: { type: DataTypes.STRING(15), allowNull: true },

  correo: { type: DataTypes.STRING(100), allowNull: false, unique: true },

  rol: {
    type: DataTypes.ENUM("usuario", "administrador", "empleado"),
    defaultValue: "usuario",
  },

  estado: {
    type: DataTypes.ENUM("activo", "inactivo"),
    defaultValue: "activo",
  },

  fecha_creacion: { type: DataTypes.DATE, allowNull: true },
}, {
  tableName: "usuarios",
  timestamps: false
});

// ======================================================
// 🔗 RELACIONES CORRECTAS
// ======================================================

// ✔ Tipo documento
Usuario.belongsTo(TipoDocumento, {
  foreignKey: "tipo_documento_id",
  as: "tipoDocumento"
});

// ✔ Municipio
Usuario.belongsTo(Municipio, {
  foreignKey: "municipio_residencia",
  targetKey: "id",
  as: "municipio"
});

// ✔ Estudios
Usuario.hasMany(EstudioUsuario, {
  foreignKey: "usuario_id",
  as: "estudios"
});

EstudioUsuario.belongsTo(Usuario, {
  foreignKey: "usuario_id"
});


// 🔹 Inactivar usuario (soft delete)
export const deleteUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findOne({
      where: { numero_documento: req.params.numero_documento }
    });

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    await usuario.update({ estado: "inactivo" });

    res.json({
      mensaje: "Usuario inactivado ✅",
      datos: usuario
    });

  } catch (err) {
    console.error("❌ Error en deleteUsuario:", err);
    res.status(500).json({ mensaje: "Error al inactivar usuario" });
  }
};


export default Usuario;
*/


/*
import Usuario from "../models/Usuario.js";
import EstudioUsuario from "../models/EstudioUsuario.js";
import { Op } from "sequelize";
import TipoDocumento from "../models/TipoDocumento.js";
import Municipio from "../models/Municipio.js";


/* ======================================================
   CONTROLADORES DE USUARIOS — FUNCIONALES Y CORREGIDOS
====================================================== *-/


export const getUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findOne({
      where: { numero_documento: req.params.numero_documento },
      include: [
        {
          model: TipoDocumento,
          as: "tipoDocumento",
          attributes: ["nombre"]
        },
        {
          model: Municipio,
          as: "municipio",
          attributes: ["nombre"]
        },
        {
          model: EstudioUsuario,
          as: "estudios",
          attributes: ["nivel", "titulo"]
        }
      ]
    });

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    res.json(usuario);
  } catch (err) {
    console.error("❌ Error en getUsuario:", err);
    res.status(500).json({ mensaje: "Error al buscar usuario" });
  }
};



/*
// 🔹 Consultar un usuario por número de documento
export const getUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findOne({
      where: { numero_documento: req.params.numero_documento },
      include: { model: EstudioUsuario, as: "estudios" }
    });

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    res.json(usuario);
  } catch (err) {
    console.error("❌ Error en getUsuario:", err);
    res.status(500).json({ mensaje: "Error al buscar usuario" });
  }
};
*-/
// 🔹 Actualizar usuario por número de documento
export const updateUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findOne({
      where: { numero_documento: req.params.numero_documento }
    });

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    await usuario.update(req.body);

    res.json({
      mensaje: "Usuario actualizado ✅",
      datos: usuario
    });

  } catch (err) {
    console.error("❌ Error en updateUsuario:", err);
    res.status(500).json({ mensaje: "Error al actualizar usuario" });
  }
};

// 🔹 Inactivar usuario (soft delete)
export const deleteUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findOne({
      where: { numero_documento: req.params.numero_documento }
    });

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    await usuario.update({ estado: "inactivo" });

    res.json({
      mensaje: "Usuario inactivado ✅",
      datos: usuario
    });

  } catch (err) {
    console.error("❌ Error en deleteUsuario:", err);
    res.status(500).json({ mensaje: "Error al inactivar usuario" });
  }
};

// 🔹 Filtro avanzado
export const filtrarUsuarios = async (req, res) => {
  const { numero_documento, municipio_residencia, nivel_academico, estado } =
    req.query;

  const where = {
    estado: estado || "activo"
  };

  if (numero_documento) {
    where.numero_documento = numero_documento;
  }

  if (municipio_residencia) {
    where.municipio_residencia = {
      [Op.like]: `%${municipio_residencia}%`
    };
  }

  try {
    const usuarios = await Usuario.findAll({
      where,
      include: [
        {
          model: EstudioUsuario,
          as: "estudios",
          where: nivel_academico
            ? { nivel: nivel_academico }
            : undefined,
          required: false
        }
      ]
    });

    res.json(usuarios);

  } catch (err) {
    console.error("❌ Error en filtrarUsuarios:", err);
    res.status(500).json({ mensaje: "Error al filtrar usuarios" });
  }
};

// 🔹 Registrar primer acceso
export const registrarPrimerAcceso = async (req, res) => {
  try {
    const { numero_documento, datos } = req.body;

    const usuario = await Usuario.findOne({
      where: { numero_documento }
    });

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    await usuario.update(datos);

    res.json({
      mensaje: "Primer acceso registrado ✅",
      datos: usuario
    });

  } catch (err) {
    console.error("❌ Error en registrarPrimerAcceso:", err);
    res.status(500).json({
      mensaje: "Error al registrar primer acceso"
    });
  }
};
*/