const airplaneModel = require('../models/airplaneModel');

class AirplaneService {
  async getAllAirplanes() {
    return await airplaneModel.findAll();
  }

  async getAirplaneById(id) {
    const airplane = await airplaneModel.findById(id);
    if (!airplane) throw new Error('Avión no encontrado');
    return airplane;
  }

  async registerAirplane(data) {
    if (!data.modelo || !data.matricula) {
      throw new Error('Modelo y matrícula son obligatorios');
    }
    if (!data.capacidadMaxima || isNaN(data.capacidadMaxima)) {
      throw new Error('La capacidad máxima debe ser un número válido');
    }
    if (!data.fabricante) {
      throw new Error('El fabricante es obligatorio');
    }
    return await airplaneModel.save(data);
  }

  async updateAirplane(id, data) {
    const existing = await airplaneModel.findById(id);
    if (!existing) throw new Error('Avión no encontrado');

    if (data.capacidadMaxima && isNaN(data.capacidadMaxima)) {
      throw new Error('La capacidad máxima debe ser un número válido');
    }
    return await airplaneModel.update(id, data);
  }

  async deleteAirplane(id) {
    const existing = await airplaneModel.findById(id);
    if (!existing) throw new Error('Avión no encontrado');
    return await airplaneModel.remove(id);
  }
}

module.exports = new AirplaneService();
