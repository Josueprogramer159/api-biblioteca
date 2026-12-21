//JOSUE DAVID LEMA IZA

const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { probarConexion, pool } = require('./baseDatos');
const { 
    obtenerTodosLosLibros, 
    obtenerLibrosPorId, 
    crearLibro,
    actualizarLibro,
    eliminarLibro
} = require('./controladores/libroscontrolador');


const app = express();
const puerto = process.env.PORT || 3000;



app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ mensaje: 'Api biblioteca ejecutado correctamente' });
});




//Estos son endpoints
app.get('/api/libros', obtenerTodosLosLibros);
app.post('/api/libros', crearLibro);
app.get('/api/libros/:id', obtenerLibrosPorId);
app.put('/api/libros/:id', actualizarLibro);
app.delete('/api/libros/:id', eliminarLibro);



const iniciarServidor = async () => {
    try {
        await probarConexion();

        app.listen(puerto, () => {
            console.log(`Servidor ejecutándose en http://localhost:${puerto}`);
        });
    } catch (error) {
        console.error('Error al iniciar:', error.message);
    }
};

iniciarServidor();
