// models/Usuario.js
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";
import TipoDocumento from "./TipoDocumento.js";

const Usuario = sequelize.define("usuarios", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombres: { type: DataTypes.STRING(100), allowNull: false },
  apellidos: { type: DataTypes.STRING(100), allowNull: false },
  tipo_documento_id: { type: DataTypes.INTEGER, allowNull: false },
  numero_documento: { type: DataTypes.STRING(30), allowNull: false, unique: true },
  direccion: { type: DataTypes.STRING(150) },
  departamento_residencia: { type: DataTypes.STRING(100) },
  municipio_residencia: { type: DataTypes.STRING(100) },
  celular: { type: DataTypes.STRING(15) },
  correo: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  rol: { type: DataTypes.ENUM('usuario','administrador','empleado'), defaultValue: 'usuario' },
  estado: { type: DataTypes.ENUM('activo','inactivo'), defaultValue: 'activo' },
  fecha_creacion: { type: DataTypes.DATE }
}, {
  timestamps: false,
  freezeTableName: true,
});

Usuario.belongsTo(TipoDocumento, { foreignKey: "tipo_documento_id", as: "tipoDocumento" });

export default Usuario;



/*
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";

const Usuario = sequelize.define("Usuario", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombres: DataTypes.STRING,
  apellidos: DataTypes.STRING,
  tipo_documento_id: DataTypes.INTEGER,
  numero_documento: DataTypes.STRING,
  direccion: DataTypes.STRING,
  departamento_residencia: DataTypes.STRING,
  municipio_residencia: DataTypes.STRING,
  celular: DataTypes.STRING,
  correo: DataTypes.STRING,
  rol: DataTypes.STRING,
  estado: DataTypes.STRING,
  fecha_creacion: DataTypes.DATE,
}, {
  tableName: "usuarios",
  timestamps: false
});

export default Usuario;
*/

/*
// 📂 src/models/Usuario.js
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";
import TipoDocumento from "./TipoDocumento.js";

const Usuario = sequelize.define("Usuario", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombres: { type: DataTypes.STRING(100), allowNull: false },
  apellidos: { type: DataTypes.STRING(100), allowNull: false },
  tipo_documento_id: { type: DataTypes.INTEGER, allowNull: false },
  numero_documento: { type: DataTypes.STRING(30), allowNull: false, unique: true },
  direccion: { type: DataTypes.STRING(150), allowNull: true },
  departamento_residencia: { type: DataTypes.STRING(100), allowNull: true },
  municipio_residencia: { type: DataTypes.STRING(100), allowNull: true },
  celular: { type: DataTypes.STRING(15), allowNull: true },
  correo: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  rol: { type: DataTypes.ENUM("usuario", "administrador"), defaultValue: "usuario" },
  estado: { type: DataTypes.ENUM("activo", "inactivo"), defaultValue: "activo" },
  fecha_creacion: { type: DataTypes.DATE, allowNull: true },
}, {
  tableName: "usuarios",
  timestamps: false
});

// 🔗 RELACIÓN QUE FALTABA
Usuario.belongsTo(TipoDocumento, { foreignKey: "tipo_documento_id" });
TipoDocumento.hasMany(Usuario, { foreignKey: "tipo_documento_id" });

export default Usuario;
*/