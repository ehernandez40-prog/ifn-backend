// 📂 src/models/Perfil.js
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";

const Perfil = sequelize.define("Perfil", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  usuario_id: { type: DataTypes.INTEGER, allowNull: false },

  telefono: { type: DataTypes.STRING(20) },
  direccion: { type: DataTypes.STRING(150) },
  genero: { type: DataTypes.STRING(20) },
  fecha_nacimiento: { type: DataTypes.DATE },
 // foto_url: { type: DataTypes.STRING(255) },
}, {
  tableName: "perfiles",
  timestamps: false,
});

export default Perfil;
