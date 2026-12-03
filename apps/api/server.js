const express = require('express');
const { Pool } = require('pg');
const app = express();
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'admin123',
  database: process.env.DB_NAME || 'postgres',
  port: 5432,
});

app.get('/api/products', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products');
    res.json(result.rows);
  } catch(e) { res.status(500).send(e.message); }
});

app.get('/api', (req, res) => res.send('API de Andes Market funcionando v1.0.0'));

app.listen(3000, () => console.log('API corriendo en puerto 3000'));