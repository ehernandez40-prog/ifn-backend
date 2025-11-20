import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";

const Departamento = sequelize.define("Departamento", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  codigo: { type: DataTypes.STRING(5), allowNull: false, unique: true },

}, {
  tableName: "departamento",
  timestamps: false,
});

export default Departamento;

/* funciona
// src/models/departamentoModel.js
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js"; // tu instancia de Sequelize

const Departamento = sequelize.define(
  "Departamento",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    codigo: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "departamento",
    timestamps: false, // tu tabla no tiene createdAt/updatedAt
  }
);

export default Departamento;
*/