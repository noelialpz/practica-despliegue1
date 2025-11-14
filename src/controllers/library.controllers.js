import { pool } from '../db.js'

export const getCats = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM categorias')
        res.json(rows)
    } catch (error) {
        return res.status(500).json({
            message: 'Algo salió mal'
        })
    }
}

export const getCat = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM categorias WHERE id = ?', [req.params.id])
        console.log(rows)

        if (rows.length <= 0) return res.status(404).json({
            message: 'categoria no encontrada'
        })
        res.json(rows[0])
    }
    catch (error) {
        return res.status(500).json({
            message: 'Algo salió mal'
        })
    }
}

export const createCats = async (req, res) => {
    const { nombre } = req.body
    try {
        const [rows] = await pool.query('INSERT INTO categorias (nombre) VALUES (?)', [nombre]);

        res.send({
            id: rows.insertId,
            nombre
        })

    } catch (error) {
        return res.status(500).json({
            message: 'Algo salió mal'
        })
    }
}

export const getBooks = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM libros')
        res.json(rows)
    } catch (error) {
        return res.status(500).json({
            message: 'Algo salió mal'
        })
    }
}

export const getBook = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM libros WHERE id = ?', [req.params.id])
        console.log(rows)

        if (rows.length <= 0) return res.status(404).json({
            message: 'libro no encontrado'
        })
        res.json(rows[0])
    }
    catch (error) {
        return res.status(500).json({
            message: 'Algo salió mal'
        })
    }
}

export const createBooks = async (req, res) => {
    const { nombre, autor, categoria_id, precio } = req.body
    try {
        const [rows] = await pool.query('INSERT INTO libros (nombre, autor, categoria_id, precio) VALUES (?, ?, ?, ?)', [nombre, autor, categoria_id, precio]);

        res.send({
            id: rows.insertId,
            nombre,
            autor,
            categoria_id,
            precio

        })

    } catch (error) {
        return res.status(500).json({
            message: 'Algo salió mal'
        })
    }
}

export const updateBooks = async (req, res) => {
     const { id } = req.params
        const { nombre, autor, categoria_id, precio } = req.body
    try {
        const [result] = await pool.query('UPDATE libros SET nombre = IFNULL(?, nombre), autor = IFNULL(?, autor), categoria_id = IFNULL(?, categoria_id), precio = IFNULL(?, precio) WHERE id = ?', [nombre, autor, categoria_id, precio, id])

        if (result.affectedRows === 0) return res.status(404).json({
            message: 'Libro no encontrado'
        })
        const [rows] = await pool.query('SELECT * FROM libros WHERE id = ?', [id])

        res.json(rows[0])

    } catch (error) {
        return res.status(500).json({
            message: 'Algo salió mal'
        })
    }
}

export const deleteBooks = async (req, res) => {
   const id = req.params.id; 
   try {
        const [result] = await pool.query('DELETE FROM libros WHERE id = ?', [id])
        if (result.affectedRows <= 0) return res.status(404).json({
            message: 'Libro no encontrado'
        })

        res.json({
            message: `Libro con id ${id} eliminado`
        });//dejo el mensaje para aclarar que ha sido eliminado

    } catch (error) {
        return res.status(500).json({
            message: 'Algo salió mal'
        })
    }
} //no hacer delete de categorias porque se carga ni update porque habria que modificar ambas tablas solo get y insert.