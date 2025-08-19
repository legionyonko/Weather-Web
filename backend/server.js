// server.js
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Correct path to weather.db
const dbPath = path.join(__dirname, 'weather.db');
const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE, (err) => {
  if (err) console.error('DB connection error:', err.message);
  else console.log('Connected to weather.db');
});

// Test route
app.get('/test', (req, res) => res.send('Test route works!'));

// GET all states
app.get('/states', (req, res) => {
  db.all("SELECT DISTINCT state FROM locations ORDER BY state", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET districts by state
app.get('/districts/:state', (req, res) => {
  db.all(
    "SELECT district FROM locations WHERE state = ? ORDER BY district",
    [req.params.state],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

// GET weather by district
app.get('/weather/:district', (req, res) => {
  db.get(
    `SELECT w.temperature, w.humidity, w.wind_speed, w.condition
     FROM weather w
     JOIN locations l ON w.location_id = l.id
     WHERE l.district = ?`,
    [req.params.district],
    (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(row);
    }
  );
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
