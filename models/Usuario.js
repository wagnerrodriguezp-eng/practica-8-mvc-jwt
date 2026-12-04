const mongoose = require('mongoose')

// Schema del usuario
const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    // unique: true = no puede haber dos usuarios con el mismo email
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // Aqui se guarda la contrasena ENCRIPTADA, nunca la real
    password: { type: String, required: true }
})

module.exports = mongoose.model('Usuario', usuarioSchema)
