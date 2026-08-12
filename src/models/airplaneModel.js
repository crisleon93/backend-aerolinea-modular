const BaseModel = require('./BaseModel');

class AirplaneModel extends BaseModel {
  constructor() {
    super('airplanes.json');
  }

  findAll() {
    return this._read();
  }

  findById(id) {
    const airplanes = this._read();
    return airplanes.find(a => a.id === Number(id)) || null;
  }

  save(airplane) {
    const airplanes = this._read();
    const newId = airplanes.length > 0 ? Math.max(...airplanes.map(a => a.id)) + 1 : 1;
    const newAirplane = { id: newId, ...airplane };
    airplanes.push(newAirplane);
    this._write(airplanes);
    return newAirplane;
  }

  update(id, updates) {
    const airplanes = this._read();
    const index = airplanes.findIndex(a => a.id === Number(id));
    if (index === -1) return null;
    airplanes[index] = { ...airplanes[index], ...updates, id: airplanes[index].id };
    this._write(airplanes);
    return airplanes[index];
  }

  remove(id) {
    const airplanes = this._read();
    const index = airplanes.findIndex(a => a.id === Number(id));
    if (index === -1) return null;
    const removed = airplanes.splice(index, 1)[0];
    this._write(airplanes);
    return removed;
  }
}

module.exports = new AirplaneModel();
