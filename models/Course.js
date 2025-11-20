const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  code: { type: String, trim: true },
  description: { type: String },
  credits: { type: Number, default: 0 },
  extra: { type: Object }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
