const fs = require('fs');
const path = require('path');

class BaseModel {
  constructor(filename) {
    this.filePath = path.join(__dirname, '../../data', filename);
  }

  _read() {
    const data = fs.readFileSync(this.filePath, 'utf-8');
    return JSON.parse(data);
  }

  _write(data) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
  }
}

module.exports = BaseModel;
