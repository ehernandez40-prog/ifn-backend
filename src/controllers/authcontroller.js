import User from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// =========================================
// ⭐ Registrar Usuario
// =========================================
export const registerUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email y contraseña son obligatorios" });
    }

    // Verificar si ya existe
    const existingUser = await User.findOne({ email: email.trim().toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: "El usuario ya existe" });
    }

    // Crear usuario
    const newUser = new User({
      email: email.trim().toLowerCase(),
      password,
      role: role || "empleado"
    });

    await newUser.save();

    res.status(201).json({
      message: "Usuario registrado correctamente",
      id: newUser._id,
      role: newUser.role
    });
  } catch (err) {
    console.error("❌ Error en registerUser:", err);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// =========================================
// ⭐ Login de Usuario
// =========================================
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email y contraseña son obligatorios" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    // Comparar contraseña
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Contraseña incorrecta" });
    }

    // Generar token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || "mi_secreto_dev",
      { expiresIn: "8h" }
    );

    res.status(200).json({
      message: "Inicio de sesión exitoso",
      token,
      email: user.email,
      role: user.role
    });
  } catch (err) {
    console.error("❌ Error en login:", err);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const marcarPrimerIngreso = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndUpdate(
      id,
      { primerIngreso: false },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.json({
      message: "Primer ingreso marcado como completado",
      user
    });

  } catch (error) {
    res.status(500).json({
      message: "Error al actualizar primer ingreso",
      error: error.message
    });
  }
};



/* funcional
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// 🎯 Registrar usuario
export const registerUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email y contraseña son obligatorios" });
    }

    // 🔹 Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email: email.trim().toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: "Correo ya registrado" });
    }

    // 🔹 Validar roles permitidos
    const rolesPermitidos = [
      "empleado",
      "administrador",
      "coordinador",
      "jefe_brigada",
      "tecnico",
      "coinvestigador",
      "botanico",
    ];

    const userRole = rolesPermitidos.includes(role) ? role : "empleado";

    // ✅ El modelo encripta automáticamente el password con el pre("save")
    const newUser = new User({
      email: email.trim().toLowerCase(),
      password,
      role: userRole,
    });

    await newUser.save();
    res.status(201).json({ message: "Usuario registrado ✅" });
  } catch (err) {
    console.error("❌ Error al registrar usuario:", err);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// 🎯 Iniciar sesión
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email y contraseña son obligatorios" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    // ✅ Comparar contraseñas correctamente
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Contraseña incorrecta" });
    }

    // ✅ Generar token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || "mi_secreto_dev",
      { expiresIn: "8h" }
    );

    res.status(200).json({
      message: "Inicio de sesión exitoso",
      token,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    console.error("❌ Error en login:", err);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
*/