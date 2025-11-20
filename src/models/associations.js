/*
// 📂 src/models/associations.js

import Usuario from "./Usuario.js";
import TipoDocumento from "./TipoDocumento.js";
import EstudioUsuario from "./EstudioUsuario.js";

// 🔗 RELACIÓN: Usuario → TipoDocumento
// Un usuario pertenece a un tipo de documento
Usuario.belongsTo(TipoDocumento, {
  foreignKey: "tipo_documento_id",
  as: "tipoDocumento" // alias único
});
/*
// Un tipo de documento tiene muchos usuarios
TipoDocumento.hasMany(Usuario, {
  foreignKey: "tipo_documento_id",
  as: "usuarios" // alias único
});

// 🔗 RELACIÓN: Usuario → Estudios
// Un usuario puede tener muchos estudios
Usuario.hasMany(EstudioUsuario, {
  foreignKey: "usuario_id",
  as: "estudiosUsuario" // alias cambiado para evitar conflictos
});

// Cada estudio pertenece a un usuario
EstudioUsuario.belongsTo(Usuario, {
  foreignKey: "usuario_id",
  as: "usuario" // alias único
});

export { Usuario, TipoDocumento, EstudioUsuario };
*/