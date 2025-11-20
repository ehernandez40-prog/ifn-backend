import Usuario from "../models/usuarioModel.js";

// Asignar usuario a brigada y cambiar rol temporal
export const asignarABrigada = async (userId, brigadaId, rolTemporal) => {
  try {
    const rolesPermitidos = ["jefe_brigada", "tecnico", "coinvestigador", "botanico"];
    if (!rolesPermitidos.includes(rolTemporal)) {
      throw new Error("Rol temporal no válido");
    }

    const usuario = await Usuario.findByIdAndUpdate(
      userId,
      { rolActual: rolTemporal, brigadaAsignada: brigadaId },
      { new: true }
    );

    return usuario;
  } catch (error) {
    throw error;
  }
};

// Finalizar trabajo y volver a rol empleado
export const finalizarTrabajo = async (userId) => {
  try {
    const usuario = await Usuario.findByIdAndUpdate(
      userId,
      { rolActual: "empleado", brigadaAsignada: null },
      { new: true }
    );

    return usuario;
  } catch (error) {
    throw error;
  }
};
