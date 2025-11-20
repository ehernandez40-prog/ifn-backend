// 📂 src/models/Brigadista.js
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";
import Brigada from "./Brigada.js";
import UsuarioMaria from "./usuarioMariaModel.js";

const Brigadista = sequelize.define(
  "Brigadista",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    id_brigada: {
      type: DataTypes.INTEGER,
      references: { model: Brigada, key: "id" },
      allowNull: false,
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      references: { model: UsuarioMaria, key: "id" },
      allowNull: false,
    },
    rol_brigada: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: "miembro",
    },
  },
  {
    tableName: "brigadistas",
    timestamps: false,
  }
);

// Asociación
Brigadista.belongsTo(Brigada, { foreignKey: "id_brigada", as: "brigada" });
Brigadista.belongsTo(UsuarioMaria, { foreignKey: "id_usuario", as: "usuario" });

export default Brigadista;
