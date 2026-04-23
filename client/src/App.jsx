import { useState } from 'react';
import { UtensilsCrossed, Train, ParkingCircle, MapPin, Loader2 } from 'lucide-react';
import useLocation from './hooks/useLocation.js';
import FoodTab from './components/tabs/FoodTab.jsx';
import TransitTab from './components/tabs/TransitTab.jsx';
import ParkingTab from './components/tabs/ParkingTab.jsx';
import TabButton from './components/common/TabButton.jsx';

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 6)  return { icon: '🌙', text: '늦은 밤이네요',   sub: '야식 한번 어때요?',            color: 'text-indigo-400', bg: 'bg-indigo-50' };
  if (h < 11) return { icon: '🌅', text: '좋은 아침이에요', sub: '오늘 아침은 뭐 드실래요?',     color: 'text-orange-400', bg: 'bg-orange-50' };
  if (h < 14) return { icon: '☀️', text: '점심 시간이에요', sub: '오늘 점심은 정해졌나요?',      color: 'text-yellow-500', bg: 'bg-yellow-50' };
  if (h < 18) return { icon: '🌤️', text: '오후도 화이팅',   sub: '저녁 메뉴 미리 골라볼까요?',  color: 'text-amber-400',  bg: 'bg-amber-50'  };
  if (h < 21) return { icon: '🌆', text: '저녁 시간이에요', sub: '오늘 저녁은 어디서 드실래요?', color: 'text-rose-400',   bg: 'bg-rose-50'   };
  return             { icon: '🌙', text: '좋은 저녁이에요', sub: '오늘 하루 마무리 어때요?',      color: 'text-indigo-400', bg: 'bg-indigo-50' };
};

export default function App() {
  const [activeTab, setActiveTab] = useState('food');
  const { location, status } = useLocation();

  const greeting = getGreeting();

  const locationText =
    status === 'loading'  ? '위치 확인 중' :
    status === 'ready'    ? [location.district, location.neighborhood].filter(Boolean).join(' ') :
    status === 'gps-only' ? '현재 위치' :
    status === 'denied'   ? '위치 권한 없음' : '';

  return (
    <div className="flex flex-col min-h-dvh bg-[#F7F4EF] font-sans max-w-[430px] mx-auto shadow-2xl relative">

      <header className="sticky top-0 z-50 bg-[#F7F4EF]/85 backdrop-blur-xl px-5 pb-3 safe-top flex items-center" style={{ paddingTop: `calc(env(safe-area-inset-top) + 12px)` }}>
        {status === 'loading'
          ? <Loader2 size={13} className="text-gray-400 animate-spin mr-1.5" />
          : <MapPin size={13} className="text-[#1F2937] mr-1.5" fill="#1F2937" />
        }
        <span className="text-[15px] font-bold text-[#1F2937] leading-none">
          {locationText || 'MyPick'}
        </span>
      </header>

      <main className="flex-1 overflow-y-auto pb-32 no-scrollbar">
        {activeTab === 'food' ? (
          <FoodTab greeting={greeting} />
        ) : activeTab === 'transit' ? <TransitTab /> : <ParkingTab />
        }
      </main>

      <nav className="fixed left-1/2 -translate-x-1/2 w-fit bg-white/80 backdrop-blur-xl border border-gray-100 shadow-xl shadow-black/10 px-2 py-2 rounded-[28px] flex gap-1 items-center" style={{ bottom: `calc(env(safe-area-inset-bottom) + 24px)` }}>
        <TabButton id="food"    label="맛집" active={activeTab === 'food'}    onClick={setActiveTab} icon={UtensilsCrossed} />
        <TabButton id="transit" label="교통" active={activeTab === 'transit'} onClick={setActiveTab} icon={Train} />
        <TabButton id="parking" label="주차" active={activeTab === 'parking'} onClick={setActiveTab} icon={ParkingCircle} />
      </nav>
    </div>
  );
}
