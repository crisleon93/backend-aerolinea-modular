const assignmentModel = require('../models/assignmentModel');
const pilotModel = require('../models/pilotModel');
const airplaneModel = require('../models/airplaneModel');

class AssignmentService {
  async getAllAssignments() {
    return await assignmentModel.findAll();
  }

  async getAssignmentById(id) {
    const assignment = await assignmentModel.findById(id);
    if (!assignment) throw new Error('Asignación no encontrada');
    return assignment;
  }

  async registerAssignment(data) {
    if (!data.idPiloto || !data.idAvion || !data.fechaVuelo || !data.rutaAsignada) {
      throw new Error('idPiloto, idAvion, fechaVuelo y rutaAsignada son obligatorios');
    }

    // Validación relacional: ¿existe el piloto?
    const pilot = await pilotModel.findById(data.idPiloto);
    if (!pilot) throw new Error(`El piloto con id ${data.idPiloto} no existe en el sistema`);

    // Validación relacional: ¿existe el avión?
    const airplane = await airplaneModel.findById(data.idAvion);
    if (!airplane) throw new Error(`El avión con id ${data.idAvion} no existe en el sistema`);

    // Validación de negocio: ¿el piloto está activo?
    if (pilot.estado !== 'activo') {
      throw new Error(`El piloto ${pilot.nombre} está inactivo y no puede ser asignado`);
    }

    return await assignmentModel.save(data);
  }

  async updateAssignment(id, data) {
    const existing = await assignmentModel.findById(id);
    if (!existing) throw new Error('Asignación no encontrada');

    // Si se actualiza el piloto, validar que exista y esté activo
    if (data.idPiloto) {
      const pilot = await pilotModel.findById(data.idPiloto);
      if (!pilot) throw new Error(`El piloto con id ${data.idPiloto} no existe`);
      if (pilot.estado !== 'activo') throw new Error(`El piloto ${pilot.nombre} está inactivo`);
    }

    // Si se actualiza el avión, validar que exista
    if (data.idAvion) {
      const airplane = await airplaneModel.findById(data.idAvion);
      if (!airplane) throw new Error(`El avión con id ${data.idAvion} no existe`);
    }

    return await assignmentModel.update(id, data);
  }

  async deleteAssignment(id) {
    const existing = await assignmentModel.findById(id);
    if (!existing) throw new Error('Asignación no encontrada');
    return await assignmentModel.remove(id);
  }
}

module.exports = new AssignmentService();
