
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";

const BrigadaUsuario = sequelize.define(
  "BrigadaUsuario",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    brigada_id: { type: DataTypes.INTEGER, allowNull: false },
    usuario_id: { type: DataTypes.INTEGER, allowNull: false },
    rol: {
      type: DataTypes.ENUM("jefe_brigada", "tecnico", "coinvestigador", "botanico"),
      allowNull: false
    }
  },
  {
    tableName: "brigada_usuario",
    timestamps: false
  }
);

export default BrigadaUsuario;
