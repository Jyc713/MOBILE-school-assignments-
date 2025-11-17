const mysql = require('mysql2');

// Koneksi Database
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', 
  database: 'mobile'
});

// Coba koneksi
db.connect(err => {
  if (err) throw err;
  console.log('✅ Database connected');
});

module.exports = db;