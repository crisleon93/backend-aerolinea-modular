const pilotModel = require('../models/pilotModel');

class PilotService {
  async getAllPilots() {
    return await pilotModel.findAll();
  }

  async getPilotById(id) {
    const pilot = await pilotModel.findById(id);
    if (!pilot) throw new Error('Piloto no encontrado');
    return pilot;
  }

  async registerPilot(data) {
    if (!data.nombre || !data.licencia) {
      throw new Error('Nombre y licencia son obligatorios');
    }
    if (!data.horasVuelo || isNaN(data.horasVuelo)) {
      throw new Error('Las horas de vuelo deben ser un número válido');
    }
    if (!data.estado || !['activo', 'inactivo'].includes(data.estado)) {
      throw new Error('El estado debe ser "activo" o "inactivo"');
    }
    return await pilotModel.save(data);
  }

  async updatePilot(id, data) {
    const existing = await pilotModel.findById(id);
    if (!existing) throw new Error('Piloto no encontrado');

    if (data.estado && !['activo', 'inactivo'].includes(data.estado)) {
      throw new Error('El estado debe ser "activo" o "inactivo"');
    }
    if (data.horasVuelo && isNaN(data.horasVuelo)) {
      throw new Error('Las horas de vuelo deben ser un número válido');
    }
    return await pilotModel.update(id, data);
  }

  async deletePilot(id) {
    const existing = await pilotModel.findById(id);
    if (!existing) throw new Error('Piloto no encontrado');
    return await pilotModel.remove(id);
  }
}

module.exports = new PilotService();
