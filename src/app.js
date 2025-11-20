import express from "express";
import cors from "cors";

// 📦 Importar rutas
import authRoutes from "./routes/authRoutes.js";
import conglomeradoRoutes from "./routes/conglomeradoRoutes.js";
import estudioRoutes from "./routes/estudioRoutes.js";
import municipioRoutes from "./routes/municipioRoutes.js";




const app = express();

// 🌐 Middlewares
app.use(cors());
app.use(express.json());

// 🧭 Rutas principales
app.use("/api/auth", authRoutes);
app.use("/api/conglomerados", conglomeradoRoutes);
app.use("/api/estudios", estudioRoutes);
app.use("/api/municipios", municipioRoutes);
app.use("/api/brigadas", brigadaRoutes);




// 🧪 Ruta base de prueba
app.get("/", (req, res) => {
  res.send("✅ API IFN Backend funcionando correctamente");
});

export default app;


