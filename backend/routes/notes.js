const express = require('express'); const PDFDocument = require('pdfkit');
const Note = require('../models/Note'); const User = require('../models/User');
const { auth, touchActivity } = require('../middleware/auth');
const { generateNotes, answerFromNote } = require('../utils/ai');
const r = express.Router();
const nextRev = (count) => { const d = new Date(); d.setDate(d.getDate() + (count===0?1:count===1?3:count===2?7:14)); return d; };
r.post('/generate', auth, async (req, res) => {
  const { topic, subject, classLevel, language, difficulty, marks, examType } = req.body || {};
  if (!topic || !subject) return res.status(400).json({ message: 'Topic and subject are required' });
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });
  if ((user.credits||0) <= 0) return res.status(403).json({ message: 'No credits left — buy credits on the Pricing page (demo checkout) to continue.' });
  const input = { topic, subject, classLevel: classLevel||'Class 10', language: language||'en', difficulty: difficulty||'Medium', marks: Number(marks)||5, examType: examType||'Board Exam' };
  const gen = await generateNotes(input);
  user.credits -= 1; user.totalNotes = (user.totalNotes||0)+1; await user.save(); await touchActivity(user);
  const note = await Note.create({ user: user._id, ...input, aiMode: gen.aiMode, content: gen.content, revisionContent: gen.revisionContent, importantQuestions: gen.importantQuestions, quiz: gen.quiz, flashcards: gen.flashcards, nextRevisionAt: nextRev(0) });
  res.status(201).json(note);
});
r.get('/', auth, async (req, res) => { const notes = await Note.find({ user: req.userId }).sort({ createdAt: -1 }); res.json(notes); });
r.get('/:id', auth, async (req, res) => { const n = await Note.findOne({ _id: req.params.id, user: req.userId }); if (!n) return res.status(404).json({ message: 'Note not found' }); res.json(n); });
r.delete('/:id', auth, async (req, res) => { const n = await Note.findOneAndDelete({ _id: req.params.id, user: req.userId }); if (!n) return res.status(404).json({ message: 'Note not found' }); res.json({ ok: true }); });
r.post('/:id/revise', auth, async (req, res) => {
  const n = await Note.findOne({ _id: req.params.id, user: req.userId }); if (!n) return res.status(404).json({ message: 'Note not found' });
  n.revisionCount += 1; n.nextRevisionAt = nextRev(n.revisionCount); n.status = n.revisionCount >= 3 ? 'completed' : 'revised'; await n.save();
  const user = await User.findById(req.userId); if (user) await touchActivity(user);
  res.json(n);
});
r.post('/:id/chat', auth, async (req, res) => {
  const { question } = req.body || {}; if (!question) return res.status(400).json({ message: 'Question is required' });
  const n = await Note.findOne({ _id: req.params.id, user: req.userId }); if (!n) return res.status(404).json({ message: 'Note not found' });
  const answer = answerFromNote(n, question);
  n.chat.push({ question, answer }); await n.save();
  res.json({ answer, chat: n.chat });
});
r.post('/:id/quiz/submit', auth, async (req, res) => {
  const { answers } = req.body || {}; if (!Array.isArray(answers)) return res.status(400).json({ message: 'answers array is required' });
  const n = await Note.findOne({ _id: req.params.id, user: req.userId }); if (!n) return res.status(404).json({ message: 'Note not found' });
  let score = 0; const results = n.quiz.map((q,i)=>{ const correct = answers[i] === q.answer; if (correct) score++; return { question: q.question, yourAnswer: answers[i], correctAnswer: q.answer, correct, explanation: q.explanation }; });
  res.json({ score, total: n.quiz.length, results });
});
r.get('/:id/pdf', auth, async (req, res) => {
  const n = await Note.findOne({ _id: req.params.id, user: req.userId }); if (!n) return res.status(404).json({ message: 'Note not found' });
  res.setHeader('Content-Type','application/pdf'); res.setHeader('Content-Disposition', `attachment; filename="${n.topic.replace(/[^a-z0-9]+/gi,'-')}-notes.pdf"`);
  const doc = new PDFDocument({ margin: 50 }); doc.pipe(res);
  doc.fontSize(20).text(n.topic, { underline: true }); doc.moveDown(0.5);
  doc.fontSize(11).text(`${n.subject} • ${n.classLevel} • ${n.examType} • ${n.difficulty} • ${n.marks} marks • ${n.aiMode==='gemini'?'Gemini AI':'Demo AI'}`); doc.moveDown();
  doc.fontSize(12).text('Summary'); doc.fontSize(10).text(n.content.summary||''); doc.moveDown();
  (n.content.sections||[]).forEach(s=>{ doc.fontSize(13).text(s.heading); (s.points||[]).forEach(p=>doc.fontSize(10).text('• ' + p)); doc.moveDown(0.5); });
  doc.fontSize(13).text('Important Questions'); (n.importantQuestions||[]).forEach((q,i)=>doc.fontSize(10).text(`${i+1}. ${q.question} (${q.marks} marks)`));
  doc.end();
});
module.exports = r;
