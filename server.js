import express from 'express';
import pool from './db.js';

const app = express();
const port = 3004;

app.use(express.static('public'));
app.use(express.json());

app.get('/api/books', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT b.id, b.title, b.pages,
              a.name AS author, g.name AS genre
       FROM books b
       JOIN authors a ON b.author_id = a.id
       JOIN genres g ON b.genre_id = g.id
       ORDER BY b.id`
    );
    res.json(result.rows);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: 'Något gick fel' });
  }
});

app.get('/api/authors', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name FROM authors ORDER BY name'
    );
    res.json(result.rows);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: 'Något gick fel' });
  }
});

app.get('/api/genres', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name FROM genres ORDER BY name'
    );
    res.json(result.rows);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: 'Något gick fel' });
  }
});

app.post('/api/books', async (req, res) => {
  try {
    const result = await pool.query(
      `INSERT INTO books (author_id, genre_id, title, pages)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [req.body.authorId, req.body.genreId, req.body.title, req.body.pages]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.log(error.message);
    res.status(400).json({ error: 'Kunde inte spara boken' });
  }
});

app.patch('/api/books/:id', async (req, res) => {
  try {
    const result = await pool.query(
      `UPDATE books
       SET pages = $1
       WHERE id = $2
       RETURNING *`,
      [req.body.pages, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Boken finns inte' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.log(error.message);
    res.status(400).json({ error: 'Kunde inte ändra boken' });
  }
});

app.delete('/api/books/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM books WHERE id = $1 RETURNING *',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Boken finns inte' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.log(error.message);
    res.status(400).json({ error: 'Kunde inte ta bort boken' });
  }
});

app.listen(port, () => {
  console.log('Servern körs på http://localhost:3004');
});
