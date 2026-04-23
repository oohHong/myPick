import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

router.post('/recommend', async (req, res) => {
  const { query, places, conditions } = req.body;
  if (!places || places.length === 0) {
    return res.status(400).json({ error: '추천할 장소 목록이 없습니다.' });
  }
  try {
    const prompt = `사용자 조건: ${query || '조건 없음'}\n상세 조건: ${JSON.stringify(conditions || {})}\n\n주변 식당 목록:\n${places.map((p, i) => `${i + 1}. ${p.name} (${p.category}, ${p.distance}m)`).join('\n')}\n\n위 목록 중에서 사용자 조건에 가장 잘 맞는 식당 1곳을 추천해주세요.\n응답 형식:\n- 추천 식당명\n- 추천 이유 (2줄 이내)`;

    const response = await axios.post('https://api.anthropic.com/v1/messages', {
      model: 'claude-sonnet-4-20250514',
      max_tokens: 300,
      messages: [{ role: 'user', content: prompt }],
    }, {
      headers: {
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
    });

    res.json({ success: true, recommendation: response.data.content[0].text });
  } catch (error) {
    console.error('Claude API 오류:', error.message);
    res.status(500).json({ error: 'AI 추천 중 오류가 발생했습니다.' });
  }
});

export default router;
