const jwt = require('jsonwebtoken');
const User = require('../models/User');
function auth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Login required' });
  try {
    const d = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    req.userId = d.id;
    next();
  } catch (e) { return res.status(401).json({ message: 'Invalid or expired token' }); }
}
async function touchActivity(user) {
  const today = new Date(); today.setHours(0,0,0,0);
  const last = user.lastActiveDate ? new Date(user.lastActiveDate) : null;
  if (last) last.setHours(0,0,0,0);
  if (last && last.getTime() === today.getTime()) return user;
  if (last && today.getTime() - last.getTime() === 86400000) user.streak = (user.streak || 0) + 1;
  else user.streak = 1;
  user.lastActiveDate = new Date();
  await user.save();
  return user;
}
module.exports = { auth, touchActivity };
