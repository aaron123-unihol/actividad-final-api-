// En tu index.js o un nuevo routes/authRoutes.js
const jwt = require('jsonwebtoken');

app.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Validación simple para el ejercicio
    if (username === 'admin' && password === '1234') {
        const payload = { username: username, role: 'admin' };
        const token = jwt.sign(payload, 'mi_clave_secreta', { expiresIn: '1h' });
        return res.json({ token });
    }

    res.status(401).json({ mensaje: 'Credenciales incorrectas' });
});