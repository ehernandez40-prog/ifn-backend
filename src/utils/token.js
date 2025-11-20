import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ message: "Token no proporcionado" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token inválido" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.usuario = { email: decoded.email, id: decoded.id }; // debe tener email
    next();
  } catch (err) {
    console.error("Token inválido:", err.message);
    return res.status(401).json({ message: "Token inválido" });
  }
};
