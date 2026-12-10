import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';
import { appConfig, getPort } from './config/appConfig.js';

const PORT = getPort();

await connectDB(process.env.MONGODB_URI);

const app = createApp();
app.listen(PORT, () => {
  console.log(`[server] API running on port ${PORT} (live=${appConfig.isLive})`);
});