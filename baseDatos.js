//JOSUE DAVID LEMA IZA


const {Pool} = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

const probarConexion = async () => {
    try {
        const cliente = await pool.connect();
        console.log('Conexión correcta a postgres');
        console.log(`Base de datos: ${process.env.DB_NAME}`);
        cliente.release();
    } catch (error) {
        console.error('Error en la conexion a postgres', error.message);
    }
};

module.exports = {pool, probarConexion};
