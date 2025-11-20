const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Create student
router.post('/', async (req, res) => {
  try {
    const s = new Student(req.body);
    await s.save();
    res.status(201).json(s);
  } catch (err) {
    console.error('Create student error', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// List students
router.get('/', async (req, res) => {
  try {
    const list = await Student.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    console.error('List students error', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
