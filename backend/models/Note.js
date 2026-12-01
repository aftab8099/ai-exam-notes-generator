const mongoose = require('mongoose');
const section = new mongoose.Schema({ heading: String, points: [String] }, { _id: false });
const s = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  topic: { type: String, required: true }, subject: { type: String, required: true },
  classLevel: { type: String, default: 'Class 10' },
  language: { type: String, enum: ['en','hi','hinglish'], default: 'en' },
  difficulty: { type: String, enum: ['Easy','Medium','Hard'], default: 'Medium' },
  marks: { type: Number, default: 5 },
  examType: { type: String, default: 'Board Exam' },
  aiMode: { type: String, enum: ['gemini','demo'], default: 'demo' },
  content: {
    summary: String,
    sections: [section],
    diagram: { type: { type: String, default: 'flow' }, title: String, nodes: [String] },
    chart: { title: String, labels: [String], values: [Number] },
  },
  revisionContent: { summary: String, points: [String] },
  importantQuestions: [{ question: String, marks: Number }],
  quiz: [{ question: String, options: [String], answer: Number, explanation: String }],
  flashcards: [{ front: String, back: String }],
  chat: [{ question: String, answer: String, createdAt: { type: Date, default: Date.now } }],
  status: { type: String, enum: ['new','revised','completed'], default: 'new' },
  nextRevisionAt: { type: Date },
  revisionCount: { type: Number, default: 0 },
}, { timestamps: true });
module.exports = mongoose.model('Note', s);
