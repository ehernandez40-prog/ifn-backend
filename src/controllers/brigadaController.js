
// 📂 controllers/brigadaController.js
import { Op } from "sequelize";
import Brigada from "../models/Brigada.js";
import Usuario from "../models/Usuario.js";
import BrigadaUsuario from "../models/BrigadaUsuario.js";


// =============================
// 1️⃣ CREAR BRIGADA
// =============================
export const crearBrigada = async (req, res) => {
  try {
    const brigada = await Brigada.create(req.body);
    res.json(brigada);
  } catch (err) {
    console.error("Error creando brigada:", err);
    res.status(500).json({ error: "Error al crear brigada" });
  }
};

// =============================
// 2️⃣ LISTAR BRIGADAS
// =============================
export const listarBrigada = async (req, res) => {
  try {
    const brigada = await Brigada.findAll();
    res.json(brigada);
  } catch (err) {
    console.error("Error listando brigadas:", err);
    res.status(500).json({ error: "Error al listar brigadas" });
  }
};

// =============================
// 3️⃣ ACTUALIZAR BRIGADA
// =============================
export const actualizarBrigada = async (req, res) => {
  try {
    await Brigada.update(req.body, { where: { id: req.params.id } });
    res.json({ msg: "Brigada actualizada" });
  } catch (err) {
    console.error("Error actualizando brigada:", err);
    res.status(500).json({ error: "Error al actualizar brigada" });
  }
};

// ====================================================================
// 4️⃣ USUARIOS DISPONIBLES PARA UNA BRIGADA
// ====================================================================
export const usuariosDisponibles = async (req, res) => {
  try {
    const { brigadaId } = req.query;

    const asignados = await BrigadaUsuario.findAll({
      where: { brigada_id: brigadaId },
      attributes: ["usuario_id"],
    });

    const asignadosIds = asignados.map(a => a.usuario_id);

    const disponibles = await Usuario.findAll({
      where: {
        id: { [Op.notIn]: asignadosIds.length > 0 ? asignadosIds : [0] }
      }
    });

    res.json(disponibles);
  } catch (err) {
    console.error("Error usuarios disponibles:", err);
    res.status(500).json({ error: "Error obteniendo usuarios disponibles" });
  }
};

// ====================================================================
// 5️⃣ USUARIOS RECOMENDADOS PARA JEFE DE BRIGADA
// ====================================================================
export const usuariosRecomendados = async (req, res) => {
  try {
    const recomendados = await Usuario.findAll({
      where: { experiencia_brigadas: { [Op.gte]: 2 } }
    });

    res.json(recomendados);
  } catch (err) {
    console.error("Error recomendados:", err);
    res.status(500).json({ error: "Error obteniendo recomendados" });
  }
};

