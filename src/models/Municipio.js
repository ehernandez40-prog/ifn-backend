import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";

const Municipio = sequelize.define("Municipio", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  codigo: { type: DataTypes.STRING(10), allowNull: false, unique: true },
  departamento_codigo: { type: DataTypes.STRING(5), allowNull: false },
}, {
  tableName: "municipio",
  timestamps: false,
});

export default Municipio;

/*
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";

const Municipio = sequelize.define("Municipio", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  codigo: { type: DataTypes.STRING(10), allowNull: false, unique: true },
  departamento_codigo: { type: DataTypes.STRING(5), allowNull: false },
}, {
  tableName: "municipio",
  timestamps: false,
});

export default Municipio;
*/