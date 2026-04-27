const express = require('express');
const sequelize = require('./database');
const peliculaRoutes = require('./routes/peliculaRoutes');
const logger = require('./middlewares/logger');

const app = express();
app.use(express.json());
app.use(logger); // Middleware global

app.use('/peliculas', peliculaRoutes);

sequelize.sync().then(() => {
  app.listen(3000, () => console.log('Servidor en http://localhost:3000'));
});