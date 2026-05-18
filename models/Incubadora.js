const mongoose = require('mongoose');

const incubadoraSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  estado_actual: {
    temperatura: { type: Number, default: 0 },
    humedad: { type: Number, default: 0 },
    dia: { type: Number, default: 0 }
  },
  modo: {
    automatico: { type: Boolean, default: true },
    manual: { type: Boolean, default: false },
    configurada: { type: Boolean, default: false }
  },
  especie_seleccionada: {
    id: { type: String, default: "0" },
    nombre: { type: String, default: "gallina" },
    temperatura: {
      min: { type: Number, default: 37.5 },
      max: { type: Number, default: 38 }
    },
    humedad: {
      min: { type: Number, default: 50 },
      max: { type: Number, default: 60 }
    },
    dias_incubacion: { type: Number, default: 21 },
    volteo: {
      cada_horas: { type: Number, default: 3 },
      duracion_segundos: { type: Number, default: 8 }
    }
  },
  actuadores: {
    motor: { activo: { type: Boolean, default: false } },
    ventilador: { activo: { type: Boolean, default: false } },
    bombillo: { activo: { type: Boolean, default: false } }
  },
  historial: [
    {
      temperatura: { type: Number, required: true },
      humedad: { type: Number, required: true },
      dia: { type: Number, required: true },
      timestamp: { type: Date, default: Date.now }
    }
  ]
});

// Método estático para obtener o crear incubadora
incubadoraSchema.statics.getOrCreate = async function(id) {
  let incubadora = await this.findOne({ id });
  if (!incubadora) {
    incubadora = await this.create({ id });
  }
  return incubadora;
};

module.exports = mongoose.model('Incubadora', incubadoraSchema);