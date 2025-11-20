// 📂 src/models/usuarioMariaModel.js
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";

const UsuarioMaria = sequelize.define("UsuarioMaria", {
  id_usuario: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  nivel_estudio: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  municipio: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  disponible: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
});

export default UsuarioMaria;
