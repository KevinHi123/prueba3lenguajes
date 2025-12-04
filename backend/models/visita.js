const mongoose = require('mongoose');

const VisitaSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  motivo: { type: String, required: true, trim: true },
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Visita', VisitaSchema);
