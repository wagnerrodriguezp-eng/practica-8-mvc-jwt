const jwt = require('jsonwebtoken')

// Middleware que revisa el token antes de dejar pasar la peticion al controlador
const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    // Validar que exista el encabezado y que empiece con 'Bearer '
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Falta el token de autenticacion' })
    }

    // Sacar el token (lo que va despues de 'Bearer ')
    const token = encabezado.split(' ')[1]

    try {
        // Verificar el token con la clave del .env (si es invalido o expiro, lanza un error)
        const datos = jwt.verify(token, process.env.JWT_SECRET)

        // Guardar los datos del token y continuar al controlador
        req.usuario = datos
        next()
    } catch (error) {
        res.status(401).json({ mensaje: 'Token invalido o expirado' })
    }
}

module.exports = verificarToken
