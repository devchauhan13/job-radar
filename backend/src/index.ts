import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cron from 'node-cron';

import resumeRoutes from './routes/resume';
import digestRoutes from './routes/digest';
import { errorHandler } from './middleware/errorHandler';
import { DigestService } from './services/digestService';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/api/resume', resumeRoutes);
app.use('/api/digest', digestRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use(errorHandler);

if (process.env.ENABLE_CRON === 'true') {
  cron.schedule('30 3 * * *', async () => {
    console.log('[Cron] Running daily job digest at 9:00 AM IST...');
    try {
      await DigestService.sendDailyDigestEmail();
      console.log('[Cron] Daily digest email sent successfully.');
    } catch (err) {
      console.error('[Cron] Failed to send daily digest:', err);
    }
  }, { timezone: 'Asia/Kolkata' });
}

app.listen(PORT, () => {});

export default app;
