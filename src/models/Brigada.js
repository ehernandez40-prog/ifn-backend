import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";
import Conglomerado from "./Conglomerado.js";

const Brigada = sequelize.define(
  "Brigada",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    codigo: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },

    fecha_creacion: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },

    fecha_finalizacion: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    estado: {
      type: DataTypes.ENUM("activa", "finalizada"),
      defaultValue: "activa",
    },

    conglomerado_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Conglomerado,
        key: "id",
      },
    },
  },
  {
    tableName: "brigadas",
    timestamps: false,
  }
);

Brigada.belongsTo(Conglomerado, {
  foreignKey: "conglomerado_id",
  targetKey: "id",
  as: "conglomerado",
});

export default Brigada;



/*
import { DataTypes } from "sequelize";
import sequelize from "../config/dbMaria.js";
import Conglomerado from "./Conglomerado.js";

const Brigada = sequelize.define(
  "Brigada",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    codigo: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },

    fecha_creacion: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },

    fecha_finalizacion: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    estado: {
      type: DataTypes.ENUM("activa", "finalizada"),
      defaultValue: "activa",
    },

    conglomerado_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Conglomerado,
        key: "id",
      },
    },
  },
  {
    tableName: "brigadas",
    timestamps: false,
  }
);

Brigada.belongsTo(Conglomerado, {
  foreignKey: "conglomerado_id",
  targetKey: "id",
  as: "conglomerado",
});


export default Brigada;
*/