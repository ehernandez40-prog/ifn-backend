import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";
import Departamento from "./departamento.js";

const Conglomerado = sequelize.define(
  "Conglomerado",  // ← CORREGIDO
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    codigo: {
      type: DataTypes.STRING(10),
      unique: true,
      allowNull: false,
    },
    departamento_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    municipio_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    latitud: {
      type: DataTypes.DECIMAL(10, 6),
      allowNull: false,
    },
    longitud: {
      type: DataTypes.DECIMAL(10, 6),
      allowNull: false,
    },
    altitud: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
    },
    fecha_creacion: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    fecha_aprobacion: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    estado: {
      type: DataTypes.ENUM("pendiente", "aprobado", "rechazado"),
      defaultValue: "pendiente",
    },
  },
  {
    tableName: "conglomerado", // ← tu tabla real
    timestamps: false,
  }
);

// Asociación
Conglomerado.belongsTo(Departamento, { 
  foreignKey: "departamento_id", 
  as: "departamento" 
});

export default Conglomerado;
