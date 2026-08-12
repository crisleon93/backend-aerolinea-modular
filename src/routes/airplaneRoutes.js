const express = require('express');
const router = express.Router();
const airplaneController = require('../controllers/airplaneController');

router.get('/aviones', airplaneController.getAllAirplanes);
router.get('/aviones/:id', airplaneController.getAirplaneById);
router.post('/aviones', airplaneController.createAirplane);
router.put('/aviones/:id', airplaneController.updateAirplane);
router.delete('/aviones/:id', airplaneController.deleteAirplane);

module.exports = router;
