'use strict'

const { DataTypes } = require('sequelize')
const pool = require('../../configs/database');

const Inversionista = sequelize.define('Inversionista', {
  id_Inver: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    allowNull: false
  },
  nombre: {
    type: DataTypes.STRING(30),
    allowNull: false
  },
  apellido: {
    type: DataTypes.STRING(30),
    allowNull: false
  },
  inversion: {
    type: DataTypes.DOUBLE,
    allowNull: false
  }
}, {
  tableName: 'Inversionistas',
  timestamps: false
});

export default Inversionista;