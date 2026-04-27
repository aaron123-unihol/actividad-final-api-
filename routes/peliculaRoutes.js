const express = require('express');
const router = express.Router();
const peliculaService = require('../services/peliculaService');
const validarApiKey = require('../middlewares/validarApiKey');

router.get('/', async (req, res) => {
  res.json(await peliculaService.getAll());
});

router.get('/:id', async (req, res) => {
  const peli = await peliculaService.getById(req.params.id);
  peli ? res.json(peli) : res.status(404).send('No encontrada');
});

router.post('/', validarApiKey, async (req, res) => {
  const nueva = await peliculaService.create(req.body);
  res.status(201).json(nueva);
});

router.put('/:id', validarApiKey, async (req, res) => {
  const actualizada = await peliculaService.update(req.params.id, req.body);
  actualizada ? res.json(actualizada) : res.status(404).send('No encontrada');
});

router.delete('/:id', validarApiKey, async (req, res) => {
  const borrada = await peliculaService.delete(req.params.id);
  borrada ? res.status(204).send() : res.status(404).send('No encontrada');
});

module.exports = router;