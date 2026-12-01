const request = require('supertest'); const mongoose = require('mongoose'); const { MongoMemoryServer } = require('mongodb-memory-server');
let mongo, app; const authH = t => ({ Authorization: `Bearer ${t}` });
beforeAll(async () => { mongo = await MongoMemoryServer.create(); process.env.JWT_SECRET='test-secret'; await mongoose.connect(mongo.getUri()); app = require('../app'); await require('../utils/seed')(); }, 120000);
afterAll(async () => { await mongoose.disconnect(); if (mongo) await mongo.stop(); });
let token, noteId;
test('auth: register + login, demo seed user exists', async () => {
  const r = await request(app).post('/api/auth/register').send({ name:'Test', email:'test@notes.com', password:'Pass@123' });
  expect(r.status).toBe(200); expect(r.body.user.credits).toBe(10); token = r.body.token;
  const login = await request(app).post('/api/auth/login').send({ email:'demo@notes.com', password:'Demo@123' });
  expect(login.status).toBe(200); expect(login.body.user.email).toBe('demo@notes.com');
});
test('generate: deducts 1 credit and returns quiz + flashcards + diagram + chart', async () => {
  const r = await request(app).post('/api/notes/generate').set(authH(token)).send({ topic:'Photosynthesis', subject:'Science', classLevel:'Class 10', language:'hinglish', difficulty:'Medium', marks:5, examType:'Board Exam' });
  expect(r.status).toBe(201); noteId = r.body._id; expect(r.body.aiMode).toBe('demo');
  expect(r.body.quiz.length).toBe(5); expect(r.body.flashcards.length).toBe(6); expect(r.body.importantQuestions.length).toBe(6);
  expect(r.body.content.diagram.nodes.length).toBeGreaterThan(2); expect(r.body.content.chart.values.length).toBe(4);
  const me = await request(app).get('/api/auth/me').set(authH(token)); expect(me.body.credits).toBe(9);
});
test('generate without credits fails with 403', async () => {
  const u = await mongoose.model('User').findOne({ email:'test@notes.com' }); u.credits = 0; await u.save();
  const r = await request(app).post('/api/notes/generate').set(authH(token)).send({ topic:'X', subject:'Science' });
  expect(r.status).toBe(403); u.credits = 10; await u.save();
});
test('quiz submit scores correctly', async () => {
  const note = await request(app).get(`/api/notes/${noteId}`).set(authH(token));
  const answers = note.body.quiz.map(q=>q.answer);
  const r = await request(app).post(`/api/notes/${noteId}/quiz/submit`).set(authH(token)).send({ answers });
  expect(r.status).toBe(200); expect(r.body.score).toBe(5); expect(r.body.total).toBe(5);
});
test('revise updates nextRevision and revisionCount', async () => {
  const r = await request(app).post(`/api/notes/${noteId}/revise`).set(authH(token));
  expect(r.status).toBe(200); expect(r.body.revisionCount).toBe(1); expect(new Date(r.body.nextRevisionAt).getTime()).toBeGreaterThan(Date.now());
});
test('chat returns an answer grounded in the note', async () => {
  const r = await request(app).post(`/api/notes/${noteId}/chat`).set(authH(token)).send({ question:'What is the definition of Photosynthesis?' });
  expect(r.status).toBe(200); expect(r.body.answer.toLowerCase()).toContain('photosynthesis');
});
test('progress stats + demo checkout add credits', async () => {
  const s = await request(app).get('/api/progress/stats').set(authH(token)); expect(s.status).toBe(200); expect(s.body.totalNotes).toBeGreaterThanOrEqual(1); expect(typeof s.body.streak).toBe('number');
  const c = await request(app).post('/api/billing/checkout-demo').set(authH(token)).send({ plan:'pro' });
  expect(c.status).toBe(200); expect(c.body.mode).toBe('demo'); expect(c.body.credits).toBeGreaterThanOrEqual(59);
});
test('pdf endpoint returns a PDF', async () => {
  const r = await request(app).get(`/api/notes/${noteId}/pdf`).set(authH(token));
  expect(r.status).toBe(200); expect(r.headers['content-type']).toContain('application/pdf');
});
