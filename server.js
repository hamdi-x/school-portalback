require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');

const students = require('./routes/students');
const courses = require('./routes/courses');

const app = express();
app.use(express.json());

// CORS - allow your frontend dev origin (change in .env if needed)
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin: clientOrigin }));

// MongoDB connection
const MONGO = process.env.MONGO_URI;
if (!MONGO) {
  console.error('MONGO_URI not set. Copy .env.example to .env and set it.');
  process.exit(1);
}
mongoose.connect(MONGO)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => { console.error('Mongo connect error', err); process.exit(1); });

// API routes
app.use('/api/students', students);
app.use('/api/courses', courses);

// Serve frontend in production (expects ../dist)
const buildPath = path.join(__dirname, '..', 'dist');
app.use(express.static(buildPath));
app.get('*', (req, res) => {
  res.sendFile(path.join(buildPath, 'index.html'));
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server listening on ${port}`));
