// 📂 src/routes/usuarioRoutes.js
import express from "express";
import Usuario from "../models/Usuario.js";

const router = express.Router();

// 🔹 Obtener todos los usuarios
router.get("/", async (req, res) => {
  try {
    const usuarios = await Usuario.findAll();
    res.json(usuarios); // ✅ Enviar arreglo directamente
  } catch (error) {
    console.error("❌ Error al obtener usuarios:", error);
    res.status(500).json({ message: "Error al obtener usuarios" });
  }
});

export default router;
