/*
import Conglomerado from "../models/conglomeradoModel.js";
import Departamento from "../models/departamento.js";
import Municipio from "../models/municipio.js";

// ============================
// 🟦 FUNCION HAVERSINE
// ============================
function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radio de la tierra en km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ==================================================
// 🟩 GENERAR 4 CONGLOMERADOS + MUNICIPIO AUTOMÁTICO
// ==================================================
export const generarConglomerados = async (req, res) => {
  try {
    const { departamento_id, latitud, longitud, altitud } = req.body;

    if (!departamento_id || !latitud || !longitud) {
      return res.status(400).json({
        mensaje: "Faltan datos: departamento_id, latitud y longitud son obligatorios.",
      });
    }

    // 👉 Buscar el departamento para obtener su CÓDIGO
    const depto = await Departamento.findByPk(departamento_id);

    if (!depto) {
      return res.status(404).json({ mensaje: "Departamento no encontrado" });
    }

    // 👉 Obtener municipios usando el CÓDIGO del departamento
    const municipios = await Municipio.findAll({
      where: { codigo_departamento: depto.codigo },
    });

    if (!municipios.length) {
      return res.status(404).json({
        mensaje: "No hay municipios registrados para este departamento",
      });
    }

    // 👉 Seleccionar el primer municipio (puedes cambiarlo más adelante)
    const municipioFinal = municipios[0].id;

    // 👉 Crear 4 conglomerados
    const promesas = Array.from({ length: 4 }).map((_, i) => {
      const codigo = `C${Date.now().toString().slice(-6)}${i}`;
      return Conglomerado.create({
        codigo,
        departamento_id,
        municipio_id: municipioFinal,
        latitud: parseFloat(latitud) + Math.random() * 0.01,
        longitud: parseFloat(longitud) + Math.random() * 0.01,
        altitud: altitud || null,
        estado: "pendiente",
        fecha_creacion: new Date(),
      });
    });

    const nuevos = await Promise.all(promesas);

    res.status(201).json({
      mensaje: "Conglomerados generados correctamente",
      nuevos,
    });

  } catch (error) {
    console.error("❌ Error generando conglomerados:", error);
    res.status(500).json({
      mensaje: "Error generando conglomerados",
      error: error.message,
    });
  }
};

/*
export const generarConglomerados = async (req, res) => {
  try {
    const { departamento_id, latitud, longitud, altitud } = req.body;

    if (!departamento_id || !latitud || !longitud) {
      return res.status(400).json({
        mensaje: "Faltan datos: departamento_id, latitud y longitud son obligatorios.",
      });
    }

    // 👉 Obtener municipios del departamento
    const municipios = await Municipio.findAll({
      where: { departamento_id },
    });

    if (!municipios.length) {
      return res.status(404).json({ mensaje: "No hay municipios registrados para este departamento" });
    }

    // 👉 Municipio más cercano
    let municipioCercano = null;
    let menorDistancia = Infinity;

    municipios.forEach((mun) => {
      const dist = haversine(latitud, longitud, mun.latitud, mun.longitud);
      if (dist < menorDistancia) {
        menorDistancia = dist;
        municipioCercano = mun;
      }
    });

    if (!municipioCercano) {
      return res.status(400).json({ mensaje: "No se pudo determinar el municipio del conglomerado" });
    }

    // 👉 Crear 4 conglomerados
    const promesas = Array.from({ length: 4 }).map((_, i) => {
      const codigo = `C${Date.now().toString().slice(-6)}${i}`;
      return Conglomerado.create({
        codigo,
        departamento_id,
        municipio_id: municipioCercano.id, // 🔥 GUARDAR MUNICIPIO AUTOMÁTICO
        latitud: parseFloat(latitud) + Math.random() * 0.01,
        longitud: parseFloat(longitud) + Math.random() * 0.01,
        altitud: altitud || null,
        estado: "pendiente",
        fecha_creacion: new Date(),
      });
    });

    const nuevos = await Promise.all(promesas);

    res.status(201).json({
      mensaje: "Conglomerados generados correctamente",
      nuevos,
    });
  } catch (error) {
    console.error("❌ Error generando conglomerados:", error);
    res.status(500).json({ mensaje: "Error generando conglomerados", error: error.message });
  }
};
*-/

// ==================================================
// 🟨 LISTAR PENDIENTES (DEPTO + MUNICIPIO)
// ==================================================
export const listarPendientes = async (req, res) => {
  try {
    const pendientes = await Conglomerado.findAll({
      where: { estado: "pendiente" },
      order: [["fecha_creacion", "DESC"]],
      include: [
        { model: Departamento, as: "departamento", attributes: ["id", "nombre"] },
        { model: Municipio, as: "municipio", attributes: ["id", "nombre"] },
      ],
    });

    res.status(200).json(pendientes);
  } catch (error) {
    console.error("❌ Error listando pendientes:", error);
    res.status(500).json({ mensaje: "Error listando pendientes", error: error.message });
  }
};

// ==================================================
// 🟦 LISTAR APROBADOS + FILTRO + PAGINACIÓN
// ==================================================
export const listarAprobados = async (req, res) => {
  try {
    const { departamento_id, limit = 10, offset = 0 } = req.query;

    const whereClause = { estado: "aprobado" };
    if (departamento_id) whereClause.departamento_id = departamento_id;

    const { count, rows } = await Conglomerado.findAndCountAll({
      where: whereClause,
      include: [
        { model: Departamento, as: "departamento", attributes: ["id", "nombre"] },
        { model: Municipio, as: "municipio", attributes: ["id", "nombre"] },
      ],
      order: [["fecha_aprobacion", "DESC"]],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.status(200).json({ total: count, conglomerados: rows });
  } catch (error) {
    console.error("❌ Error listando aprobados:", error);
    res.status(500).json({ mensaje: "Error listando aprobados", error: error.message });
  }
};

// ==================================================
// 🟩 APROBAR CONGLOMERADO
// ==================================================
export const aprobarConglomerado = async (req, res) => {
  try {
    const { id } = req.params;

    const actualizado = await Conglomerado.update(
      { estado: "aprobado", fecha_aprobacion: new Date() },
      { where: { id } }
    );

    if (!actualizado[0]) {
      return res.status(404).json({ mensaje: "Conglomerado no encontrado" });
    }

    res.status(200).json({ mensaje: "Conglomerado aprobado correctamente" });
  } catch (error) {
    console.error("❌ Error aprobando:", error);
    res.status(500).json({ mensaje: "Error aprobando conglomerado", error: error.message });
  }
};

// ==================================================
// 🟥 RECHAZAR CONGLOMERADO
// ==================================================
export const rechazarConglomerado = async (req, res) => {
  try {
    const { id } = req.params;

    const actualizado = await Conglomerado.update(
      { estado: "rechazado" },
      { where: { id } }
    );

    if (!actualizado[0]) {
      return res.status(404).json({ mensaje: "Conglomerado no encontrado" });
    }

    res.status(200).json({ mensaje: "Conglomerado rechazado correctamente" });
  } catch (error) {
    console.error("❌ Error rechazando conglomerado:", error);
    res.status(500).json({ mensaje: "Error rechazando conglomerado", error: error.message });
  }
};
*/

