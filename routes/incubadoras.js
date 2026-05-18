const express = require('express');
const router = express.Router();
const incubadorasController = require('../controllers/incubadorasController');

// Rutas principales
router.get('/', incubadorasController.getAllIncubadoras);
router.post('/', incubadorasController.createIncubadora);
router.get('/:incubadoraId', incubadorasController.getIncubadora);
router.post('/:incubadoraId/reset', incubadorasController.resetIncubadora);

// Estado actual
router.get('/:incubadoraId/estado_actual', incubadorasController.getEstadoActual);
router.put('/:incubadoraId/estado_actual', incubadorasController.updateEstadoActual);
router.patch('/:incubadoraId/estado_actual', incubadorasController.updateEstadoActual);

// Modo
router.get('/:incubadoraId/modo', incubadorasController.getModo);
router.patch('/:incubadoraId/modo', incubadorasController.updateModo);

// Especie seleccionada
router.get('/:incubadoraId/especie_seleccionada', incubadorasController.getEspecieSeleccionada);
router.put('/:incubadoraId/especie_seleccionada', incubadorasController.updateEspecieSeleccionada);

// Actuadores
router.get('/:incubadoraId/actuadores', incubadorasController.getActuadores);
router.patch('/:incubadoraId/actuadores', incubadorasController.updateActuadores);
router.patch('/:incubadoraId/actuadores/:actuador', incubadorasController.updateActuador);

// Historial
router.get('/:incubadoraId/historial', incubadorasController.getHistorial);
router.post('/:incubadoraId/historial', incubadorasController.addHistorial);
router.put('/:incubadoraId/historial', incubadorasController.resetHistorial);

module.exports = router;