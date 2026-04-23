import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

router.get('/stations', async (req, res) => {
  const { lat, lng, radius = 500 } = req.query;
  if (!lat || !lng) return res.status(400).json({ error: '좌표가 필요합니다.' });
  try {
    const response = await axios.get('https://api.odsay.com/v1/api/pointBusStation', {
      params: { apiKey: process.env.ODSAY_API_KEY, x: lng, y: lat, radius },
    });
    res.json({ success: true, data: response.data });
  } catch (error) {
    console.error('ODsay 정류장 오류:', error.message);
    res.status(500).json({ error: '정류장 검색 중 오류가 발생했습니다.' });
  }
});

router.get('/route', async (req, res) => {
  const { startLat, startLng, endLat, endLng } = req.query;
  if (!startLat || !startLng || !endLat || !endLng) {
    return res.status(400).json({ error: '출발지/도착지 좌표가 필요합니다.' });
  }
  try {
    const response = await axios.get('https://api.odsay.com/v1/api/searchPubTransPathT', {
      params: { apiKey: process.env.ODSAY_API_KEY, SX: startLng, SY: startLat, EX: endLng, EY: endLat },
    });
    res.json({ success: true, data: response.data });
  } catch (error) {
    console.error('ODsay 경로 오류:', error.message);
    res.status(500).json({ error: '경로 검색 중 오류가 발생했습니다.' });
  }
});

export default router;
