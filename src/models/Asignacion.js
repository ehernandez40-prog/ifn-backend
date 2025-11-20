/*
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";
import Usuario from "./Usuario.js";
import Brigada from "./Brigada.js";
import Conglomerado from type: DataTypes.DECIMAL(8, 2);  // ← CORREGIDO

const Asignacion = sequelize.define(
  "asignaciones",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    brigada_id: { type: DataTypes.INTEGER, references: { model: Brigada, key: "id" } },
    usuario_id: { type: DataTypes.INTEGER, references: { model: Usuario, key: "id" } },
    conglomerado_id: { type: DataTypes.INTEGER, allowNull: false },
    rol: { type: DataTypes.ENUM("jefe_brigada","tecnico","coinvestigador","botanico"), allowNull: false }
  },
  { timestamps: false }
);

Asignacion.belongsTo(Usuario, { foreignKey: "usuario_id" });
Asignacion.belongsTo(Brigada, { foreignKey: "brigada_id" });
Asignacion.belongsTo(Conglomerado, { foreignKey: "conglomerado_id" });

Brigada.hasMany(Asignacion, { foreignKey: "brigada_id" });
Conglomerado.hasMany(Asignacion, { foreignKey: "conglomerado_id" });

export default Asignacion;
*/

// Funciona correctamente
// 📂 src/models/Asignacion.js
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";
import Usuario from "./Usuario.js";
import Brigada from "./Brigada.js";
import Conglomerado from "./Conglomerado.js";



const Asignacion = sequelize.define("asignaciones", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  brigada_id: { type: DataTypes.INTEGER, references: { model: Brigada, key: "id" } },
  usuario_id: { type: DataTypes.INTEGER, references: { model: Usuario, key: "id" } },
  conglomerado_id: { type: DataTypes.INTEGER, allowNull: false }, // suponiendo tabla conglomerados
  rol: { type: DataTypes.ENUM("jefe_brigada","tecnico","coinvestigador","botanico"), allowNull: false }
}, { timestamps: false });

Asignacion.belongsTo(Usuario, { foreignKey: "usuario_id" });
Asignacion.belongsTo(Brigada, { foreignKey: "brigada_id" });
Asignacion.belongsTo(Conglomerado, { foreignKey: "conglomerado_id" });

// Brigada
Brigada.hasMany(Asignacion, { foreignKey: "brigada_id" });

// Conglomerado
Conglomerado.hasMany(Asignacion, { foreignKey: "conglomerado_id" });



export default Asignacion;
//*/
