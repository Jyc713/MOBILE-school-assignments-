const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = require('./koneksi');

// LOGIN (POST /api/login)
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  const query = "SELECT * FROM users WHERE username = ? AND password = ?";
  db.query(query, [username, password], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.length === 0) {
      return res.status(401).json({ success: false, message: "Username atau password salah" });
    }

    // Buat token
    const token = jwt.sign(
      { id: results[0].id, username: results[0].username },
      "SECRET_KEY_123",
      { expiresIn: "1h" }
    );

    res.json({
      success: true,
      message: "Login berhasil",
      token
    });
  });
});

// Middleware VERIFY TOKEN
function verifyToken(req, res, next) {
  const token = req.headers['authorization'];

  if (!token)
    return res.status(403).json({ message: "Token tidak ada" });

  jwt.verify(token, "SECRET_KEY_123", (err, decoded) => {
    if (err)
      return res.status(401).json({ message: "Token tidak valid" });

    req.user = decoded;
    next();
  });
}

// ROUTE YANG TERPROTEKSI
app.get('/api/userinfo', verifyToken, (req, res) => {
  res.json({
    message: "Token valid",
    user: req.user
  });
});

app.listen(3000, '0.0.0.0', () => {
  console.log('Server berjalan di port 3000...');
});


// GET /api/posts
app.get('/api/posts', (req, res) => {
  db.query('SELECT * FROM posts', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST /api/posts
app.post('/api/posts', (req, res) => {
  const { title, body, userId } = req.body;

  const query = "INSERT INTO posts (title, body, userId) VALUES (?, ?, ?)";
  db.query(query, [title, body, userId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json({
      success: true,
      message: "Post berhasil ditambahkan",
      id: result.insertId
    });
  });
});

// DELETE /api/posts/:id
app.delete('/api/posts/:id', (req, res) => {
  const { id } = req.params;

  const query = "DELETE FROM posts WHERE id = ?";
  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json({ success: true, message: "Post berhasil dihapus" });
  });
});
