const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'sistemas'
});

// Conexión a la base de datos
db.connect((err) => {
    if (err) {
        console.error('❌ Error conectando a la base de datos:', err);
        process.exit(1);
    } else {
        console.log('✅ Conectado a la base de datos SISTEMAS');
    }
});

app.use(cors());
app.use(express.json());

// Crear cliente
app.post('/create', (req, res) => {
    const { Cedula, Nombre, Apellido, Direccion, Genero } = req.body;
    if (!Cedula || !Nombre || !Apellido || !Direccion || !Genero) {
        return res.status(400).send('⚠️ Todos los campos son requeridos');
    }

    const query = 'INSERT INTO cliente (Cedula, Nombre, Apellido, Direccion, Genero) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [Cedula, Nombre, Apellido, Direccion, Genero], (err) => {
        if (err) {
            console.error('❌ Error en la inserción:', err);
            return res.status(500).send('Error al registrar el cliente');
        }
        res.status(201).send('✅ Cliente registrado satisfactoriamente');
    });
});

// Obtener todos los clientes
app.get('/cliente', (req, res) => {
    db.query('SELECT * FROM cliente', (err, result) => {
        if (err) {
            console.error('❌ Error al obtener clientes:', err);
            return res.status(500).send('Error al obtener los clientes');
        }
        res.json(result);
    });
});

// Actualizar cliente (sin cambiar la cédula)
app.put('/update/:cedula', (req, res) => {
    const { Nombre, Apellido, Direccion, Genero } = req.body;
    const { cedula } = req.params;

    const query = 'UPDATE cliente SET Nombre = ?, Apellido = ?, Direccion = ?, Genero = ? WHERE Cedula = ?';
    db.query(query, [Nombre, Apellido, Direccion, Genero, cedula], (err, result) => {
        if (err) {
            console.error('❌ Error en la actualización:', err);
            return res.status(500).send('Error al actualizar el cliente');
        }
        if (result.affectedRows === 0) {
            return res.status(404).send('⚠️ Cliente no encontrado');
        }
        res.status(200).send('✅ Cliente actualizado satisfactoriamente');
    });
});

// Eliminar cliente
app.delete('/delete/:cedula', (req, res) => {
    const { cedula } = req.params;
    const query = 'DELETE FROM cliente WHERE Cedula = ?';
    db.query(query, [cedula], (err, result) => {
        if (err) {
            console.error('❌ Error en la eliminación:', err);
            return res.status(500).send('Error al eliminar el cliente');
        }
        if (result.affectedRows === 0) {
            return res.status(404).send('⚠️ Cliente no encontrado');
        }
        res.status(200).send('✅ Cliente eliminado satisfactoriamente');
    });


});

// Iniciar servidor
app.listen(3001, () => {
    console.log('🚀 Servidor corriendo en http://localhost:3001');
});