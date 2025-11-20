import Usuario from "../models/usuarioModel.js";
import Brigada from "../models/brigadaModel.js";

// Crear usuario
export const crearUsuario = async (req, res) => {
  try {
    const { email, password, rolActual } = req.body;

    const nuevoUsuario = new Usuario({
      email,
      password,
      rolActual: rolActual || "empleado"
    });

    const guardado = await nuevoUsuario.save();
    res.status(201).json(guardado);
  } catch (error) {
    console.error("❌ Error creando usuario:", error);
    res.status(500).json({ mensaje: "Error creando usuario", error: error.message });
  }
};

// Listar usuarios
export const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find().populate("brigadaAsignada", "nombre");
    res.status(200).json(usuarios);
  } catch (error) {
    console.error("❌ Error listando usuarios:", error);
    res.status(500).json({ mensaje: "Error listando usuarios", error: error.message });
  }
};

// Asignar usuario a brigada y cambiar rol
export const asignarABrigada = async (req, res) => {
  try {
    const { usuarioId, brigadaId, rol } = req.body;

    const usuario = await Usuario.findById(usuarioId);
    const brigada = await Brigada.findById(brigadaId);

    if (!usuario || !brigada) {
      return res.status(404).json({ mensaje: "Usuario o brigada no encontrado" });
    }

    // Cambiar rol actual y asignar brigada
    usuario.rolActual = rol;
    usuario.brigadaAsignada = brigada._id;
    await usuario.save();

    // Agregar usuario a la brigada
    if (!brigada.miembros.includes(usuario._id)) {
      brigada.miembros.push(usuario._id);
      await brigada.save();
    }

    res.status(200).json({ mensaje: "Usuario asignado a brigada y rol actualizado", usuario });
  } catch (error) {
    console.error("❌ Error asignando usuario a brigada:", error);
    res.status(500).json({ mensaje: "Error asignando usuario a brigada", error: error.message });
  }
};

// Finalizar brigada: vuelve a empleado
export const finalizarBrigada = async (req, res) => {
  try {
    const { usuarioId } = req.body;

    const usuario = await Usuario.findById(usuarioId);
    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    usuario.rolActual = "empleado";
    usuario.brigadaAsignada = null;
    await usuario.save();

    res.status(200).json({ mensaje: "Usuario finalizó brigada y volvió a empleado", usuario });
  } catch (error) {
    console.error("❌ Error finalizando brigada:", error);
    res.status(500).json({ mensaje: "Error finalizando brigada", error: error.message });
  }
};
