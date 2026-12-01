const mongoose = require('mongoose');
module.exports = mongoose.model('Transaction', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  plan: String, creditsAdded: Number, amount: Number, mode: { type: String, default: 'demo' },
}, { timestamps: true }));
