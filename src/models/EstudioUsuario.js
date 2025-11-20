import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";
import Usuario from "./Usuario.js";

const EstudioUsuario = sequelize.define("estudios_usuario", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  usuario_id: { type: DataTypes.INTEGER, allowNull: false },
  titulo: { type: DataTypes.STRING(150), allowNull: false },
  institucion: { type: DataTypes.STRING(150) },
  anio: { type: DataTypes.INTEGER },
  nivel: { type: DataTypes.ENUM('Técnico','Tecnólogo','Universitario','Posgrado','Otro'), defaultValue: 'Otro' },
  descripcion: { type: DataTypes.TEXT }
}, {
  timestamps: false,
  freezeTableName: true,
});

// Relaciones
EstudioUsuario.belongsTo(Usuario, { foreignKey: "usuario_id" });
Usuario.hasMany(EstudioUsuario, { foreignKey: "usuario_id", as: "estudios" });

export default EstudioUsuario;



/*
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";

const EstudioUsuario = sequelize.define("EstudioUsuario", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  usuario_id: { type: DataTypes.INTEGER, allowNull: false },
  titulo: { type: DataTypes.STRING(150), allowNull: false },
  institucion: { type: DataTypes.STRING(150), allowNull: true },
  anio: { type: DataTypes.INTEGER, allowNull: true },
  nivel: {
    type: DataTypes.ENUM("Técnico", "Tecnólogo", "Universitario", "Posgrado", "Otro"),
    defaultValue: "Otro"
  },
  descripcion: DataTypes.TEXT,
}, {
  tableName: "estudios_usuario",
  timestamps: false,
});

export default EstudioUsuario;
*/

/*
// 📦 src/models/EstudioUsuario.js
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";
import Usuario from "./Usuario.js";


const EstudioUsuario = sequelize.define("estudios_usuarios", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  titulo: { type: DataTypes.STRING, allowNull: true },
  institucion: { type: DataTypes.STRING, allowNull: true },
  anio: { type: DataTypes.INTEGER, allowNull: true },
  nivel: { type: DataTypes.STRING, allowNull: true },
  descripcion: { type: DataTypes.STRING, allowNull: true },
  usuario_id: { type: DataTypes.INTEGER, allowNull: false },
  createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  updatedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
});

// 🔗 Relaciones
EstudioUsuario.belongsTo(Usuario, { foreignKey: "usuario_id" });
Usuario.hasMany(EstudioUsuario, { foreignKey: "usuario_id", as: "estudios" });


export default EstudioUsuario;

*/