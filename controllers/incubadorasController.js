const Incubadora = require('../models/Incubadora');

// Obtener todas las incubadoras
exports.getAllIncubadoras = async (req, res) => {
  try {
    const incubadoras = await Incubadora.find();
    res.json(incubadoras);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener una incubadora específica
exports.getIncubadora = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    res.json(incubadora);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear nueva incubadora
exports.createIncubadora = async (req, res) => {
  try {
    const { id } = req.body;
    const existe = await Incubadora.findOne({ id });
    
    if (existe) {
      return res.status(400).json({ error: 'La incubadora ya existe' });
    }
    
    const incubadora = new Incubadora(req.body);
    await incubadora.save();
    res.status(201).json(incubadora);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener estado actual
exports.getEstadoActual = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    res.json(incubadora.estado_actual);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar estado actual
exports.updateEstadoActual = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    const { temperatura, humedad, dia } = req.body;
    
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    if (temperatura !== undefined) incubadora.estado_actual.temperatura = temperatura;
    if (humedad !== undefined) incubadora.estado_actual.humedad = humedad;
    if (dia !== undefined) incubadora.estado_actual.dia = dia;
    
    await incubadora.save();
    res.json(incubadora.estado_actual);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener modo
exports.getModo = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    res.json(incubadora.modo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar modo
exports.updateModo = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    const updates = req.body;
    
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    Object.assign(incubadora.modo, updates);
    await incubadora.save();
    res.json(incubadora.modo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener especie seleccionada
exports.getEspecieSeleccionada = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    res.json(incubadora.especie_seleccionada);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar especie seleccionada
exports.updateEspecieSeleccionada = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    const { id, nombre, temperatura, humedad, dias_incubacion, volteo } = req.body;
    
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    if (id !== undefined) incubadora.especie_seleccionada.id = id;
    if (nombre !== undefined) incubadora.especie_seleccionada.nombre = nombre;
    if (dias_incubacion !== undefined) incubadora.especie_seleccionada.dias_incubacion = dias_incubacion;
    if (temperatura) {
      if (temperatura.min !== undefined) incubadora.especie_seleccionada.temperatura.min = temperatura.min;
      if (temperatura.max !== undefined) incubadora.especie_seleccionada.temperatura.max = temperatura.max;
    }
    if (humedad) {
      if (humedad.min !== undefined) incubadora.especie_seleccionada.humedad.min = humedad.min;
      if (humedad.max !== undefined) incubadora.especie_seleccionada.humedad.max = humedad.max;
    }
    if (volteo) {
      if (volteo.cada_horas !== undefined) incubadora.especie_seleccionada.volteo.cada_horas = volteo.cada_horas;
      if (volteo.duracion_segundos !== undefined) incubadora.especie_seleccionada.volteo.duracion_segundos = volteo.duracion_segundos;
    }
    
    await incubadora.save();
    res.json(incubadora.especie_seleccionada);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener actuadores
exports.getActuadores = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    res.json(incubadora.actuadores);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar actuadores
exports.updateActuadores = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    const updates = req.body;
    
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    Object.assign(incubadora.actuadores, updates);
    await incubadora.save();
    res.json(incubadora.actuadores);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar actuador específico
exports.updateActuador = async (req, res) => {
  try {
    const { incubadoraId, actuador } = req.params;
    const { activo } = req.body;
    
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    if (incubadora.actuadores[actuador]) {
      incubadora.actuadores[actuador].activo = activo;
      await incubadora.save();
      res.json(incubadora.actuadores[actuador]);
    } else {
      res.status(404).json({ error: 'Actuador no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Agregar registro al historial
exports.addHistorial = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    const { temperatura, humedad, dia } = req.body;
    
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    const registro = { temperatura, humedad, dia, timestamp: new Date() };
    incubadora.historial.push(registro);
    
    // Mantener solo los últimos 1000 registros
    if (incubadora.historial.length > 1000) {
      incubadora.historial = incubadora.historial.slice(-1000);
    }
    
    await incubadora.save();
    res.status(201).json(registro);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener historial
exports.getHistorial = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    const { limit = 100 } = req.query;
    
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    const historial = incubadora.historial.slice(-parseInt(limit));
    res.json(historial);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Resetear historial
exports.resetHistorial = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    incubadora.historial = [];
    await incubadora.save();
    res.json([]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Resetear incubadora completa
exports.resetIncubadora = async (req, res) => {
  try {
    const { incubadoraId } = req.params;
    
    const incubadora = await Incubadora.findOne({ id: incubadoraId });
    if (!incubadora) {
      return res.status(404).json({ error: 'Incubadora no encontrada' });
    }
    
    // Resetear todos los valores
    incubadora.estado_actual = { temperatura: 0, humedad: 0, dia: 0 };
    incubadora.modo = { automatico: true, manual: false, configurada: false };
    incubadora.actuadores = {
      motor: { activo: false },
      ventilador: { activo: false },
      bombillo: { activo: false }
    };
    incubadora.historial = [];
    
    await incubadora.save();
    res.json({ message: 'Incubadora reseteada correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};