const Producto = require('../models/Producto')

// GET /productos - Listar todos los productos
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
}

// GET /productos/:id - Obtener un producto por id
const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        // Si el id no tiene un formato valido, cae aqui
        res.status(400).json({ mensaje: 'Id no valido' })
    }
}

// POST /productos - Crear un producto
const crearProducto = async (req, res) => {
    const { nombre, descripcion, precio } = req.body

    // Validar que vengan todos los campos
    if (!nombre || !descripcion || precio === undefined) {
        return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
    }

    try {
        const nuevoProducto = await Producto.create({
            nombre: nombre,
            descripcion: descripcion,
            precio: parseFloat(precio)
        })

        res.status(201).json(nuevoProducto)
    } catch (error) {
        // Por ejemplo, si el precio es negativo
        res.status(400).json({ mensaje: 'Datos no validos' })
    }
}

// PUT /productos/:id - Actualizar un producto
const actualizarProducto = async (req, res) => {
    const { nombre, descripcion, precio } = req.body

    // Validar que vengan todos los campos
    if (!nombre || !descripcion || precio === undefined) {
        return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
    }

    try {
        // new: true devuelve el producto ya actualizado
        // runValidators: true aplica las validaciones del schema
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre: nombre, descripcion: descripcion, precio: parseFloat(precio) },
            { new: true, runValidators: true }
        )

        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(productoActualizado)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id o datos no validos' })
    }
}

// DELETE /productos/:id - Eliminar un producto
const eliminarProducto = async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json({ mensaje: 'Producto eliminado', producto: productoEliminado })
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
}

module.exports = {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}
