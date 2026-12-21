//JOSUE DAVID LEMA IZA

const { pool } = require('../baseDatos');


const obtenerTodosLosLibros = async(req, res)=> {

    try{

        const consulta = 'SELECT * FROM libros order by id asc';
        const resultado = await pool.query(consulta);

        res.json({
            exito: true,
            mensaje: 'Libros obtenidos exitosamente',

            datos: resultado.rows,
            total: resultado.rows.length
        });

    }catch(error){
        console.error('Error:', error);
        
        res.status(500).json({
            exito: false,
            mensaje: 'Error al obtener los libros',
            error: error.message

        });

    }


};


const obtenerLibrosPorId = async(req, res) => {
    try {
        
        const {id} = req.params;
        const consulta = 
        'SELECT * FROM libros WHERE id = $1';
        const resultado = await pool.query(consulta, [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                exito: false,
                mensaje: 'Libro no encontrado'
            });
        }
        
        
        res.json({
            exito: true,
            mensaje: 'Libro encontrado',
            datos: resultado.rows[0]
        });



    } catch(error) {
        console.error('Error:', error);
        res.status(500).json({
            exito: false,
            mensaje: 'Error al obtener el libro',
            error: error.message
        });
    }
};

const crearLibro = async (req, res) => {
    try {
        
        const { titulo, autor, isbn, genero, editorial, año_publicacion, num_paginas, disponible } = req.body;

        if (!titulo || !autor || !isbn || !genero) {
            return res.status(400).json({
                exito: false,
                mensaje: 'Los campos título, autor, ISBN y género son obligatorios'
            });
        }

        const consulta = `INSERT INTO libros (titulo, autor, isbn, genero, 
        editorial, año_publicacion, num_paginas, disponible) 
                          VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`;
        const valores = [titulo, autor, isbn, genero, 
            editorial, año_publicacion, num_paginas, disponible !== false];

        const resultado = await pool.query(consulta, valores);

        res.status(201).json({
            exito: true,
            mensaje: 'Libro creado exitosamente',
            datos: resultado.rows[0]
        });

    } catch(error) {
        console.error('Error:', error);
        res.status(500).json({
            exito: false,
            mensaje: 'Error al crear el libro',
            error: error.message
        })
    }
}



const actualizarLibro = async(req, res) => {
    try {
        const { id } = req.params;
        const { titulo, autor, isbn, genero, editorial, 
            año_publicacion, num_paginas, disponible } = req.body;

        const consulta = `
            UPDATE libros
            SET titulo = $1, autor = $2, isbn = $3, genero = $4, 
            editorial = $5, año_publicacion = $6, num_paginas = $7, disponible = $8
            WHERE id = $9
            RETURNING *;
        `;



        const valores = [titulo, autor, isbn, genero, editorial, 
            año_publicacion, num_paginas, disponible, id];

        const resultado = await pool.query(consulta, valores);

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                exito: false,
                mensaje: 'Libro no encontrado'
            });
        }

        res.status(200).json({
            exito: true,
            mensaje: 'Libro actualizado exitosamente',
            datos: resultado.rows[0]
        });

    } catch(error) {
        console.error('Error:', error);
        res.status(500).json({
            exito: false,
            mensaje: 'Error al actualizar el libro',
            error: error.message
        })
    }
}


const eliminarLibro = async (req, res) => {
    try {
        const {id} = req.params;
        const consulta = 'DELETE FROM libros WHERE id = $1 RETURNING *';
        const resultado = await pool.query(consulta, [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                exito: false,
                mensaje: 'Libro no encontrado'
            });
        }

        res.json({
            exito: true,
            mensaje: 'Libro eliminado exitosamente',
            datos: resultado.rows[0]
        });

    } catch(error) {
        console.error('Error:', error);
        res.status(500).json({
            exito: false,
            mensaje: 'Error al eliminar el libro',
            error: error.message
        })
    }
};

module.exports = {
    obtenerTodosLosLibros,
    crearLibro,
    obtenerLibrosPorId,
    actualizarLibro,
    eliminarLibro
}
