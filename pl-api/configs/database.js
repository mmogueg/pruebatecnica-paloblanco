'use strict'

/* ---- IMPORT MODULES ---- */
const mysql = require('mysql2/promise');

/* --- CONFIG CONNECTION MYSQL --- */
const pool = mysql.createPool({
  host: `${process.env.DB_HOST}` || 'localhost',
  user: `${process.env.DB_USER}` || 'root',
  password: `${process.env.DB_PASSWORD}` || 'password',
  database: `${process.env.DB_NAME}` || 'test_db',
});

module.exports = pool;
