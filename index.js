const express = require('express');
const sequelize = require('./database');
const peliculaRoutes = require('./routes/peliculaRoutes');
// 1. CORRECCIÓN: Ajustamos la ruta porque logger.js está en la raíz de tu proyecto
const logger = require('./logger'); 
const jwt = require('jsonwebtoken'); 

const app = express();
const SECRET_KEY = "mi_clave_secreta"; 

// 2. CONFIGURACIÓN: Definir el puerto dinámico para Render.com o usar 3000 localmente
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger); 

// Endpoint de LOGIN (Paso de JWT)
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

// Rutas protegidas mediante router.use(verificarToken) internamente
app.use('/peliculas', peliculaRoutes);

// 3. CORRECCIÓN: Cambiar el puerto fijo 3000 por la variable PORT dinámia
sequelize.sync().then(() => {
    app.listen(PORT, () => console.log(`Servidor corriendo exitosamente en el puerto ${PORT}`));
}).catch(err => {
    console.error('Error al sincronizar la base de datos:', err);
});