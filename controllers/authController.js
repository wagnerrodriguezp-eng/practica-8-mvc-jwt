const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST /auth/registro - Registrar un usuario nuevo
const registrar = async (req, res) => {
    const { nombre, email, password } = req.body

    // Validar que vengan los tres campos
    if (!nombre || !email || !password) {
        return res.status(400).json({ mensaje: 'Los campos nombre, email y password son obligatorios' })
    }

    try {
        // Revisar si ya existe un usuario con ese email
        const existe = await Usuario.findOne({ email: email.toLowerCase() })
        if (existe) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
        }

        // Encriptar la contrasena antes de guardarla
        const passwordEncriptada = await bcrypt.hash(password, 10)

        const usuario = await Usuario.create({
            nombre: nombre,
            email: email,
            password: passwordEncriptada
        })

        // Responder SIN la contrasena
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        res.status(400).json({ mensaje: 'Datos no validos' })
    }
}

// POST /auth/login - Iniciar sesion y recibir el token
const login = async (req, res) => {
    const { email, password } = req.body

    // Validar que vengan los dos campos
    if (!email || !password) {
        return res.status(400).json({ mensaje: 'Los campos email y password son obligatorios' })
    }

    try {
        // Buscar el usuario por su email
        const usuario = await Usuario.findOne({ email: email.toLowerCase() })

        // Comparar la contrasena escrita con la encriptada (solo si el usuario existe)
        const passwordCorrecta = usuario ? await bcrypt.compare(password, usuario.password) : false

        // Mismo mensaje si el email no existe o si la contrasena esta mal
        if (!usuario || !passwordCorrecta) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // Crear el token con el id del usuario, firmado con la clave del .env y que dura 1 hora
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        res.status(200).json({
            mensaje: 'Login exitoso',
            token: token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al iniciar sesion' })
    }
}

module.exports = { registrar, login }
