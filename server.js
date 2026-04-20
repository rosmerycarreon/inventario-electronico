const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = Number(process.env.PORT || 3002);
const CATEGORIAS_PERMITIDAS = ['Laptops', 'Celulares', 'Tablets', 'Accesorios', 'Audio', 'Camaras'];

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

function normalizarCategoria(categoria = '') {
  return categoria
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function validarProducto(payload = {}) {
  const nombre = String(payload.nombre || '').trim();
  const categoria = String(payload.categoria || '').trim();
  const descripcion = String(payload.descripcion || '').trim();
  const precio = Number(payload.precio);
  const stock = Number(payload.stock);

  if (!nombre || nombre.length < 3) {
    return { error: 'El nombre debe tener al menos 3 caracteres.' };
  }

  if (!categoria || !CATEGORIAS_PERMITIDAS.includes(normalizarCategoria(categoria))) {
    return { error: 'La categoria seleccionada no es valida.' };
  }

  if (!Number.isFinite(precio) || precio <= 0) {
    return { error: 'El precio debe ser un numero mayor que 0.' };
  }

  if (!Number.isInteger(stock) || stock < 0) {
    return { error: 'El stock debe ser un numero entero igual o mayor que 0.' };
  }

  if (descripcion.length > 500) {
    return { error: 'La descripcion no puede superar los 500 caracteres.' };
  }

  return {
    data: {
      nombre,
      categoria,
      precio,
      stock,
      descripcion
    }
  };
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/productos', (req, res) => {
  const { q = '', categoria = '', stock = '' } = req.query;
  const filtros = [];
  const valores = [];

  if (String(q).trim()) {
    filtros.push('(nombre LIKE ? OR categoria LIKE ? OR descripcion LIKE ?)');
    const termino = `%${String(q).trim()}%`;
    valores.push(termino, termino, termino);
  }

  if (String(categoria).trim()) {
    filtros.push('categoria = ?');
    valores.push(String(categoria).trim());
  }

  if (stock === 'bajo') {
    filtros.push('stock BETWEEN 1 AND 5');
  } else if (stock === 'agotado') {
    filtros.push('stock = 0');
  } else if (stock === 'disponible') {
    filtros.push('stock > 0');
  }

  const whereClause = filtros.length ? `WHERE ${filtros.join(' AND ')}` : '';
  const query = `
    SELECT * FROM productos
    ${whereClause}
    ORDER BY fecha_registro DESC
  `;

  db.query(query, valores, (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    res.json(results);
  });
});

app.get('/api/productos/:id', (req, res) => {
  const { id } = req.params;
  const query = 'SELECT * FROM productos WHERE id = ?';

  db.query(query, [id], (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    if (results.length === 0) {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }

    res.json(results[0]);
  });
});

app.post('/api/productos', (req, res) => {
  const validacion = validarProducto(req.body);

  if (validacion.error) {
    res.status(400).json({ error: validacion.error });
    return;
  }

  const { nombre, categoria, precio, stock, descripcion } = validacion.data;
  const query = 'INSERT INTO productos (nombre, categoria, precio, stock, descripcion) VALUES (?, ?, ?, ?, ?)';

  db.query(query, [nombre, categoria, precio, stock, descripcion], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    res.status(201).json({ id: result.insertId, message: 'Producto creado exitosamente' });
  });
});

app.put('/api/productos/:id', (req, res) => {
  const { id } = req.params;
  const validacion = validarProducto(req.body);

  if (validacion.error) {
    res.status(400).json({ error: validacion.error });
    return;
  }

  const { nombre, categoria, precio, stock, descripcion } = validacion.data;
  const query = 'UPDATE productos SET nombre = ?, categoria = ?, precio = ?, stock = ?, descripcion = ? WHERE id = ?';

  db.query(query, [nombre, categoria, precio, stock, descripcion, id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }

    res.json({ message: 'Producto actualizado exitosamente' });
  });
});

app.delete('/api/productos/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM productos WHERE id = ?';

  db.query(query, [id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }

    res.json({ message: 'Producto eliminado exitosamente' });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
