require('dotenv').config();
const { connectDB } = require('./config/db'); const seed = require('./utils/seed'); const app = require('./app');
const PORT = process.env.PORT || 5000;
connectDB().then(async ()=>{ await seed(); app.listen(PORT, ()=>console.log(`AI Notes API on http://localhost:${PORT} (AI mode: ${process.env.GEMINI_API_KEY?'gemini':'demo'})`)); }).catch(e=>{ console.error(e); process.exit(1); });
