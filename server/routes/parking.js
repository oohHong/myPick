import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

router.get('/search', async (req, res) => {
  const { lat, lng } = req.query;
  if (!lat || !lng) return res.status(400).json({ error: '좌표가 필요합니다.' });
  try {
    const response = await axios.get('https://api.data.go.kr/openapi/tn_pubr_public_prkplce_info_api', {
      params: { serviceKey: process.env.PUBLIC_DATA_API_KEY, pageNo: 1, numOfRows: 20, type: 'json', latitude: lat, longitude: lng },
    });
    const items = response.data?.response?.body?.items || [];
    const parkings = items.map((item) => ({
      name: item.prkplceNm,
      address: item.rdnmadr || item.lnmadr,
      type: item.prkplceSe,
      capacity: item.prkcnt,
      weekdayOpen: item.weekdayOperOprngHhmm,
      weekdayClose: item.weekdayOperCloseHhmm,
      basicFee: item.basicChrgNm,
      nightParkingYn: item.ngtPrkYn,
      dayTicketYn: item.dayTicketYn,
      lat: item.latitude,
      lng: item.longitude,
      moduUrl: `https://app.modu.kr/map?lat=${item.latitude}&lng=${item.longitude}`,
    }));
    res.json({ success: true, total: parkings.length, parkings });
  } catch (error) {
    console.error('주차장 API 오류:', error.message);
    res.status(500).json({ error: '주차장 검색 중 오류가 발생했습니다.' });
  }
});

export default router;
