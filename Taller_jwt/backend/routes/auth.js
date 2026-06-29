const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

const router = express.Router();

router.post('/registro', async (req, res) => {
  try {
    const { nombre, correo, password } = req.body;

    if (!nombre || !correo || !password) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const existe = await Usuario.findOne({ correo });
    if (existe) {
      return res.status(400).json({ error: 'El correo ya está registrado' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const usuario = new Usuario({ nombre, correo, password: passwordHash });
    await usuario.save();

    const payload = { id: usuario._id, nombre: usuario.nombre, correo: usuario.correo };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '2h' });

    console.log("=== [JWT GENERADO - REGISTRO] ===");
    console.log("Token:", token);
    console.log("Usuario:", { nombre, correo });
    console.log("=================================");

    res.status(201).json({ token, usuario: { id: usuario._id, nombre: usuario.nombre, correo: usuario.correo } });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { correo, password } = req.body;

    if (!correo || !password) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const usuario = await Usuario.findOne({ correo });
    if (!usuario) {
      return res.status(400).json({ error: 'Credenciales inválidas' });
    }

    const esValido = await bcrypt.compare(password, usuario.password);
    if (!esValido) {
      return res.status(400).json({ error: 'Credenciales inválidas' });
    }

    const payload = { id: usuario._id, nombre: usuario.nombre, correo: usuario.correo };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '2h' });

    console.log("=== [JWT GENERADO - LOGIN] ===");
    console.log("Token:", token);
    console.log("Usuario:", { nombre: usuario.nombre, correo: usuario.correo });
    console.log("==============================");

    res.json({ token, usuario: { id: usuario._id, nombre: usuario.nombre, correo: usuario.correo } });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

module.exports = router;
