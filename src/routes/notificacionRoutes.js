const express = require('express');
const router = express.Router();
const notificacionController = require('../controllers/notificacionController');

router.post('/notificaciones', notificacionController.enviarNotificacion);

module.exports = router;
