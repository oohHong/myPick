import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import foodRouter from './routes/food.js';
import transitRouter from './routes/transit.js';
import parkingRouter from './routes/parking.js';
import aiRouter from './routes/ai.js';
import settingsRouter from './routes/settings.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'MyPick API Server 정상 작동중' });
});

app.get('/api/geocode', async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon) return res.status(400).json({ error: '위도/경도 필요' });
  try {
    const r = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=ko`
    );
    const data = await r.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.use('/api/food', foodRouter);
app.use('/api/transit', transitRouter);
app.use('/api/parking', parkingRouter);
app.use('/api/ai', aiRouter);
app.use('/api/settings', settingsRouter);

app.use((req, res) => {
  res.status(404).json({ error: '요청한 경로를 찾을 수 없습니다.' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '서버 오류가 발생했습니다.' });
});

app.listen(PORT, () => {
  console.log(`✅ MyPick 서버 실행중 → http://localhost:${PORT}`);
});
