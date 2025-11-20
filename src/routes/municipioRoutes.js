const express = require('express');
const MunicipioController = require('../controllers/municipioController');

const router = express.Router();

router.get('/', MunicipioController.listar);
router.get('/:id', MunicipioController.obtener);
router.post('/', MunicipioController.crear);
router.put('/:id', MunicipioController.actualizar);
router.delete('/:id', MunicipioController.eliminar);

module.exports = router;
