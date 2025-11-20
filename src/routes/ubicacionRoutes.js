// 📂 src/routes/ubicacionRoutes.js
import express from "express";
import sequelize from "../config/dbMaria.js"; // tu conexión MariaDB

const router = express.Router();

// GET /api/departamentos/:id/municipios
router.get("/departamentos/:id/municipios", async (req, res) => {
  const departamentoId = req.params.id;
  try {
    const [municipios] = await sequelize.query(
      "SELECT * FROM municipios WHERE departamento_id = ?",
      { replacements: [departamentoId] }
    );
    res.json(municipios);
  } catch (err) {
    console.error("Error cargando municipios:", err);
    res.status(500).json({ msg: "Error al cargar municipios", error: err.message });
  }
});

export default router;
