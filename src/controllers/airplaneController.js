const airplaneService = require('../services/airplaneService');

class AirplaneController {
  async getAllAirplanes(req, res) {
    try {
      const airplanes = await airplaneService.getAllAirplanes();
      return res.status(200).json(airplanes);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async getAirplaneById(req, res) {
    try {
      const airplane = await airplaneService.getAirplaneById(req.params.id);
      return res.status(200).json(airplane);
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }

  async createAirplane(req, res) {
    try {
      const newAirplane = await airplaneService.registerAirplane(req.body);
      return res.status(201).json(newAirplane);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async updateAirplane(req, res) {
    try {
      const updated = await airplaneService.updateAirplane(req.params.id, req.body);
      return res.status(200).json(updated);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async deleteAirplane(req, res) {
    try {
      const deleted = await airplaneService.deleteAirplane(req.params.id);
      return res.status(200).json({ message: 'Avión eliminado correctamente', data: deleted });
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }
}

module.exports = new AirplaneController();
