// 📂 frontend/src/api/perfilApi.js
import axios from "axios";

const API_URL = "http://localhost:4000/api/perfil";

const getToken = () => localStorage.getItem("token");

export const obtenerPerfil = async () => {
  try {
    const token = getToken();
    const res = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (error) {
    console.error("❌ Error al obtener perfil:", error);
    throw error;
  }
};

