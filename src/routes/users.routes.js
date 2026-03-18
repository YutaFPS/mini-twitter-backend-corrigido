
const express = require('express');
const router = express.Router();
// Agora sim você importa o controller corretamente

const { me } = require('../controllers/users.controller');

// Se você tiver um middleware de autenticação (ex: protect), coloque-o aqui
router.get('/me', me);

module.exports = router;