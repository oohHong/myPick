# MyPick 🍽️🚌🅿️

> 내 주변 맛집 · 대중교통 · 주차장을 빠르게 찾아주는 모바일 앱

## 프로젝트 구조

```
mypick/
├── client/                         # React 프론트엔드
│   ├── src/
│   │   ├── components/tabs/
│   │   │   ├── FoodTab.jsx         # 맛집 탭
│   │   │   ├── TransitTab.jsx      # 대중교통 탭
│   │   │   └── ParkingTab.jsx      # 주차 탭
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── server/                         # Node.js + Express 백엔드
    ├── routes/
    │   ├── food.js                 # 카카오 로컬 API
    │   ├── transit.js              # ODsay API
    │   ├── parking.js              # 공공데이터 API
    │   └── ai.js                   # Claude API
    ├── index.js
    ├── .env.example
    └── package.json
```

## 시작하기

### 1. API 키 준비
- 카카오 개발자: https://developers.kakao.com
- ODsay LAB: https://lab.odsay.com
- 공공데이터포털: https://www.data.go.kr
- Anthropic: https://console.anthropic.com

### 2. 서버 실행
```bash
cd server
cp .env.example .env
npm install
npm run dev
```

### 3. 클라이언트 실행
```bash
cd client
npm install
npm run dev
```

### 4. 접속
```
http://localhost:3000
```

## 추후 계획
- PostgreSQL DB 연동
- Docker + Nginx 배포
- Linux 서버 세팅
- 즐겨찾기 설정 화면
- PWA 푸시 알림
