const mongoose = require('mongoose');

const parametrosEspeciesSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  nombre: { type: String, required: true },
  temperatura: {
    min: { type: Number, required: true },
    max: { type: Number, required: true }
  },
  humedad: {
    min: { type: Number, required: true },
    max: { type: Number, required: true }
  },
  dias_incubacion: { type: Number, required: true },
  volteo: {
    cada_horas: { type: Number, required: true },
    duracion_segundos: { type: Number, required: true }
  }
});

module.exports = mongoose.model('ParametrosEspecies', parametrosEspeciesSchema);