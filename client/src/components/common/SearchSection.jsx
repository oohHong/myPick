import React, { useState } from 'react';
import SearchIcon from './SearchIcon';

export default function SearchSection({ showSearchInput, setShowSearchInput }) {
  return (
    <div className={`relative z-40 bg-white shadow-md overflow-hidden transition-all duration-300 ease-in-out ${showSearchInput ? 'max-h-[180px] opacity-100' : 'max-h-0 opacity-0'}`}>
      <div className="px-6 py-4 flex flex-col items-center space-y-4">
        {/* 닫기 버튼 */}
        <button
          className="absolute top-4 right-6 p-2 text-gray-500 hover:text-gray-700"
          onClick={() => setShowSearchInput(false)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        {/* 검색창 위에 있던 문구들 */}
        <div className="text-center">
          <h3 className="text-[17px] font-bold text-gray-900 mb-1">오늘은 무엇을 드시겠어요?</h3>
          <p className="text-[13px] text-gray-400 font-medium">(검색 또는 카테고리 선택)</p>
        </div>
        {/* 실제 검색 입력 필드 */}
        <SearchInput />
      </div>
    </div>
  );
}

// 검색 입력 필드 컴포넌트
function SearchInput() {
  return (
    <div className="w-full relative">
      <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
        <SearchIcon size={18} strokeColor="#ADB5BD" /> {/* 작은 돋보기 아이콘 */}
      </div>
      <input
        type="text"
        placeholder="식당, 음식 종류 또는 분위기로 검색"
        className="w-full bg-white border border-gray-100 py-4 pl-12 pr-6 rounded-full text-[14px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] outline-none focus:border-blue-500/50 transition-all placeholder:text-gray-300"
      />
    </div>
  );
}