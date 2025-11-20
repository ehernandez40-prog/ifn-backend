// 📂 src/models/brigadistaModel.js
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";
import Brigada from "./Brigada.js";  // ✅ Importa default
import UsuarioMaria from "./usuarioMariaModel.js";

const Brigadista = sequelize.define(
  "Brigadista",
  {
    id_brigadista: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_brigada: {
      type: DataTypes.INTEGER,
      references: { model: Brigada, key: "id" }, // coincide con el id en Brigada.js
      allowNull: false,
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      references: { model: UsuarioMaria, key: "id_usuario" },
      allowNull: false,
    },
    rol_brigada: { type: DataTypes.STRING(50), allowNull: false },
  },
  {
    tableName: "brigadistas",
    timestamps: false,
  }
);

// Relaciones
Brigadista.belongsTo(Brigada, { foreignKey: "id_brigada", as: "brigada" });
Brigadista.belongsTo(UsuarioMaria, { foreignKey: "id_usuario", as: "usuario" });

export default Brigadista;
