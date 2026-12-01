const express = require('express'); const bcrypt = require('bcryptjs'); const jwt = require('jsonwebtoken');
const User = require('../models/User'); const { auth, touchActivity } = require('../middleware/auth');
const r = express.Router();
const sign = (u) => jwt.sign({ id: u._id }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' });
const pub = (u) => ({ id: u._id, name: u.name, email: u.email, credits: u.credits, streak: u.streak, totalNotes: u.totalNotes });
r.post('/register', async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password || password.length < 6) return res.status(400).json({ message: 'Name, valid email and password (min 6 chars) required' });
  if (await User.findOne({ email: email.toLowerCase() })) return res.status(400).json({ message: 'Email already registered' });
  const u = await User.create({ name, email: email.toLowerCase(), password: await bcrypt.hash(password, 10), credits: 10, streak: 1, lastActiveDate: new Date() });
  res.json({ token: sign(u), user: pub(u) });
});
r.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  const u = await User.findOne({ email: (email||'').toLowerCase() }).select('+password');
  if (!u || !(await bcrypt.compare(password||'', u.password))) return res.status(401).json({ message: 'Invalid email or password' });
  await touchActivity(u);
  res.json({ token: sign(u), user: pub(u) });
});
r.get('/me', auth, async (req, res) => { const u = await User.findById(req.userId); if (!u) return res.status(404).json({ message: 'User not found' }); res.json(pub(u)); });
module.exports = r;
