const BaseModel = require('./BaseModel');

class PilotModel extends BaseModel {
  constructor() {
    super('pilots.json');
  }

  findAll() {
    return this._read();
  }

  findById(id) {
    const pilots = this._read();
    return pilots.find(p => p.id === Number(id)) || null;
  }

  save(pilot) {
    const pilots = this._read();
    const newId = pilots.length > 0 ? Math.max(...pilots.map(p => p.id)) + 1 : 1;
    const newPilot = { id: newId, ...pilot };
    pilots.push(newPilot);
    this._write(pilots);
    return newPilot;
  }

  update(id, updates) {
    const pilots = this._read();
    const index = pilots.findIndex(p => p.id === Number(id));
    if (index === -1) return null;
    pilots[index] = { ...pilots[index], ...updates, id: pilots[index].id };
    this._write(pilots);
    return pilots[index];
  }

  remove(id) {
    const pilots = this._read();
    const index = pilots.findIndex(p => p.id === Number(id));
    if (index === -1) return null;
    const removed = pilots.splice(index, 1)[0];
    this._write(pilots);
    return removed;
  }
}

module.exports = new PilotModel();
