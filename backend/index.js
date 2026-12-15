const express = require('express')
const cors = require('cors')
const Producto = require('./Modelos/Producto')

const app = express()

app.use(cors())
app.use(express.json())

// punto de entrada
// metodo (get, post, put, delete)
// request , response
// codidos respuesta 200,400,500

app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.findAll()

        if (productos.length > 0) {
            res.status(200).json(productos)
        } else {
            res.status(404).json({ mensaje: 'No hay productos registrados' })
        }
    } catch (error) {
        res.status(500).json(error)
    }
})


app.post('/productos', async (req, res) => {
    try {
        const nuevo = await Producto.create(req.body)
        res.status(200).json(nuevo)
    } catch (error) {
        res.status(500).json(error)
    }
})

app.delete('/items/:id', async (req, res) => {
    try {
        const borrado = await Producto.destroy({ where: { id: req.params.id } })

        if (borrado > 0) {
            res.status(200).json({ mensaje: 'Eliminado' })
        } else {
            res.status(400).json({ mensaje: 'No encontrado' })
        }
    } catch (error) {
        res.status(500).json(error)
    }
})

app.listen(5000, () => {
    console.log('Aplicacion ejecutando')
})