// Cargar las variables del archivo .env (MONGODB_URI, PORT y JWT_SECRET)
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()

// Permite leer el JSON que llega en el cuerpo de las peticiones
app.use(express.json())

// Conexion a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(error => console.log('Error al conectar a MongoDB:', error.message))

// Montar las rutas
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

// Iniciar el servidor
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
