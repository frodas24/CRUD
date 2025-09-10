const express = require('express');
const connection = require('./db');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

app.get('/productos', (req, res) => {
    connection.query('SELECT * FROM productos', (err, results) => {
        if (err) {
            console.error('Error al ejecutar la consulta:', err);
            res.status(500).send('Error en el servidor');
            return;
        }
        res.json(results);
    });
});

app.post('/productos', (req, res) => {
    const { id, nombre, precio } = req.body;
    connection.query('INSERT INTO productos (Id, Nombre, Precio) values (?,?,?)', [id, nombre, precio], (err, results) => {
        if (err) {
            console.error('Error al ejecutar la consulta:', err);
            res.status(500).send('Error en el servidor');
            return;
        }
        res.status(201).json({ mensaje: 'Producto agregado exitosamente' });
    });
});

app.put('/productos/:Id', (req, res) => {
    const { Id } = req.params;
    const { nombre, precio } = req.body;
    connection.query('UPDATE productos SET Nombre = ?, Precio = ? WHERE Id = ?', [nombre, precio, Id], (err, results) => {
        if (err) {
            console.error('Error al ejecutar la consulta:', err);
            return res.status(500).send('Error en el servidor');
        }
        res.json({ mensaje: 'Producto modificado exitosamente' });
    });
});

app.delete('/productos/:Id', (req, res) => {
    const { Id } = req.params;
    connection.query('DELETE FROM productos WHERE Id = ?', [Id], (err, results) => {
        if (err) {
            console.error('Error al ejecutar la consola:', err);
            return res.status(500).send('Error en el servidor');
        }
        res.json({ mensaje: 'Producto eliminado correctamente' });
    });
});

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});