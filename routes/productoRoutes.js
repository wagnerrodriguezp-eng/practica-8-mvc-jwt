const express = require('express')
const router = express.Router()
const verificarToken = require('../middlewares/auth')
const {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

// Rutas publicas: cualquiera puede ver los productos
router.get('/', obtenerProductos)
router.get('/:id', obtenerProducto)

// Rutas protegidas: primero pasa por verificarToken y luego va al controlador
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router
