const { Sequelize } = require('sequelize');

// Usará la variable de entorno de Render en la nube, o tu URL directa si estás en local
const connectionString = process.env.DATABASE_URL || 'postgresql://peliculas:Cc1HOKL7M1CM0GSpyuymi6rzi3D8ydmy@dpg-d8br65sp3tds73anubi0-a.oregon-postgres.render.com/apipeliculas_foob';

const sequelize = new Sequelize(connectionString, {
  dialect: 'postgres',
  protocol: 'postgres',
  dialectOptions: {
    
    ssl: { 
      require: true, 
      rejectUnauthorized: false 
    }
  },
  logging: false
});

module.exports = sequelize;