const express = require('express');
const notificacionRoutes = require('./routes/notificacionRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Rutas
app.use('/', notificacionRoutes);

app.listen(PORT, () => {
  console.log(`Microservicio de Notificaciones ejecutándose en http://localhost:${PORT}`);
});
