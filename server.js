const express = require('express')
const mysql = require('mysql2')
const { error } = require('node:console')
const app = express()
app.use(express.json())

//---Configuracion de base de datos
const db = mysql.createConnection({
    host: 'localhost',
    usuario: 'root',
    password: '',
    database: 'libreria'
})

//Configurar ENDPOINT MOSTRAR(GET)
app.get('/libros',(req,res) =>{
    const sql = "SELECT *FROM libros"

    db.query(sql,(err,resultado)=>{
        if(err) return res.status(500).json(err)
            res.status(200).json(resultado) //Devuelve la lista de libros
    })
})

//Configurar de la puerto
app.listen(3000,()=>{
    console.log("Servidor Activo por el puerto 3000")
})

//http::/localhost:3000/libros