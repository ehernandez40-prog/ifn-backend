import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// ✅ Configuración de conexión a tu base de datos IFN_PI
const sequelize = new Sequelize(
  process.env.DB_NAME || "IFN_PI",        // Nombre exacto de tu BD
  process.env.DB_USER || "root",          // Usuario
  process.env.DB_PASSWORD || "Liam",      // Contraseña
  {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 3306,
    dialect: "mariadb",
    logging: false, // Muestra las consultas SQL si lo pones en true
    define: {
      timestamps: false, // Evita que Sequelize intente agregar createdAt/updatedAt
      freezeTableName: true, // Usa el nombre exacto de tus tablas
    },
    dialectOptions: {
      timezone: "-05:00",
    },

  }
);

// ✅ Verificar conexión (solo al iniciar el servidor)
(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexión establecida con MariaDB (IFN_PI).");
  } catch (error) {
    console.error("❌ Error al conectar a MariaDB:", error.message);
  }
})();

export default sequelize;
