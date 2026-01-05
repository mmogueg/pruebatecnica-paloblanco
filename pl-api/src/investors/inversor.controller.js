'use strict'

/* ---- IMPORT MODULES ---- */
const pool = require('../../configs/database');
const { verify } = require('../utils/validate');

/* --- CREATE --- */
exports.create = async (req, res) => {
  try {
    const data = {
      nombre: req.body?.nombre,
      apellido: req.body?.apellido,
      inversion: req.body?.inversion
    }
    const msg = verify(data);
    if (msg)
      return res.status(418).send(msg);
    await pool.query('CALL sp_AgregarInversionista(?, ?, ?)', [data.nombre, data.apellido, Number(data.inversion)]);
    res.status(201).json({ message: 'Inversionista registrado exitosamente' });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: `Error create new inversor.` })
  }
}

/* --- GETs --- */
// Most
exports.getMost = async (req, res) => {
  try {
    const [rows] = await pool.query('CALL sp_inversionistas_mayor()');
    return res.send({ inversors: rows[0] });
  } catch (err) {
    console.error(err);
    return res.send({ message: `Error get most inversors` });
  }
}
// All
exports.getAll = async (req, res) => {
  try {
    const [rows] = await pool.query('CALL sp_ListarInversionistas()');
    return res.send({ inversors: rows[0] });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: `Error get inversors.` });
  }
}

// One
exports.get_one = async (req, res) => {
  try {
    const { iinv } = req.query;
    const [rows] = await pool.query(
      `CALL sp_BuscarInversionista(?)`, [iinv]
    );
    if (rows[0].lenght == 0)
      return res.status(404).send({ message: 'Inversor not found o not exists.' });
    return res.send({ inversor: rows[0][0] });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: `Error get inversor.` });
  }
}

//State
exports.get_state = async (req, res) => {
  try {
    const { iinv } = req.query;
    const [rows] = await pool.query(
      'SELECT fn_estado_inversionista(I.id_Inver) as estado FROM Inversionistas I WHERE I.id_Inver = ?',
      [iinv]
    );
    return res.send({ inversor: rows[0] });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: `Error get status` });
  }
}

/* --- DELETE --- */
exports.del = async (req, res) => {
  try {
    const { iinv } = req.query;
    const [rows] = await pool.query(
      `CALL sp_EliminarInversionista(?)`,
      [iinv]
    );
    if (rows.affectedRows == 0)
      return res.status(404).send({ message: `Inversor not exist or not deleting` });
    return res.send({ message: "El inversor se ha eliminado correctamente." });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: `Error deleting inversor` });
  }
}

/* --- UPDATE --- */
exports.upda = async (req, res) => {
  try {
    const { iinv } = req.query;
    const data = {
      nombre: req.body?.nombre,
      apellido: req.body?.apellido,
      inversion: req.body?.inversion
    }
    const msg = verify(data);
    if (msg)
      return res.status(418).send(msg);
    const [rows] = await pool.query(
      `CALL sp_EditarInversionista(?,?,?,?)`,
      [data.nombre, data.apellido, Number(data.inversion), iinv]
    );
    if (rows.affectedRows == 0)
      return res.status(404).send({ message: `Inversor not exist or not deleting` });
    return res.send({ message: `El inversor se ha actualizado correctamente.` });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: `Error at updating inversor` });
  }
}

/* --- TEST --- */
exports.test = (req, res) => {
  return res.status(200).send({ message: `Hi Inversors` });
}