// ====================================================================
// 6️⃣ ASIGNAR VARIOS USUARIOS A UNA BRIGADA
// ====================================================================
export const asignarUsuarios = async (req, res) => {
  try {
    const { id_brigada, jefe, tecnico, botanico, coinvestigadores } = req.body;

    // ---- Reglas para jefe, técnico y botánico ----
    const rolesUnicos = [
      { rol: "jefe", usuario: jefe },
      { rol: "tecnico", usuario: tecnico },
      { rol: "botanico", usuario: botanico }
    ];

    for (const item of rolesUnicos) {
      if (!item.usuario) continue;

      const existe = await BrigadaUsuario.findOne({
        where: { id_brigada, rol: item.rol }
      });

      if (existe) {
        return res.status(400).json({
          msg: `Ya existe un ${item.rol} asignado a la brigada`
        });
      }

      await BrigadaUsuario.create({
        id_brigada,
        id_usuario: item.usuario,
        rol: item.rol
      });
    }

    // ---- Coinvestigadores (pueden ser varios) ----
    if (coinvestigadores && Array.isArray(coinvestigadores)) {
      for (const id_usuario of coinvestigadores) {
        await BrigadaUsuario.create({
          id_brigada,
          id_usuario,
          rol: "coinvestigador"
        });
      }
    }

    return res.json({ msg: "Usuarios asignados correctamente" });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const eliminarBrigada = async (req, res) => {
  try {
    const { id } = req.params;

    const brigada = await Brigada.findByPk(id);
    if (!brigada) {
      return res.status(404).json({ msg: "Brigada no encontrada" });
    }

    await brigada.destroy();
    return res.json({ msg: "Brigada eliminada correctamente" });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error eliminando brigada" });
  }
};


/* Funciona- toca camboiar asignar brigada
// 📂 controllers/brigadaController.js
import { Op } from "sequelize";
import Brigada from "../models/Brigada.js";
import Usuario from "../models/Usuario.js";
import BrigadaUsuario from "../models/BrigadaUsuario.js";



// =============================
// 1️⃣ CREAR BRIGADA
// =============================
export const crearBrigada = async (req, res) => {
  try {
    const brigada = await Brigada.create(req.body);
    res.json(brigada);
  } catch (err) {
    console.error("Error creando brigada:", err);
    res.status(500).json({ error: "Error al crear brigada" });
  }
};

// =============================
// 2️⃣ LISTAR BRIGADAS
// =============================
export const listarBrigada = async (req, res) => {
  try {
    const brigada = await Brigada.findAll();
    res.json(brigada);
  } catch (err) {
    console.error("Error listando brigadas:", err);
    res.status(500).json({ error: "Error al listar brigadas" });
  }
};

// =============================
// 3️⃣ ACTUALIZAR BRIGADA
// =============================
export const actualizarBrigada = async (req, res) => {
  try {
    await Brigada.update(req.body, { where: { id: req.params.id } });
    res.json({ msg: "Brigada actualizada" });
  } catch (err) {
    console.error("Error actualizando brigada:", err);
    res.status(500).json({ error: "Error al actualizar brigada" });
  }
};

// ====================================================================
// 4️⃣ USUARIOS DISPONIBLES PARA UNA BRIGADA
// ====================================================================
export const usuariosDisponibles = async (req, res) => {
  try {
    const { brigadaId } = req.query;

    // Buscar usuarios ya asignados a esta brigada
    const asignados = await BrigadaUsuario.findAll({
      where: { brigada_id: brigadaId },
      attributes: ["usuario_id"],
    });

    const asignadosIds = asignados.map(a => a.usuario_id);

    // Usuarios que NO están asignados
    const disponibles = await Usuario.findAll({
      where: {
        id: { [Op.notIn]: asignadosIds.length > 0 ? asignadosIds : [0] }
      }
    });

    res.json(disponibles);
  } catch (err) {
    console.error("Error usuarios disponibles:", err);
    res.status(500).json({ error: "Error obteniendo usuarios disponibles" });
  }
};

// ====================================================================
// 5️⃣ USUARIOS RECOMENDADOS PARA JEFE DE BRIGADA
// ====================================================================
export const usuariosRecomendados = async (req, res) => {
  try {
    const recomendados = await Usuario.findAll({
      where: { experiencia_brigadas: { [Op.gte]: 2 } }
    });

    res.json(recomendados);
  } catch (err) {
    console.error("Error recomendados:", err);
    res.status(500).json({ error: "Error obteniendo recomendados" });
  }
};

/*
// ====================================================================
// 6️⃣ ASIGNAR ROL A USUARIO EN BRIGADA
// ====================================================================
export const asignarUsuario = async (req, res) => {
  try {
    const { brigadaId, usuarioId, rol } = req.body;

    await BrigadaUsuario.create({
      brigada_id: brigadaId,
      usuario_id: usuarioId,
      rol,
    });

    res.json({ msg: "Usuario asignado correctamente" });
  } catch (err) {
    console.error("Error asignando usuario:", err);
    res.status(500).json({ error: "Error asignando usuario a brigada" });
  }
};
*-/


export const asignarUsuarios = async (req, res) => {
  try {
    const { id } = req.params;
    const { usuarios } = req.body;

    if (!usuarios || usuarios.length === 0) {
      return res.status(400).json({ message: "No se enviaron usuarios." });
    }

    // Eliminar asignaciones anteriores
    await BrigadaUsuario.destroy({ where: { brigada_id: id } });

    // Crear asignaciones nuevas
    for (const u of usuarios) {
      await BrigadaUsuario.create({
        brigada_id: id,
        usuario_id: u.id,
        rol: u.rol,
      });
    }

    return res.json({ message: "Usuarios asignados correctamente." });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error al asignar usuarios." });
  }
};

*/


/*
// 📂 src/controllers/brigadaController.js
import Brigada from "../models/Brigada.js";
import Brigadista from "../models/brigadistaModel.js";
import UsuarioMaria from "../models/usuarioMariaModel.js";

// ✅ Crear Brigada
export const crearBrigada = async (req, res) => {
  try {
    const { nombre_brigada, id_conglomerado } = req.body;
    const nueva = await Brigada.create({ nombre_brigada, id_conglomerado });
    res.status(201).json(nueva);
  } catch (error) {
    console.error("Error al crear brigada:", error);
    res.status(500).json({ message: "Error al crear brigada" });
  }
};

// ✅ Listar Brigadas
export const listarBrigadas = async (req, res) => {
  try {
    const brigadas = await Brigada.findAll();
    res.json(brigadas);
  } catch (error) {
    res.status(500).json({ message: "Error al listar brigadas" });
  }
};

// ✅ Actualizar Brigada
export const actualizarBrigada = async (req, res) => {
  try {
    const { id } = req.params;
    const brigada = await Brigada.findByPk(id);
    if (!brigada) return res.status(404).json({ message: "Brigada no encontrada" });

    await brigada.update(req.body);
    res.json({ message: "Brigada actualizada correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar brigada" });
  }
};

// ✅ Eliminar Brigada
export const eliminarBrigada = async (req, res) => {
  try {
    const { id } = req.params;
    const brigada = await Brigada.findByPk(id);
    if (!brigada) return res.status(404).json({ message: "No encontrada" });

    await brigada.destroy();
    res.json({ message: "Brigada eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar brigada" });
  }
};

// ✅ Asignar Brigadistas a Brigada
export const asignarBrigadistas = async (req, res) => {
  try {
    const { id_brigada, brigadistas } = req.body; // [{id_usuario, rol_brigada}, ...]
    const asignaciones = await Promise.all(
      brigadistas.map(async (b) => {
        return await Brigadista.create({
          id_brigada,
          id_usuario: b.id_usuario,
          rol_brigada: b.rol_brigada,
        });
      })
    );
    res.status(201).json(asignaciones);
  } catch (error) {
    console.error("Error al asignar brigadistas:", error);
    res.status(500).json({ message: "Error al asignar brigadistas" });
  }
};

// ✅ Sugerir Brigadistas según nivel de estudio o ubicación
export const sugerirBrigadistas = async (req, res) => {
  try {
    const { municipio, rol } = req.query;

    let where = {};
    if (municipio) where.municipio = municipio;
    if (rol === "jefe_brigada") where.nivel_estudio = "Ingeniería Forestal";

    const sugeridos = await UsuarioMaria.findAll({
      where,
      limit: 10,
    });

    res.json(sugeridos);
  } catch (error) {
    console.error("Error al sugerir brigadistas:", error);
    res.status(500).json({ message: "Error al sugerir brigadistas" });
  }
};
*/