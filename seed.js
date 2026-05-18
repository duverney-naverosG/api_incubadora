const mongoose = require('mongoose');
require('dotenv').config();
const Incubadora = require('./models/Incubadora');
const ParametrosEspecies = require('./models/ParametrosEspecies');

const especiesData = [
  {
    id: "0",
    nombre: "gallina",
    temperatura: { min: 37.5, max: 38 },
    humedad: { min: 50, max: 60 },
    dias_incubacion: 21,
    volteo: { cada_horas: 3, duracion_segundos: 8 }
  },
  {
    id: "1",
    nombre: "pato",
    temperatura: { min: 37.2, max: 37.8 },
    humedad: { min: 60, max: 70 },
    dias_incubacion: 28,
    volteo: { cada_horas: 4, duracion_segundos: 10 }
  },
  {
    id: "2",
    nombre: "codorniz",
    temperatura: { min: 37.5, max: 38 },
    humedad: { min: 50, max: 60 },
    dias_incubacion: 17,
    volteo: { cada_horas: 2, duracion_segundos: 5 }
  }
];

const incubadorasData = [
  {
    id: "incubadora_001",
    estado_actual: { temperatura: 0, humedad: 0, dia: 0 },
    modo: { automatico: true, manual: false, configurada: false },
    especie_seleccionada: {
      id: "1",
      nombre: "pato",
      temperatura: { min: 37.2, max: 37.8 },
      humedad: { min: 60, max: 70 },
      dias_incubacion: 28,
      volteo: { cada_horas: 4, duracion_segundos: 10 }
    },
    actuadores: {
      motor: { activo: false },
      ventilador: { activo: false },
      bombillo: { activo: false }
    }
  },
  {
    id: "incubadora_002",
    estado_actual: { temperatura: 0, humedad: 0, dia: 0 },
    modo: { automatico: true, manual: false, configurada: false },
    especie_seleccionada: {
      id: "0",
      nombre: "gallina",
      temperatura: { min: 37.5, max: 38 },
      humedad: { min: 50, max: 60 },
      dias_incubacion: 21,
      volteo: { cada_horas: 3, duracion_segundos: 8 }
    },
    actuadores: {
      motor: { activo: false },
      ventilador: { activo: false },
      bombillo: { activo: false }
    }
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Conectado a MongoDB');
    
    // Limpiar datos existentes
    await Incubadora.deleteMany({});
    await ParametrosEspecies.deleteMany({});
    
    // Insertar parámetros de especies
    await ParametrosEspecies.insertMany(especiesData);
    console.log('✓ Especies insertadas');
    
    // Insertar incubadoras
    await Incubadora.insertMany(incubadorasData);
    console.log('✓ Incubadoras insertadas');
    
    console.log('\n✅ Datos iniciales insertados correctamente');
    console.log('\n📋 Incubadoras disponibles:');
    console.log('   - incubadora_001');
    console.log('   - incubadora_002');
    process.exit(0);
  } catch (error) {
    console.error('✗ Error:', error);
    process.exit(1);
  }
}

seed();