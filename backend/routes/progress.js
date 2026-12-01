const express = require('express'); const Note = require('../models/Note'); const User = require('../models/User');
const { auth } = require('../middleware/auth'); const r = express.Router();
r.get('/stats', auth, async (req,res)=>{
  const user = await User.findById(req.userId); if (!user) return res.status(404).json({ message:'User not found' });
  const notes = await Note.find({ user: req.userId }).sort({ createdAt:-1 });
  const now = new Date(); const in3 = new Date(); in3.setDate(in3.getDate()+3);
  const due = notes.filter(n=>n.nextRevisionAt && new Date(n.nextRevisionAt) <= in3);
  const revised = notes.filter(n=>(n.revisionCount||0)>0).length;
  res.json({ credits: user.credits, streak: user.streak||0, totalNotes: notes.length, revisedCount: revised, completedCount: notes.filter(n=>n.status==='completed').length, dueForRevision: due.map(n=>({ id:n._id, topic:n.topic, subject:n.subject, nextRevisionAt:n.nextRevisionAt, revisionCount:n.revisionCount })), recentNotes: notes.slice(0,5).map(n=>({ id:n._id, topic:n.topic, subject:n.subject, createdAt:n.createdAt, aiMode:n.aiMode })) });
});
module.exports = r;
