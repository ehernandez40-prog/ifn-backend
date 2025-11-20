// 📂 src/routes/tiposDocumentoRoutes.js
import express from "express";
import TipoDocumento from "../models/TipoDocumento.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const tipos = await TipoDocumento.findAll();
    res.json(tipos);
  } catch (err) {
    console.error("Error cargando tipos documento:", err);
    res.status(500).json({ msg: "Error al cargar tipos documento", error: err.message });
  }
});

export default router;

