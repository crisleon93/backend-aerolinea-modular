const pilotService = require('../services/pilotService');

class PilotController {
  async getAllPilots(req, res) {
    try {
      const pilots = await pilotService.getAllPilots();
      return res.status(200).json(pilots);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async getPilotById(req, res) {
    try {
      const pilot = await pilotService.getPilotById(req.params.id);
      return res.status(200).json(pilot);
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }

  async createPilot(req, res) {
    try {
      const newPilot = await pilotService.registerPilot(req.body);
      return res.status(201).json(newPilot);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async updatePilot(req, res) {
    try {
      const updated = await pilotService.updatePilot(req.params.id, req.body);
      return res.status(200).json(updated);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async deletePilot(req, res) {
    try {
      const deleted = await pilotService.deletePilot(req.params.id);
      return res.status(200).json({ message: 'Piloto eliminado correctamente', data: deleted });
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }
}

module.exports = new PilotController();
