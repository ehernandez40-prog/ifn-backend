import Usuario from "../models/usuarioModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// 🔹 Registrar nuevo usuario (solo email, password y rol)
export const registerUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Validar campos obligatorios
    if (!email || !password) {
      return res.status(400).json({ message: "El correo y la contraseña son requeridos." });
    }

    // Validar rol permitido
    const rolesPermitidos = [
      "empleado",
      "administrador",
      "coordinador",
      "jefe_brigada",
      "tecnico",
      "coinvestigador",
      "botanico"
    ];

    if (!rolesPermitidos.includes(role)) {
      return res.status(400).json({ message: "Rol no válido." });
    }

    // Verificar si el correo ya está registrado
    const existingUser = await Usuario.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "El correo ya está registrado." });
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear nuevo usuario
    const nuevoUsuario = new Usuario({
      email,
      password: hashedPassword,
      rolActual: role,
      rolBase: "empleado"
    });

    await nuevoUsuario.save();

    res.status(201).json({
      message: "✅ Usuario registrado correctamente.",
      usuario: {
        id: nuevoUsuario._id,
        email: nuevoUsuario.email,
        role: nuevoUsuario.rolActual
      }
    });
  } catch (error) {
    console.error("❌ Error en registerUser:", error);
    res.status(500).json({
      message: "Error al registrar el usuario.",
      error: error.message
    });
  }
};

// 🔹 Login de usuario (solo email y password)
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar datos
    if (!email || !password) {
      return res.status(400).json({ message: "El correo y la contraseña son requeridos." });
    }

    // Buscar usuario
    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(401).json({ message: "Credenciales inválidas." });
    }

    // Validar contraseña
    const passwordValida = await bcrypt.compare(password, usuario.password);
    if (!passwordValida) {
      return res.status(401).json({ message: "Credenciales inválidas." });
    }

    // Generar token JWT
    const token = jwt.sign(
      { id: usuario._id, role: usuario.rolActual },
      process.env.JWT_SECRET || "clave_secreta",
      { expiresIn: "2h" }
    );

    res.status(200).json({
      message: "✅ Inicio de sesión exitoso.",
      token,
      email: usuario.email,
      role: usuario.rolActual
    });
  } catch (error) {
    console.error("❌ Error en loginUser:", error);
    res.status(500).json({
      message: "Error al iniciar sesión.",
      error: error.message
    });
  }
};
