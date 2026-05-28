const { Sequelize } = require('sequelize');

// Usará la variable de entorno de Render en la nube, o tu URL directa si estás en local
const connectionString = process.env.DATABASE_URL || 'postgresql://peliculas:DSGuoduwxVhj6cFRDizl4ITac2eD9UJc@dpg-d8bqqtsp3tds73anocu0-a.oregon-postgres.render.com/apipeliculas';

const sequelize = new Sequelize(connectionString, {
  dialect: 'postgres',
  protocol: 'postgres',
  dialectOptions: {
    // 🔒 IMPORTANTE: Esto es obligatorio para que Render acepte la conexión segura a Postgres
    ssl: { 
      require: true, 
      rejectUnauthorized: false 
    }
  },
  logging: false
});

module.exports = sequelize;