const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// Create course
router.post('/', async (req, res) => {
  try {
    const c = new Course(req.body);
    await c.save();
    res.status(201).json(c);
  } catch (err) {
    console.error('Create course error', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// List courses
router.get('/', async (req, res) => {
  try {
    const list = await Course.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    console.error('List courses error', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
