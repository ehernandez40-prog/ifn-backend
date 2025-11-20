
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { conectarMongo } from "./config/dbMongo.js"; 
import sequelize from "./config/dbMaria.js";

// Importar asociaciones (si las tienes aparte)
import "./models/associations.js";

// Rutas
import authRoutes from "./routes/authroutes.js";
import perfilRoutes from "./routes/perfilRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import conglomeradoRoutes from "./routes/conglomeradoRoutes.js";

import departamentoRoutes from "./routes/departamentoRoutes.js";
import brigadaRoutes from "./routes/brigadaRoutes.js";
import brigadistaRoutes from "./routes/brigadistaRoutes.js";
import ubicacionRoutes from "./routes/ubicacionRoutes.js";

import asignacionRoutes from "./routes/asignacionRoutes.js";
import asignarConglomeradoRoutes from "./routes/asignarConglomeradoRoutes.js";



// otras rutas...

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => res.send("✅ API IFN Backend funcionando correctamente"));

// Inicializar servidor
const startServer = async () => {
  try {
    await conectarMongo();
    console.log("✅ Conexión a MongoDB exitosa");

    await sequelize.authenticate();
    console.log("✅ Conexión a MariaDB exitosa");

    await sequelize.sync();
    console.log("🔄 Modelos sincronizados con MariaDB");

    // Registrar rutas
    app.use("/api/auth", authRoutes);
    app.use("/api/perfil", perfilRoutes);
    app.use("/api/usuarios", usuarioRoutes);
    app.use("/api/conglomerados", conglomeradoRoutes);

    app.use("/api/departamentos", departamentoRoutes);
    app.use("/api/brigadas", brigadaRoutes);
    app.use("/api/brigadistas", brigadistaRoutes);
    app.use("/api", ubicacionRoutes);

    app.use("/api/asignaciones", asignacionRoutes);
    app.use("/api/asignarConglomerado", asignarConglomeradoRoutes);

    

    // otras rutas...

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));
  } catch (error) {
    console.error("❌ Error al iniciar el servidor:", error.message);
    process.exit(1);
  }
};

startServer();

/*
// 📂 src/server.js

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// 🛢️ Base de Datos
import { conectarMongo } from "./config/dbMongo.js"; 
import sequelize from "./config/dbMaria.js"; 

// 🧩 Importar asociaciones Sequelize (muy importante)
import "./models/associations.js";

// 📦 Importar rutas
import authRoutes from "./routes/authroutes.js";
import conglomeradoRoutes from "./routes/conglomeradoRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import perfilRoutes from "./routes/perfilRoutes.js";
import tiposDocumentoRoutes from "./routes/tiposDocumentoRoutes.js";
import departamentoRoutes from "./routes/departamentoRoutes.js";
import brigadaRoutes from "./routes/brigadaRoutes.js";
import brigadistaRoutes from "./routes/brigadistaRoutes.js";
import ubicacionRoutes from "./routes/ubicacionRoutes.js";
import perfilEmpleadoRoutes from "./routes/perfilEmpleadoRoutes.js";
import asignacionRoutes from "./routes/asignacionRoutes.js";
import asignarConglomeradoRoutes from "./routes/asignarConglomeradoRoutes.js";




dotenv.config();
const app = express();

// 🧰 Middlewares
app.use(cors());
app.use(express.json());

// 🌐 Ruta base de prueba
app.get("/", (req, res) => {
  res.send("✅ API IFN Backend funcionando correctamente");
});

// 🚀 Inicialización del servidor
const startServer = async () => {
  try {
    // 🟢 Conexión a MongoDB
    await conectarMongo();
    console.log("✅ Conexión a MongoDB exitosa");

    // 🟢 Conexión a MariaDB
    await sequelize.authenticate();
    console.log("✅ Conexión a MariaDB exitosa");

    // 🟢 Sincronizar modelos
    await sequelize.sync();
    console.log("🔄 Modelos sincronizados con MariaDB");

    // 🛣️ Registrar rutas
    app.use("/api/auth", authRoutes);
    app.use("/api/perfil", perfilRoutes);      // <--- PERFIL AQUÍ (ya existe y funciona)
    app.use("/api/usuarios", usuarioRoutes);
    app.use("/api/conglomerados", conglomeradoRoutes);
    app.use("/api/tipos-documento", tiposDocumentoRoutes);
    app.use("/api/departamentos", departamentoRoutes);
    app.use("/api/brigadas", brigadaRoutes);
    app.use("/api/brigadistas", brigadistaRoutes);
    app.use("/api", ubicacionRoutes);
    app.use("/api/perfil-empleado", perfilEmpleadoRoutes);
    app.use("/api/asignaciones", asignacionRoutes);
    app.use("/api/asignarConglomerado", asignarConglomeradoRoutes);

    // 🖥️ Iniciar servidor
    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () =>
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
    );
    
  } catch (error) {
    console.error("❌ Error al iniciar el servidor:", error.message);
    process.exit(1);
  }
};

//startServer();
const router = express.Router();

router.get("/perfil", verificarToken, obtenerPerfil);

export default router;}*/