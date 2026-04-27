const validarApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  if (apiKey === 'mi_secreto_123') {
    next();
  } else {
    res.status(401).json({ error: 'No autorizado. API Key inválida.' });
  }
};
module.exports = validarApiKey;