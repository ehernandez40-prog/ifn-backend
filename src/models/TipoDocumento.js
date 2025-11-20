import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";

const TipoDocumento = sequelize.define("TipoDocumento", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(50), allowNull: false, unique: true },
}, {
  tableName: "tipos_documento",
  timestamps: false
});

export default TipoDocumento;
