const express = require('express');
const router = express.Router();
const pilotController = require('../controllers/pilotController');

router.get('/pilotos', pilotController.getAllPilots);
router.get('/pilotos/:id', pilotController.getPilotById);
router.post('/pilotos', pilotController.createPilot);
router.put('/pilotos/:id', pilotController.updatePilot);
router.delete('/pilotos/:id', pilotController.deletePilot);

module.exports = router;
