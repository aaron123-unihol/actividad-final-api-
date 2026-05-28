const express = require('express');
const router = express.Router();
const peliculaService = require('../services/peliculaService');
// 👇 CORREGIDO: Ahora apunta correctamente dentro de la carpeta middlewares
const verificarToken = require('../middlewares/auth'); 

router.use(verificarToken);

// GET -> /peliculas
router.get('/', async (req, res) => {
  try {
    const peliculas = await peliculaService.getAll();
    res.json(peliculas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener películas', detalle: error.message });
  }
});

// GET -> /peliculas/:id
router.get('/:id', async (req, res) => {
  try {
    const peli = await peliculaService.getById(req.params.id);
    peli ? res.json(peli) : res.status(404).json({ error: 'Película no encontrada' });
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar película', detalle: error.message });
  }
});

// POST -> /peliculas
router.post('/', async (req, res) => {
  try {
    const nueva = await peliculaService.create(req.body);
    res.status(201).json(nueva);
  } catch (error) {
    res.status(400).json({ error: 'Error al crear película', detalle: error.message });
  }
});

// PUT -> /peliculas/:id
router.put('/:id', async (req, res) => {
  try {
    const actualizada = await peliculaService.update(req.params.id, req.body);
    actualizada ? res.json(actualizada) : res.status(404).json({ error: 'Película no encontrada' });
  } catch (error) {
    res.status(400).json({ error: 'Error al actualizar película', detalle: error.message });
  }
});

// DELETE -> /peliculas/:id
router.delete('/:id', async (req, res) => {
  try {
    const borrada = await peliculaService.delete(req.params.id);
    borrada ? res.json({ mensaje: 'Película eliminada correctamente' }) : res.status(404).json({ error: 'Película no encontrada' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar película', detalle: error.message });
  }
});

module.exports = router;