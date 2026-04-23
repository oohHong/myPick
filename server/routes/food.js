import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

router.get('/search', async (req, res) => {
  const { query, lat, lng, radius = 1000, size = 15 } = req.query;
  if (!query || !lat || !lng) {
    return res.status(400).json({ error: '필수 파라미터가 누락되었습니다.' });
  }
  try {
    const response = await axios.get('https://dapi.kakao.com/v2/local/search/keyword.json', {
      headers: { Authorization: `KakaoAK ${process.env.KAKAO_REST_API_KEY}` },
      params: { query, x: lng, y: lat, radius, size, sort: 'distance', category_group_code: 'FD6' },
    });
    const places = response.data.documents.map((place) => ({
      id: place.id,
      name: place.place_name,
      category: place.category_name,
      address: place.road_address_name || place.address_name,
      phone: place.phone,
      distance: place.distance,
      lat: place.y,
      lng: place.x,
      naverSearchUrl: `https://search.naver.com/search.naver?query=${encodeURIComponent(place.place_name + ' ' + place.address_name)}`,
    }));
    res.json({ success: true, total: places.length, places });
  } catch (error) {
    console.error('카카오 API 오류:', error.message);
    res.status(500).json({ error: '맛집 검색 중 오류가 발생했습니다.' });
  }
});

export default router;
