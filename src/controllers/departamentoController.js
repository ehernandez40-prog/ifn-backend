import DepartamentoModel from "../models/departamentoModel.js";

// Listar todos los departamentos
export const listarDepartamentos = async (req, res) => {
  try {
    const departamentos = await DepartamentoModel.obtenerTodos();
    res.json(departamentos);
  } catch (error) {
    console.error("Error obteniendo departamentos:", error);
    res.status(500).json({ error: "Error obteniendo departamentos" });
  }
};

// Obtener un departamento por código
export const obtenerDepartamento = async (req, res) => {
  try {
    const { codigo } = req.params;
    const departamento = await DepartamentoModel.obtenerPorId(codigo);

    if (!departamento) {
      return res.status(404).json({ error: "Departamento no encontrado" });
    }

    res.json(departamento);
  } catch (error) {
    console.error("Error obteniendo departamento:", error);
    res.status(500).json({ error: "Error obteniendo el departamento" });
  }
};

// Listar municipios de un departamento
import Municipio from "../models/Municipio.js";

export const listarMunicipios = async (req, res) => {
  try {
    const { codigo } = req.params;

    const municipios = await Municipio.findAll({
      where: { departamento_codigo: codigo },
      order: [["nombre", "ASC"]],
    });

    res.json(municipios); // devuelve [] si no hay municipios
  } catch (error) {
    console.error("Error obteniendo municipios:", error);
    res.status(500).json({ error: "Error obteniendo municipios" });
  }
};




/*
// 📂 src/controllers/departamentoController.js
import DepartamentoModel from "../models/departamentoModel.js";

export const listarDepartamentos = async (req, res) => {
  try {
    const departamentos = await DepartamentoModel.obtenerTodos();
    res.json(departamentos);
  } catch (error) {
    console.error("Error obteniendo departamentos:", error);
    res.status(500).json({ error: "Error obteniendo departamentos" });
  }
};

export const obtenerDepartamento = async (req, res) => {
  try {
    const departamento = await DepartamentoModel.obtenerPorId(req.params.id);

    if (!departamento)
      return res.status(404).json({ error: "Departamento no encontrado" });

    res.json(departamento);
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo el departamento" });
  }
};
*/