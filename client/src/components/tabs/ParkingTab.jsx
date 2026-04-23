import { useState } from 'react';
import { ParkingCircle, Moon, Sun, Building2, Navigation, ExternalLink } from 'lucide-react';

const FILTERS = [
  { key: 'night',  label: '야간주차', icon: Moon },
  { key: 'day',    label: '일주차',   icon: Sun },
  { key: 'public', label: '공영만',   icon: Building2 },
];

export default function ParkingTab() {
  const [results, setResults]   = useState([]);
  const [loading, setLoading]   = useState(false);
  const [searched, setSearched] = useState(false);
  const [filter, setFilter]     = useState({ night: false, day: false, public: false });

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
    <div className="px-5 pt-3 pb-4 space-y-4">

      {/* 검색 버튼 */}
      <button
        onClick={handleSearch}
        disabled={loading}
        className="w-full bg-[#1F2937] text-white py-4 rounded-2xl text-[15px] font-bold shadow-md active:opacity-90 transition-opacity flex items-center justify-center gap-2"
      >
        <Navigation size={16} strokeWidth={2.5} />
        내 주변 주차장 찾기
      </button>

      {/* 필터 칩 */}
      {(searched || results.length > 0) && (
        <div className="flex gap-2">
          {FILTERS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => toggleFilter(key)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-semibold border transition-all ${
                filter[key]
                  ? 'bg-[#1F2937] text-white border-[#1F2937]'
                  : 'bg-white text-gray-600 border-gray-200 shadow-sm'
              }`}
            >
              <Icon size={13} strokeWidth={2} />
              {label}
            </button>
          ))}
        </div>
      )}

      {/* 로딩 */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <div className="w-6 h-6 border-2 border-[#1F2937] border-t-transparent rounded-full animate-spin" />
          <p className="text-[13px] text-gray-400">주변 주차장 검색 중...</p>
        </div>
      )}

      {/* 결과 */}
      {!loading && filtered.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[17px] font-bold text-[#1F2937] tracking-tight">주변 주차장</h2>
            <span className="text-[13px] font-semibold text-gray-400">{filtered.length}곳</span>
          </div>
          <div className="space-y-2">
            {filtered.map((p, i) => <ParkingCard key={i} p={p} />)}
          </div>
        </section>
      )}

      {/* 빈 상태 */}
      {!loading && !searched && (
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center gap-4 mt-4">
          <div className="w-16 h-16 rounded-3xl bg-blue-50 flex items-center justify-center">
            <ParkingCircle size={32} className="text-blue-400" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-[17px] font-bold text-gray-800 mb-1.5">주차 걱정 없이</p>
            <p className="text-[13px] text-gray-400 leading-relaxed">위 버튼으로 내 주변 주차장을<br />빠르게 찾아보세요</p>
          </div>
        </div>
      )}

      {!loading && searched && filtered.length === 0 && results.length > 0 && (
        <div className="text-center py-10">
          <p className="text-[13px] text-gray-400">필터 조건에 맞는 주차장이 없어요</p>
        </div>
      )}
    </div>
  );
}

function ParkingCard({ p }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-3">
      <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
        <ParkingCircle size={22} className="text-blue-500" strokeWidth={1.8} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-0.5">
          <h3 className="text-[15px] font-bold text-gray-900 truncate leading-tight">{p.name}</h3>
          <span className="text-[11px] bg-gray-100 text-gray-500 font-semibold px-2 py-0.5 rounded-full shrink-0">
            {p.type}
          </span>
        </div>
        <p className="text-[12px] text-gray-400 truncate mb-2.5">{p.address}</p>
        <div className="flex flex-wrap gap-1.5 mb-2.5">
          {p.basicFee        && <Tag text={p.basicFee}  color="gray"  />}
          {p.nightParkingYn === 'Y' && <Tag text="야간주차" color="blue"  />}
          {p.dayTicketYn    === 'Y' && <Tag text="일주차"   color="green" />}
        </div>
        <a
          href={p.moduUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-[12px] font-semibold text-blue-500 bg-blue-50 px-3 py-1.5 rounded-lg"
        >
          모두의주차장
          <ExternalLink size={11} strokeWidth={2.5} />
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
