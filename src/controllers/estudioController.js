import pool from "../database/db.js";

// 📌 Obtener todos los estudios de un usuario
export const obtenerEstudiosPorUsuario = async (req, res) => {
  const { usuario_id } = req.params;

  try {
    const [rows] = await pool.query(
      "SELECT * FROM estudios_usuario WHERE usuario_id = ? ORDER BY anio DESC",
      [usuario_id]
    );
    res.json(rows);
  } catch (error) {
    console.error("Error consultando estudios:", error);
    res.status(500).json({ message: "Error obteniendo estudios" });
  }
};

// 📌 Crear un nuevo estudio
export const crearEstudio = async (req, res) => {
  const { usuario_id, titulo, institucion, anio, nivel, descripcion } = req.body;

  try {
    const sql = `
      INSERT INTO estudios_usuario 
      (usuario_id, titulo, institucion, anio, nivel, descripcion)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const [result] = await pool.query(sql, [
      usuario_id,
      titulo,
      institucion,
      anio,
      nivel,
      descripcion
    ]);

    res.json({ message: "Estudio registrado correctamente", id: result.insertId });

  } catch (error) {
    console.error("Error insertando estudio:", error);
    res.status(500).json({ message: "Error guardando estudio" });
  }
};

// 📌 Actualizar un estudio
export const actualizarEstudio = async (req, res) => {
  const { id } = req.params;
  const { titulo, institucion, anio, nivel, descripcion } = req.body;

  try {
    const sql = `
      UPDATE estudios_usuario 
      SET titulo = ?, institucion = ?, anio = ?, nivel = ?, descripcion = ?
      WHERE id = ?
    `;

    await pool.query(sql, [titulo, institucion, anio, nivel, descripcion, id]);

    res.json({ message: "Estudio actualizado correctamente" });

  } catch (error) {
    console.error("Error actualizando estudio:", error);
    res.status(500).json({ message: "Error al actualizar estudio" });
  }
};

// 📌 Eliminar un estudio
export const eliminarEstudio = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM estudios_usuario WHERE id = ?", [id]);
    res.json({ message: "Estudio eliminado correctamente" });

  } catch (error) {
    console.error("Error eliminando estudio:", error);
    res.status(500).json({ message: "Error al eliminar estudio" });
  }
};
