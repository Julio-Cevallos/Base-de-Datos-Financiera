const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'admin', // Replace with your MySQL password
    database: 'g10',
});

db.connect(err => {
    if (err) {
        console.error('Database connection failed:', err.stack);
        return;
    }
    console.log('Connected to MySQL database');
});

app.get('/usuarios', (req, res) => {
    db.query('SELECT * FROM usuario', (err, results) => {
        if (err) {console.log(err.message); return res.status(500).send(err);}
        res.json(results);
    });
});

app.post('/usuarios/update-correo', (req, res) => {
    const {id, correo, nombre, password} = req.body;
    db.query(`UPDATE usuario SET Correo = '${correo}' WHERE UsuarioID = ${id}`, (err, results) => {
        if (err) {console.log(err.message); return res.status(500).send(err);}
        res.json(true);
    })
});

app.post('/usuarios/update-nombre', (req, res) => {
    const {id, correo, nombre, password} = req.body;
    db.query(`UPDATE usuario SET Nombre = '${nombre}' WHERE UsuarioID = ${id}`, (err, results) => {
        if (err) {console.log(err.message); return res.status(500).send(err);}
        res.json(true);
    })
});

app.post('/usuarios/update-password', (req, res) => {
    const {id, correo, nombre, password} = req.body;
    db.query(`UPDATE usuario SET Contraseña = '${password}' WHERE UsuarioID = ${id}`, (err, results) => {
        if (err) {console.log(err.message); return res.status(500).send(err);}
        res.json(true);
    })
});

app.post('/usuarios/create', (req, res) => {
    const {id, correo, nombre, password} = req.body;
    db.query(`INSERT INTO usuario (UsuarioID, Correo, Nombre, Contraseña) VALUES (${id}, '${correo}', '${nombre}', '${password}')`, (err, results) => {
        if (err) {console.log(err.message); return res.status(500).send(err);}
        res.json(true);
    })
});

app.post('/usuarios/delete', (req, res) => {
    const {id} = req.body;
    db.query(`DELETE FROM usuario WHERE UsuarioID = ${id}`, (err, results) => {
        if (err) {console.log(err.message); return res.status(500).send(err);}
        res.json(true);
    })
});


app.listen(3001, () => {
    console.log('Server running on http://localhost:3001');
});
