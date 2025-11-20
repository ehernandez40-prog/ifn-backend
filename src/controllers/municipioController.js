const MunicipioModel = require('../models/municipioModel');

const MunicipioController = {
    listar: async (req, res) => {
        try {
            const municipios = await MunicipioModel.obtenerTodos();
            res.json(municipios);
        } catch (error) {
            res.status(500).json({ error: "Error obteniendo municipios" });
        }
    },

    obtener: async (req, res) => {
        try {
            const municipio = await MunicipioModel.obtenerPorId(req.params.id);
            if (!municipio) return res.status(404).json({ error: "Municipio no encontrado" });
            res.json(municipio);
        } catch (error) {
            res.status(500).json({ error: "Error obteniendo el municipio" });
        }
    },

    crear: async (req, res) => {
        try {
            const { nombre, departamento_id } = req.body;
            const nuevo = await MunicipioModel.crear(nombre, departamento_id);
            res.status(201).json(nuevo);
        } catch (error) {
            res.status(500).json({ error: "Error creando municipio" });
        }
    },

    actualizar: async (req, res) => {
        try {
            const { nombre, departamento_id } = req.body;
            const actualizado = await MunicipioModel.actualizar(req.params.id, nombre, departamento_id);
            res.json(actualizado);
        } catch (error) {
            res.status(500).json({ error: "Error actualizando municipio" });
        }
    },

    eliminar: async (req, res) => {
        try {
            const eliminado = await MunicipioModel.eliminar(req.params.id);
            res.json(eliminado);
        } catch (error) {
            res.status(500).json({ error: "Error eliminando municipio" });
        }
    }
};

module.exports = MunicipioController;
