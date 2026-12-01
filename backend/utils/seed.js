const bcrypt = require('bcryptjs'); const User = require('../models/User'); const Note = require('../models/Note');
const { demoGenerate } = require('./ai');
async function seed() {
  if (await User.countDocuments()) return;
  const u = await User.create({ name:'Demo Student', email:'demo@notes.com', password: await bcrypt.hash('Demo@123',10), credits:10, streak:1, lastActiveDate:new Date(), totalNotes:2 });
  const samples = [
    { topic:'Photosynthesis', subject:'Science', classLevel:'Class 10', language:'en', difficulty:'Medium', marks:5, examType:'Board Exam' },
    { topic:'DBMS Normalization', subject:'Computer Science', classLevel:'B.Tech 2nd Year', language:'en', difficulty:'Hard', marks:10, examType:'University Exam' },
  ];
  for (const s of samples) {
    const g = demoGenerate(s);
    await Note.create({ user:u._id, ...s, aiMode:'demo', content:g.content, revisionContent:g.revisionContent, importantQuestions:g.importantQuestions, quiz:g.quiz, flashcards:g.flashcards, nextRevisionAt: new Date(Date.now()+86400000) });
  }
  console.log('Seeded demo@notes.com / Demo@123 with 2 sample notes');
}
module.exports = seed;
