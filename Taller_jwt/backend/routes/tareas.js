const express = require('express');
const verificarToken = require('../middleware/verificarToken');
const Tarea = require('../models/Tarea');

const router = express.Router();

router.use(verificarToken);

router.get('/', async (req, res) => {
  try {
    const tareas = await Tarea.find({ usuario: req.usuario.id });
    res.json(tareas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const tarea = await Tarea.findOne({ _id: req.params.id, usuario: req.usuario.id });
    if (!tarea) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    res.json(tarea);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener la tarea' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { titulo, descripcion } = req.body;
    if (!titulo) {
      return res.status(400).json({ error: 'El título es obligatorio' });
    }
    const tarea = new Tarea({ titulo, descripcion, usuario: req.usuario.id });
    await tarea.save();
    res.status(201).json(tarea);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la tarea' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { titulo, descripcion, completado } = req.body;
    const tarea = await Tarea.findOneAndUpdate(
      { _id: req.params.id, usuario: req.usuario.id },
      { titulo, descripcion, completado },
      { new: true, runValidators: true }
    );
    if (!tarea) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    res.json(tarea);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar la tarea' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const tarea = await Tarea.findOneAndDelete({ _id: req.params.id, usuario: req.usuario.id });
    if (!tarea) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    res.json({ mensaje: 'Tarea eliminada' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la tarea' });
  }
});

module.exports = router;
