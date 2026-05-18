require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Importar rutas
const incubadorasRoutes = require('./routes/incubadoras');
const parametrosEspeciesRoutes = require('./routes/parametrosEspecies');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Middleware para extraer incubadoraId de headers o query params
app.use((req, res, next) => {
  req.incubadoraId = req.headers['x-incubadora-id'] || req.query.incubadoraId;
  next();
});

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✓ Conectado a MongoDB'))
.catch(err => console.error('✗ Error conectando a MongoDB:', err));

// Rutas
app.use('/incubadoras', incubadorasRoutes);
app.use('/parametros_especies', parametrosEspeciesRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ 
    message: 'API Múltiples Incubadoras funcionando',
    endpoints: {
      incubadoras: '/incubadoras',
      incubadora_especifica: '/incubadoras/:incubadoraId',
      parametros_especies: '/parametros_especies'
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✓ Servidor corriendo en http://localhost:${PORT}`);
});