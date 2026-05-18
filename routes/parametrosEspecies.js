const express = require('express');
const router = express.Router();
const parametrosEspeciesController = require('../controllers/parametrosEspeciesController');

router.get('/:id', parametrosEspeciesController.getParametrosById);
router.get('/', parametrosEspeciesController.getAllParametros);
router.post('/', parametrosEspeciesController.createParametros);

module.exports = router;