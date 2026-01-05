'use strict'

/* ---- IMPORT MODULES ---- */
const api = require('express').Router();
const inversorController = require('./inversor.controller');

/* ----- ROUTES PRIVATE ----- */
// --- @admin --- //

// --- @global --- //
api.get('/inversionista', [], inversorController.getAll);
api.post('/inversionista', [], inversorController.create);
api.get('/get-state', [], inversorController.get_state);
api.get('/get-most', [], inversorController.getMost);
api.get('/get-one', [], inversorController.get_one);
api.delete('/delete-one', [], inversorController.del);
api.put('/update-one', [], inversorController.upda);
api.get('/test', [], inversorController.test);

/* ----- ROUTES PUBLIC ----- */

/* --- EXPORT ROUTES --- */
module.exports = api;