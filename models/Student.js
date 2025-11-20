const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, trim: true, lowercase: true },
  rollNo: { type: String },
  className: { type: String },
  extra: { type: Object }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
