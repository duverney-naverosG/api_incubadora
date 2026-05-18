const ParametrosEspecies = require('../models/ParametrosEspecies');

exports.getParametrosById = async (req, res) => {
  try {
    const { id } = req.params;
    const parametros = await ParametrosEspecies.findOne({ id });
    if (!parametros) {
      return res.status(404).json({ error: 'Especie no encontrada' });
    }
    res.json(parametros);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllParametros = async (req, res) => {
  try {
    const parametros = await ParametrosEspecies.find().sort('id');
    res.json(parametros);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createParametros = async (req, res) => {
  try {
    const { id } = req.body;
    const exists = await ParametrosEspecies.findOne({ id });
    if (exists) {
      return res.status(400).json({ error: 'La especie ya existe' });
    }
    const parametros = new ParametrosEspecies(req.body);
    await parametros.save();
    res.status(201).json(parametros);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};