
// 📂 src/middlewares/auth.js
import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Token no proporcionado" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "mi_secreto_dev");
    req.usuario = decoded; // ✅ Cambia aquí (antes era req.usuario)
    next();
  } catch (error) {
    console.error("❌ Token inválido:", error);
    return res.status(401).json({ msg: "Token inválido o expirado" });
  }
};


/*
// 📂 src/middlewares/auth.js
import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Token no proporcionado" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "mi_secreto_dev");
    req.usuario = decoded; // Contiene { id, correo }
    next();
  } catch (error) {
    console.error("❌ Token inválido:", error);
    return res.status(401).json({ msg: "Token inválido o expirado" });
  }
};
*/