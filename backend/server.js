require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Routes
const visitasRouter = require('./routes/visitas');
app.use('/visitas', visitasRouter);

// Connect DB & start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Conectado a MongoDB');
    app.listen(port, () => console.log(`Backend corriendo en http://localhost:${port}`));
  })
  .catch(err => {
    console.error('Error conectando a MongoDB', err);
    process.exit(1);
  });
