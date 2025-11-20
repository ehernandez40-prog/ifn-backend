// 📂 src/controllers/brigadistaController.js
import Brigadista from "../models/brigadistaModel.js";

// ✅ Crear brigadista
export const crearBrigadista = async (req, res) => {
  try {
    const { id_brigada, id_usuario, rol_brigada } = req.body;
    const nuevo = await Brigadista.create({ id_brigada, id_usuario, rol_brigada });
    res.status(201).json(nuevo);
  } catch (error) {
    console.error("Error al crear brigadista:", error);
    res.status(500).json({ message: "Error al crear brigadista" });
  }
};

// ✅ Listar brigadistas
export const listarBrigadistas = async (req, res) => {
  try {
    const brigadistas = await Brigadista.findAll();
    res.json(brigadistas);
  } catch (error) {
    console.error("Error al listar brigadistas:", error);
    res.status(500).json({ message: "Error al listar brigadistas" });
  }
};

// ✅ Actualizar brigadista
export const actualizarBrigadista = async (req, res) => {
  try {
    const { id } = req.params;
    const brigadista = await Brigadista.findByPk(id);
    if (!brigadista)
      return res.status(404).json({ message: "Brigadista no encontrado" });

    await brigadista.update(req.body);
    res.json({ message: "Brigadista actualizado correctamente" });
  } catch (error) {
    console.error("Error al actualizar brigadista:", error);
    res.status(500).json({ message: "Error al actualizar brigadista" });
  }
};

// ✅ Eliminar brigadista
export const eliminarBrigadista = async (req, res) => {
  try {
    const { id } = req.params;
    const brigadista = await Brigadista.findByPk(id);
    if (!brigadista)
      return res.status(404).json({ message: "Brigadista no encontrado" });

    await brigadista.destroy();
    res.json({ message: "Brigadista eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar brigadista:", error);
    res.status(500).json({ message: "Error al eliminar brigadista" });
  }
};
