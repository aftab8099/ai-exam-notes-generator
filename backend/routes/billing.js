const express = require('express'); const User = require('../models/User'); const Transaction = require('../models/Transaction');
const { auth } = require('../middleware/auth'); const r = express.Router();
const PLANS = [
  { id:'free', name:'Free', price:0, credits:10, features:['10 free credits','Demo AI notes','Quiz + flashcards','Revision planner'] },
  { id:'pro', name:'Pro', price:199, credits:50, features:['50 credits','All Free features','Priority generation','Chat with notes'] },
  { id:'premium', name:'Premium', price:499, credits:150, features:['150 credits','All Pro features','Unlimited revision planner','PDF downloads'] },
];
r.get('/plans', (req,res)=>res.json({ plans: PLANS, mode: 'demo', note: 'Demo checkout only — no real payment is taken. Stripe is NOT connected.' }));
r.post('/checkout-demo', auth, async (req,res)=>{
  const { plan } = req.body || {}; const p = PLANS.find(x=>x.id===plan);
  if (!p) return res.status(400).json({ message: 'Unknown plan' });
  if (p.id==='free') return res.status(400).json({ message: 'Free plan needs no checkout — you already get 10 free credits on signup.' });
  const user = await User.findById(req.userId); if (!user) return res.status(404).json({ message: 'User not found' });
  user.credits += p.credits; await user.save();
  await Transaction.create({ user: user._id, plan: p.id, creditsAdded: p.credits, amount: p.price, mode: 'demo' });
  res.json({ ok:true, mode:'demo', message:`Demo checkout: ${p.credits} credits added (no real payment).`, credits: user.credits, plan: p.id });
});
module.exports = r;
