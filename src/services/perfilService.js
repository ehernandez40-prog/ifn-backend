import axios from "axios";

const API_URL = "http://localhost:4000/api/perfil";

// 🧩 Función para obtener el token guardado
const getToken = () => localStorage.getItem("token");

// 🔹 Obtener perfil del usuario logueado
export const obtenerPerfil = async () => {
  try {
    const token = getToken();
    const res = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (error) {
    console.error("❌ Error en obtenerPerfil:", error);
    throw error;
  }
};

// 🔹 Guardar o actualizar perfil del usuario
export const guardarPerfil = async (usuario) => {
  try {
    const token = getToken();
    const res = await axios.put(API_URL, usuario, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (error) {
    console.error("❌ Error en guardarPerfil:", error);
    throw error;
  }
};

