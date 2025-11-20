
import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json({ mensaje: "No hay token de autorización" });
  }

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({ mensaje: "Formato de token inválido" });
  }

  const token = parts[1];

  if (!process.env.JWT_SECRET) {
    console.error("❗ JWT_SECRET no definido en entorno");
    return res.status(500).json({ mensaje: "Error interno del servidor" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.error("Error en verificarToken:", err);
    return res.status(401).json({ mensaje: "Token inválido o expirado" });
  }
};


/*import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ mensaje: "No hay token" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ mensaje: "Token malformado" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // ✅ Aquí se define usuarioId
    next();
  } catch (err) {
    console.error("Error en verificarToken:", err);
    res.status(401).json({ mensaje: "Token inválido o expirado" });
  }
};

*/