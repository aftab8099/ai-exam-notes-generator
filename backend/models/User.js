const mongoose = require('mongoose');
const s = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  credits: { type: Number, default: 10 },
  streak: { type: Number, default: 0 },
  lastActiveDate: { type: Date, default: null },
  totalNotes: { type: Number, default: 0 },
}, { timestamps: true });
module.exports = mongoose.model('User', s);
