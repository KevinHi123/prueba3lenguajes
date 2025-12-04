const express = require('express');
const router = express.Router();
const Visita = require('../models/visita');

// GET /visitas
router.get('/', async (req, res) => {
  try {
    const visitas = await Visita.find().sort({ fecha: -1 });
    res.json(visitas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al obtener visitas' });
  }
});

// POST /visitas
router.post('/', async (req, res) => {
  try {
    const { nombre, motivo } = req.body;
    if (!nombre || !motivo) {
      return res.status(400).json({ message: 'Nombre y motivo son requeridos' });
    }
    if (typeof nombre === 'string' && nombre.trim().length < 2) {
      return res.status(400).json({ message: 'Nombre debe tener mínimo 2 caracteres' });
    }
    if (typeof motivo === 'string' && motivo.trim().length < 3) {
      return res.status(400).json({ message: 'Motivo debe tener mínimo 3 caracteres' });
    }

    const nueva = new Visita({ nombre: nombre.trim(), motivo: motivo.trim() });
    const saved = await nueva.save();
    res.status(201).json({ message: 'Visita registrada con éxito', visita: saved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al guardar la visita' });
  }
});

module.exports = router;
