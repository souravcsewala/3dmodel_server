import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 5000;

await connectDB(process.env.MONGODB_URI);

const app = createApp();
app.listen(PORT, () => {
  console.log(`[server] API running at http://localhost:${PORT}`);
});