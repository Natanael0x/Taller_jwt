const express = require('express');
const verificarToken = require('../middleware/verificarToken');
const Usuario = require('../models/Usuario');

const router = express.Router();

router.get('/mi-perfil', verificarToken, async (req, res) => {
  try {
    console.log("=== [PETICIÓN AUTENTICADA] ===");
    console.log("Token recibido:", req.headers.authorization);
    console.log("Payload decodificado:", req.usuario);
    console.log("==============================");

    const usuario = await Usuario.findById(req.usuario.id).select('-password');

    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({ usuario: { id: usuario._id, nombre: usuario.nombre, correo: usuario.correo } });
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

module.exports = router;
