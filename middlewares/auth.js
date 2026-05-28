const jwt = require('jsonwebtoken');
const SECRET_KEY = 'mi_clave_secreta'; // En un proyecto real, usa variables de entorno

const verificarToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Formato "Bearer TOKEN"

    if (!token) {
        return res.status(401).json({ mensaje: 'Token no proporcionado' });
    }

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) {
            return res.status(403).json({ mensaje: 'Token inválido o expirado' });
        }
        req.user = user;
        next();
    });
};

module.exports = verificarToken;