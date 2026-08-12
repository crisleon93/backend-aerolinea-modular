const express = require('express');
const pilotRoutes = require('./routes/pilotRoutes');
const airplaneRoutes = require('./routes/airplaneRoutes');
const assignmentRoutes = require('./routes/assignmentRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api', pilotRoutes);
app.use('/api', airplaneRoutes);
app.use('/api', assignmentRoutes);

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    message: '✈️ API Aerolínea - Arquitectura Modular (Routes → Controllers → Services → Models)',
    endpoints: {
      pilotos: '/api/pilotos',
      aviones: '/api/aviones',
      asignaciones: '/api/asignaciones'
    }
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
