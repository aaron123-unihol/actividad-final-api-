const express = require('express');
const sequelize = require('./database');
const peliculaRoutes = require('./routes/peliculaRoutes');
// Ahora apunta correctamente dentro de la carpeta middlewares
const logger = require('./middlewares/logger'); 
const jwt = require('jsonwebtoken'); 

const app = express();
const SECRET_KEY = "mi_clave_secreta"; 

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger); 

// Endpoint de LOGIN para obtener el Token JWT
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username === 'admin' && password === '1234') {
        const payload = { username: username };
        const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });
        
        return res.json({
            mensaje: "Autenticación exitosa",
            token: token
        });
    }

    res.status(401).json({ mensaje: "Usuario o contraseña incorrectos" });
});

// Enlace a la capa de rutas organizadas
app.use('/peliculas', peliculaRoutes);

// Sincronización de Base de Datos y Arranque (Crea las tablas en Postgres automáticamente)
sequelize.sync().then(() => {
    app.listen(PORT, () => console.log(`Servidor corriendo exitosamente en el puerto ${PORT}`));
}).catch(err => {
    console.error('Error al sincronizar la base de datos:', err);
});