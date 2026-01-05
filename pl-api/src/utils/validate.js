'use strict'

/* ---- IMPORT MODULES ---- */
const bcrypt = require('bcrypt');
let msg = '';

/* --- ENCRYPT --- */
exports.encrypt = (text = '') => bcrypt.hashSync(text, 10);

/* --- CHECK --- */
exports.check = (text = '', hash = '') => bcrypt.compareSync(text, hash);

/* --- ENHANCED VERIFY --- */
exports.verify = (data = {}) => {
  const keys = Object.keys(data);
  const ob = data;
  isEmpty(ob, '', keys);
  const r_msg = msg;
  msg = '';
  return r_msg.trim();
}

const isEmpty = (data = {}, key_p = '', keys = []) => {
  for (const key of keys) {
    if (data[key] === undefined ||
      data[key] === null ||
      data[key] === '') {
      msg += `Param ${key_p ? key_p + '.' : ''}${key} is required\n`;
    } else if (data[key] instanceof Object) {
      isEmpty(data[key], `${key_p ? key_p + '.' : ''}${key}`, Object.keys(data[key]));
    }
  }
}

/* --- ENHANCED VALIDATIONS --- */
/* 
// Validar email
exports.validateEmail = (email = '') => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validar teléfono
exports.validateGuatemalaPhone = (phone = '') => {
  const phoneRegex = /^(\+502)?[2-7]\d{7}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
} */