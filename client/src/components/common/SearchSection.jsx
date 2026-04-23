import { useState } from 'react';
import { X, Search } from 'lucide-react';

export default function SearchSection({ showSearchInput, setShowSearchInput }) {
  return (
    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${showSearchInput ? 'max-h-[160px] opacity-100 mb-1' : 'max-h-0 opacity-0'}`}>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-[17px] font-bold text-gray-900">오늘은 무엇을 드시겠어요?</h3>
            <p className="text-[13px] text-gray-400 mt-0.5">검색 또는 카테고리를 선택해보세요</p>
          </div>
          <button
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0"
            onClick={() => setShowSearchInput(false)}
          >
            <X size={15} className="text-gray-500" strokeWidth={2.5} />
          </button>
        </div>
        <SearchInput />
      </div>
    </div>
  );
}

function SearchInput() {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <Search size={15} className="text-gray-400" strokeWidth={2} />
      </div>
      <input
        type="text"
        placeholder="식당, 음식 종류 또는 분위기로 검색"
        className="w-full bg-gray-50 border border-gray-100 py-3 pl-10 pr-4 rounded-xl text-[15px] outline-none focus:border-blue-400 focus:bg-white transition-all placeholder:text-gray-300"
      />
    </div>
  );
}
