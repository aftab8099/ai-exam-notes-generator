const mongoose = require('mongoose');
async function connectDB(uri) {
  const u = uri || process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-exam-notes';
  await mongoose.connect(u);
  return mongoose.connection;
}
module.exports = { connectDB };
