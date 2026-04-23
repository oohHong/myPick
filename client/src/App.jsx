import { useState } from 'react';
import FoodTab from './components/tabs/FoodTab.jsx';
import TransitTab from './components/tabs/TransitTab.jsx';
import ParkingTab from './components/tabs/ParkingTab.jsx';
import TabButton from './components/common/TabButton.jsx';
import PlaceholderTab from './components/common/PlaceholderTab.jsx';
import SearchIcon from './components/common/SearchIcon.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('food');
  const [showSearchInput, setShowSearchInput] = useState(false); // 검색창 가시성 상태를 App.jsx에서 관리

  return (
    <div className="flex flex-col min-h-dvh bg-white font-['Pretendard'] max-w-[430px] mx-auto shadow-2xl relative">
      <header className="sticky top-0 z-50 bg-white px-6 py-5 flex items-center justify-between">
        <h1 className="text-[22px] font-bold tracking-[-0.05em] text-[#1F2937] select-none">
          MyPick
        </h1>
        {activeTab === 'food' && <button className="p-1" onClick={() => setShowSearchInput(!showSearchInput)}><SearchIcon size={22} /></button>} {/* 맛집 탭일 때만 검색 아이콘 렌더링 및 클릭 이벤트 추가 */}
      </header>

      <main className="flex-1 overflow-y-auto pb-24 no-scrollbar">
        {activeTab === 'food' ? <FoodTab showSearchInput={showSearchInput} setShowSearchInput={setShowSearchInput} /> :
         activeTab === 'transit' ? <TransitTab /> : // TransitTab 렌더링 추가
         activeTab === 'parking' ? <ParkingTab /> : // ParkingTab 렌더링 추가
         <PlaceholderTab label={activeTab} />}
      </main>

      {/* 하단 네비게이션 */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-gray-50 px-8 pb-3 pt-3 flex justify-between items-center">
        <TabButton id="food" label="맛집" active={activeTab === 'food'} onClick={setActiveTab} icon="🍽️" />
        <TabButton id="transit" label="교통" active={activeTab === 'transit'} onClick={setActiveTab} icon="🚌" />
        <TabButton id="parking" label="주차" active={activeTab === 'parking'} onClick={setActiveTab} icon="🅿️" />
      </nav>
    </div>
  ); 
}