import sequelize from "../config/dbMaria.js";
import { QueryTypes } from "sequelize";

const DepartamentoModel = {
  // Listar todos los departamentos
  obtenerTodos: async () => {
    return await sequelize.query(
      "SELECT * FROM departamento ORDER BY nombre ASC",
      { type: QueryTypes.SELECT }
    );
  },

  // Obtener un departamento por código o id
  obtenerPorId: async (codigo) => {
    const departamentos = await sequelize.query(
      "SELECT * FROM departamento WHERE codigo = :codigo",
      {
        replacements: { codigo },
        type: QueryTypes.SELECT
      }
    );
    return departamentos[0] || null;
  },

  // Crear un departamento
  crear: async (nombre, codigo) => {
    const result = await sequelize.query(
      "INSERT INTO departamento (nombre, codigo) VALUES (:nombre, :codigo)",
      {
        replacements: { nombre, codigo },
        type: QueryTypes.INSERT
      }
    );
    return { id: result[0], nombre, codigo };
  },

  // Listar municipios por departamento
  obtenerMunicipios: async (departamento_codigo) => {
    return await sequelize.query(
      "SELECT * FROM municipio WHERE LOWER(departamento_codigo) = LOWER(:codigo) ORDER BY nombre ASC",
      {
        replacements: { codigo: departamento_codigo },
        type: QueryTypes.SELECT
      }
    );
  }
};

export default DepartamentoModel;
