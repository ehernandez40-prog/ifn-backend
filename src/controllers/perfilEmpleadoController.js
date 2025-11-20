import User from "../models/User.js";

// 🔹 Verificar si el perfil ya existe
export const verificarPerfil = async (req, res) => {
  try {
    const { id } = req.params; // id del usuario del token

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    res.json({
      primerIngreso: user.primerIngreso,
      perfilCompletado: user.perfilCompletado,
      estadoEmpleado: user.estadoEmpleado,
      datosPerfil: user.datosPerfil
    });
  } catch (error) {
    console.error("❌ Error verificarPerfil:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// 🔹 Guardar perfil del empleado
export const guardarPerfilEmpleado = async (req, res) => {
  try {
    const { id } = req.params; // id del usuario
    const datos = req.body;   // datos del formulario

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    user.datosPerfil = { ...datos };
    user.primerIngreso = false;
    user.perfilCompletado = true;
    user.estadoEmpleado = "pendiente_asignacion";

    await user.save();

    res.json({
      message: "Perfil guardado correctamente. Esperando asignación a brigada.",
      user: {
        id: user._id,
        perfilCompletado: user.perfilCompletado,
        estadoEmpleado: user.estadoEmpleado
      }
    });
  } catch (error) {
    console.error("❌ Error guardarPerfilEmpleado:", error);
    res.status(500).json({ message: "Error al guardar perfil" });
  }
};
