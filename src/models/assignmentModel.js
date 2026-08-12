const BaseModel = require('./BaseModel');

class AssignmentModel extends BaseModel {
  constructor() {
    super('assignments.json');
  }

  findAll() {
    return this._read();
  }

  findById(id) {
    const assignments = this._read();
    return assignments.find(a => a.idAsignacion === Number(id)) || null;
  }

  findByPilotId(idPiloto) {
    const assignments = this._read();
    return assignments.filter(a => a.idPiloto === Number(idPiloto));
  }

  findByAirplaneId(idAvion) {
    const assignments = this._read();
    return assignments.filter(a => a.idAvion === Number(idAvion));
  }

  save(assignment) {
    const assignments = this._read();
    const newId = assignments.length > 0 
      ? Math.max(...assignments.map(a => a.idAsignacion)) + 1 
      : 1;
    const newAssignment = { idAsignacion: newId, ...assignment };
    assignments.push(newAssignment);
    this._write(assignments);
    return newAssignment;
  }

  update(id, updates) {
    const assignments = this._read();
    const index = assignments.findIndex(a => a.idAsignacion === Number(id));
    if (index === -1) return null;
    assignments[index] = { ...assignments[index], ...updates, idAsignacion: assignments[index].idAsignacion };
    this._write(assignments);
    return assignments[index];
  }

  remove(id) {
    const assignments = this._read();
    const index = assignments.findIndex(a => a.idAsignacion === Number(id));
    if (index === -1) return null;
    const removed = assignments.splice(index, 1)[0];
    this._write(assignments);
    return removed;
  }
}

module.exports = new AssignmentModel();
