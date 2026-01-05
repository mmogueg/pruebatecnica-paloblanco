'use strict'

/* ---- IMPORT MODULES ---- */
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const app = express();
const port = process.env.PORT || 3007;

/* ---- CONFIG SERVER EXPRESS ---- */
// Express
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

/* ---- IMPORT ROUTES ---- */
app.use('/inversor', require('../src/investors/inversor.routes'));

// HEALTH CHECK
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Palo Blanco - Sistema funcionando correctamente',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

/* ----- DEPLOYED SERVER ----- */
exports.init_server = () => {
  app.listen(port);
  console.log(`Server HTTP running on port [ ${port} ]`);
}