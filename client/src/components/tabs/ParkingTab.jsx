import { useState } from 'react';

const FILTERS = [
  { key: 'night',  label: '야간주차', icon: '🌙' },
  { key: 'day',    label: '일주차',   icon: '☀️' },
  { key: 'public', label: '공영만',   icon: '🏛️' },
];

export default function ParkingTab() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [filter, setFilter]   = useState({ night: false, day: false, public: false });

  const handleSearch = () => {
    setLoading(true);
    setSearched(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      const res  = await fetch(`/api/parking/search?lat=${latitude}&lng=${longitude}`);
      const data = await res.json();
      setResults(data.parkings || []);
      setLoading(false);
    });
  };

  const toggleFilter = (key) => setFilter((prev) => ({ ...prev, [key]: !prev[key] }));

  const filtered = results.filter((p) => {
    if (filter.night  && p.nightParkingYn !== 'Y') return false;
    if (filter.day    && p.dayTicketYn    !== 'Y') return false;
    if (filter.public && p.type           !== '공영') return false;
    return true;
  });

  return (
    <div className="pt-4 px-4 space-y-3">

      {/* 검색 버튼 */}
      <button
        onClick={handleSearch}
        disabled={loading}
        className="w-full bg-primary text-white py-4 rounded-2xl text-[15px] font-bold shadow-card active:opacity-90 transition-opacity flex items-center justify-center gap-2"
      >
        <PinIcon />
        내 주변 주차장 찾기
      </button>

      {/* 필터 chips */}
      {(searched || results.length > 0) && (
        <div className="flex gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => toggleFilter(f.key)}
              className={`flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                filter[f.key]
                  ? 'bg-primary text-white border-primary'
                  : 'bg-surface text-gray-600 border-gray-200 shadow-card'
              }`}
            >
              <span>{f.icon}</span>
              {f.label}
            </button>
          ))}
        </div>
      )}

      {/* 로딩 */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <div className="w-7 h-7 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-400">주변 주차장 검색 중...</p>
        </div>
      )}

      {/* 결과 */}
      {!loading && filtered.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold text-gray-900">🅿️ 주변 주차장</p>
            <p className="text-xs text-gray-400">{filtered.length}곳</p>
          </div>
          {filtered.map((p, i) => (
            <ParkingCard key={i} p={p} />
          ))}
        </div>
      )}

      {/* 빈 상태 */}
      {!loading && !searched && (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <span className="text-5xl">🅿️</span>
          <div className="text-center">
            <p className="text-[15px] font-bold text-gray-900 mb-1">주차 걱정 없이</p>
            <p className="text-sm text-gray-400">위 버튼으로 내 주변 주차장을 찾아보세요</p>
          </div>
        </div>
      )}

      {!loading && searched && filtered.length === 0 && results.length > 0 && (
        <div className="text-center py-8">
          <p className="text-sm text-gray-400">필터 조건에 맞는 주차장이 없어요</p>
        </div>
      )}
    </div>
  );
}

function ParkingCard({ p }) {
  return (
    <div className="bg-surface rounded-2xl p-4 border border-gray-200 shadow-card flex gap-3">
      <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
        <span className="text-2xl">🅿️</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-0.5">
          <h3 className="font-bold text-[15px] text-gray-900 truncate leading-tight">{p.name}</h3>
          <span className="text-[11px] bg-gray-100 text-gray-500 font-semibold px-2 py-0.5 rounded-full flex-shrink-0">
            {p.type}
          </span>
        </div>
        <p className="text-xs text-gray-400 truncate mb-2.5">{p.address}</p>
        <div className="flex flex-wrap gap-1.5 mb-2.5">
          {p.basicFee && <Tag text={p.basicFee} color="gray" />}
          {p.nightParkingYn === 'Y' && <Tag text="야간주차" color="blue" />}
          {p.dayTicketYn    === 'Y' && <Tag text="일주차"  color="green" />}
        </div>
        <a
          href={p.moduUrl}
          target="_blank"
          rel="noreferrer"
          className="text-xs bg-primary-light text-primary font-semibold px-3 py-1.5 rounded-lg inline-block"
        >
          모두의주차장 →
        </a>
      </div>
    </div>
  );
}

function Tag({ text, color }) {
  const s = {
    gray:  'bg-gray-100 text-gray-500',
    blue:  'bg-blue-50 text-blue-500',
    green: 'bg-green-50 text-green-600',
  };
  return <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${s[color]}`}>{text}</span>;
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>
  );
}