// Funciona 20-11-2025 10:21AM
import Conglomerado from "../models/conglomerado.js";
import Departamento from "../models/departamento.js";

// 🔹 Generar 4 conglomerados pendientes
export const generarConglomerados = async (req, res) => {
  try {
    const { departamento_id, latitud, longitud, altitud } = req.body;

    if (!departamento_id || !latitud || !longitud) {
      return res.status(400).json({
        mensaje: "Faltan datos obligatorios: departamento_id, latitud y longitud son requeridos.",
      });
    }

    const promesas = Array.from({ length: 4 }).map((_, i) => {
      const codigo = `C${Date.now().toString().slice(-6)}${i}`;
      return Conglomerado.create({
        codigo,
        departamento_id,
        latitud: parseFloat(latitud) + Math.random() * 0.01,
        longitud: parseFloat(longitud) + Math.random() * 0.01,
        altitud: altitud || null,
        estado: "pendiente",
        fecha_creacion: new Date(),
      });
    });

    const nuevos = await Promise.all(promesas);
    res.status(201).json(nuevos);
  } catch (error) {
    console.error("❌ Error generando conglomerados:", error);
    res.status(500).json({ mensaje: "Error generando conglomerados", error: error.message });
  }
};

// 🔹 Listar conglomerados pendientes con nombre de departamento
export const listarPendientes = async (req, res) => {
  try {
    const pendientes = await Conglomerado.findAll({
      where: { estado: "pendiente" },
      order: [["fecha_creacion", "DESC"]],
      include: [
        {
          model: Departamento,
          as: "departamento", // Debe coincidir con belongsTo en el modelo
          attributes: ["id", "nombre"],
        },
      ],
    });

    res.status(200).json(pendientes);
  } catch (error) {
    console.error("❌ Error listando pendientes:", error);
    res.status(500).json({ mensaje: "Error listando conglomerados pendientes", error: error.message });
  }
};

// 🔹 Listar conglomerados aprobados con filtro por departamento y paginación
export const listarAprobados = async (req, res) => {
  try {
    const { departamento_id, limit = 10, offset = 0 } = req.query;

    const whereClause = { estado: "aprobado" };
    if (departamento_id) whereClause.departamento_id = departamento_id;

    const { count, rows } = await Conglomerado.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: Departamento,
          as: "departamento",
          attributes: ["id", "nombre"],
        },
      ],
      order: [["fecha_aprobacion", "DESC"]],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.status(200).json({ total: count, conglomerados: rows });
  } catch (error) {
    console.error("❌ Error listando conglomerados aprobados:", error);
    res.status(500).json({ mensaje: "Error listando conglomerados aprobados", error: error.message });
  }
};

// 🔹 Aprobar conglomerado por id
export const aprobarConglomerado = async (req, res) => {
  try {
    const { id } = req.params;

    const actualizado = await Conglomerado.update(
      { estado: "aprobado", fecha_aprobacion: new Date() },
      { where: { id } }
    );

    if (!actualizado[0]) {
      return res.status(404).json({ mensaje: "Conglomerado no encontrado" });
    }

    res.status(200).json({ mensaje: "Conglomerado aprobado correctamente" });
  } catch (error) {
    console.error("❌ Error aprobando conglomerado:", error);
    res.status(500).json({ mensaje: "Error aprobando conglomerado", error: error.message });
  }
};

// 🔹 Rechazar conglomerado por id
export const rechazarConglomerado = async (req, res) => {
  try {
    const { id } = req.params;

    const actualizado = await Conglomerado.update(
      { estado: "rechazado" },
      { where: { id } }
    );

    if (!actualizado[0]) {
      return res.status(404).json({ mensaje: "Conglomerado no encontrado" });
    }

    res.status(200).json({ mensaje: "Conglomerado rechazado correctamente" });
  } catch (error) {
    console.error("❌ Error rechazando conglomerado:", error);
    res.status(500).json({ mensaje: "Error rechazando conglomerado", error: error.message });
  }
};


