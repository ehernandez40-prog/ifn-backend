import axios from "axios";

const API = "http://localhost:4000/api/conglomerados";

export const listarConglomerados = async () => {
  try {
    const res = await axios.get(`${API}/pendientes`);
    return res.data;
  } catch (err) {
    console.error("Error listarConglomerados:", err);
    return [];
  }
};

export const aprobarConglomerado = async (id) => {
  try {
    const res = await axios.patch(`${API}/aprobar/${id}`);
    return res.data;
  } catch (err) {
    console.error("Error aprobarConglomerado:", err);
    throw err;
  }
};

export const rechazarConglomerado = async (id) => {
  try {
    const res = await axios.patch(`${API}/rechazar/${id}`);
    return res.data;
  } catch (err) {
    console.error("Error rechazarConglomerado:", err);
    throw err;
  }
};

export const generarConglomerados = async (data) => {
  try {
    const res = await axios.post(`${API}/generar`, data);
    return res.data;
  } catch (err) {
    console.error("Error generarConglomerados:", err);
    throw err;
  }
};
