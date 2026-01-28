const express = require('express')
const mysql = require('mysql2')
const { error } = require('node:console')
const app = express()
app.use(express.json())

//---Configuracion de base de datos
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'libreria'
})


//--- Configurar ENDPOINT INSERTAR(POST)---------------------------
app.post('/libros', (req, res) => {
    const { Titulo, Autor, Publicacion, Genero, Editorial, ISBN, Precio } = req.body;
    const sql = "INSERT INTO libros (Titulo, Autor, Publicacion, Genero, Editorial, ISBN, Precio) VALUES (?, ?, ?, ?, ?, ?, ?)";

    db.query(sql, [Titulo, Autor, Publicacion, Genero, Editorial, ISBN, Precio], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ mensaje: "Libro insertado con éxito", id: result.insertId });
    });
});

//Configurar ENDPOINT MOSTRAR(GET)
app.get('/libros',(req,res) =>{
    const sql = "SELECT *FROM libros"

    db.query(sql,(err,resultado)=>{
        if(err) return res.status(500).json(err)
            res.status(200).json(resultado) //Devuelve la lista de libros
    })
})

// Configurar ENDPOINT ACTUALIZAR (PUT)
app.put('/libros/:id', (req, res) => {
    const { id } = req.params; // Captura el ID de la URL
    const { Titulo, Autor, Publicacion, Genero, Editorial, ISBN, Precio } = req.body;
    
    const sql = `UPDATE libros SET 
                Titulo = ?, 
                Autor = ?, 
                Publicacion = ?, 
                Genero = ?, 
                Editorial = ?, 
                ISBN = ?, 
                Precio = ? 
                WHERE id = ?`;

    const values = [Titulo, Autor, Publicacion, Genero, Editorial, ISBN, Precio, id];

    db.query(sql, values, (err, resultado) => {
        if (err) return res.status(500).json(err);
        
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: "Libro no encontrado" });
        }

        res.status(200).json({ mensaje: "Libro actualizado correctamente" });
    });
});

// Configurar ENDPOINT ELIMINAR (DELETE)
app.get('/libros/eliminar/:id', (req, res) => { // Opción simple para probar en navegador
    // O mejor usa el estándar DELETE:
});

app.delete('/libros/:id', (req, res) => {
    const { id } = req.params; // Captura el ID de la URL
    const sql = "DELETE FROM libros WHERE id = ?";

    db.query(sql, [id], (err, resultado) => {
        if (err) return res.status(500).json({ error: err.message });

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: "El ID no existe, nada que borrar" });
        }

        res.status(200).json({ mensaje: `Libro con ID ${id} eliminado correctamente` });
    });
});

//Configurar de la puerto
app.listen(3000,()=>{
    console.log("Servidor Activo por el puerto 3000")
})

//http::/localhost:3000/libros