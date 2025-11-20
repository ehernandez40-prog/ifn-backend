/*
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name: { type: String, default: "" }, // Nombre del empleado
  email: { 
    type: String, 
    required: true, 
    unique: true, 
    lowercase: true, 
    trim: true 
  },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: [
      "administrador",
      "coordinador",
      "jefe_brigada",
      "tecnico",
      "coinvestigador",
      "botanico",
      "empleado"
    ],
    default: "empleado"
  },
  primerIngreso: { type: Boolean, default: true },
  estadoEmpleado: { type: String, default: "pendiente_asignacion" },
  historial: { type: Array, default: [] },
  perfilCompletado: { type: Boolean, default: false }, // ✅ Para saber si ya completó perfil
  datosPerfil: {
    tipoDocumento: { type: String, default: "" },
    documento: { type: String, default: "" },
    telefono: { type: String, default: "" },
    direccion: { type: String, default: "" },
    municipio: { type: String, default: "" },
    departamento: { type: String, default: "" }
  }
}, { timestamps: true });

// 🔐 Encriptar contraseña antes de guardar
userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// ⚡ Evitar OverwriteModelError con nodemon
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
*/

// 📂 src/models/User.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "El correo es obligatorio"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/.+@.+\..+/, "El correo no es válido"],
    },
    password: {
      type: String,
      required: [true, "La contraseña es obligatoria"],
      minlength: [6, "Debe tener mínimo 6 caracteres"],
    },
    role: {
      type: String,
      enum: [
        "administrador",
        "coordinador",
        "jefe_brigada",
        "tecnico",
        "coinvestigador",
        "botanico",
        "empleado",
      ],
      default: "empleado",
    },
  },
  {
    timestamps: true,
    versionKey: false, // evita el campo "__v"
  }
);

// 🔒 Encriptar contraseña antes de guardar
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// 🔑 Método para comparar contraseñas
userSchema.methods.comparePassword = async function (passwordIngresada) {
  return bcrypt.compare(passwordIngresada, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;


/*
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  email: { 
    type: String, 
    required: true, 
    unique: true, 
    lowercase: true, 
    trim: true 
  },

  password: { 
    type: String, 
    required: true 
  },

  role: {
    type: String,
    enum: [
      "administrador",
      "coordinador",
      "jefe_brigada",
      "tecnico",
      "coinvestigador",
      "botanico",
      "empleado"
    ],
    default: "empleado"
  },

  // 🔥🔥 CAMPOS NUEVOS PARA PRIMER INGRESO 🔥🔥
  primerIngreso: { 
    type: Boolean, 
    default: true 
  },

  estadoEmpleado: { 
    type: String, 
    default: "pendiente_asignacion"  // "Esperando ser asignado a brigada"
  },

  historial: {
    type: Array,
    default: []
  }
});

// 🔐 Encriptar contraseña antes de guardar
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

export default mongoose.model("User", userSchema);
*/
/* Funciona estaba  activo
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  email: { 
    type: String, 
    required: true, 
    unique: true, 
    lowercase: true, 
    trim: true 
  },
  password: { 
    type: String, 
    required: true 
  },
  role: {
    type: String,
    enum: [
      "administrador",
      "coordinador",
      "jefe_brigada",
      "tecnico",
      "coinvestigador",
      "botanico",
      "empleado"
    ],
    default: "empleado"
  },
  primerIngreso: { type: Boolean, default: true },
  estadoEmpleado: { type: String, default: "pendiente_asignacion" },
  historial: { type: Array, default: [] }
});

// 🔐 Encriptar contraseña antes de guardar
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function(passwordIngresada) {
  return bcrypt.compare(passwordIngresada, this.password);
};

export default mongoose.model("User", userSchema);
*/