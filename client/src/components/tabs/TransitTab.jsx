import { useState, useEffect } from 'react';

const getDestinations = () => JSON.parse(localStorage.getItem('destinations') || '[]');
const getBookmarks    = () => JSON.parse(localStorage.getItem('transitBookmarks') || '[]');

export default function TransitTab() {
  const [destinations] = useState(getDestinations);
  const [routes, setRoutes]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [nearbyStations, setNearbyStations] = useState([]); // 내 주변 대중교통 정류장

  useEffect(() => {
    if (destinations.length > 0) fetchRoutes();
    fetchNearbyStations(); // 페이지 로드 시 내 주변 대중교통 정보 가져오기
  }, []);

  // 즐겨찾기 목적지 경로 가져오기
  const fetchRoutes = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      // 실제 API 호출 로직 (기존과 동일)
      const results = await Promise.all(
        destinations.map(async (dest) => {
          const res  = await fetch(`/api/transit/route?startLat=${latitude}&startLng=${longitude}&endLat=${dest.lat}&endLng=${dest.lng}`);
          const data = await res.json();
          return { dest, data };
        })
      );
      setRoutes(results);
      setLoading(false);
    });
  };
  
  // 내 주변 대중교통 정류장 가져오기
  const fetchNearbyStations = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      try {
        const res = await fetch(`/api/transit/stations?lat=${latitude}&lng=${longitude}&radius=500`); // 500m 반경
        const data = await res.json();
        // ODsay API 응답 구조에 따라 파싱
        const stations = data.data?.result?.station || [];
        setNearbyStations(stations);
      } catch (error) {
        console.error("내 주변 정류장 불러오기 오류:", error);
      } finally {
        setLoading(false);
      }
    });
  };

  return (
    <div className="px-6 py-2 space-y-8"> 
      {/* 목적지 섹션 */}
      <section>
        <SectionHeader title="즐겨찾기 목적지" action="+ 추가" />
        {destinations.length === 0 ? (
          <EmptyCard
            emoji="📍"
            title="목적지를 등록해보세요"
            desc="집·회사 등 자주 가는 곳까지 소요 시간을 바로 확인할 수 있어요"
          />
        ) : (
          <div className="space-y-2">
            {routes.map((route, i) => {
              const time = route.data?.totalTime;
              return (
                <div key={i} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-card flex items-center gap-3"> {/* FoodTab 카드 스타일 적용 */}
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🏠</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[15px] text-gray-900">{route.dest.name}</p>
                    <p className="text-xs text-gray-400 truncate mt-0.5">{route.data?.summary || '경로 불러오는 중...'}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-lg font-extrabold text-primary leading-tight">{time ?? '--'}</p>
                    <p className="text-[10px] text-gray-400 font-medium">분</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 내 주변 대중교통 섹션 */}
      <section>
        <SectionHeader title="내 주변 대중교통" />
        {loading && nearbyStations.length === 0 ? (
          <div className="flex justify-center py-8">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : nearbyStations.length === 0 ? (
          <EmptyCard
            emoji=""
            title="주변 정류장이 없어요"
            desc="현재 위치 주변에 대중교통 정류장이 없습니다."
          />
        ) : (
          <div className="space-y-2">
            {nearbyStations.map((station, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-card flex items-center gap-3"> {/* FoodTab 카드 스타일 적용 */}
                <div className="w-11 h-11 rounded-2xl bg-gray-50 flex items-center justify-center flex-shrink-0">
                  {station.stationClass === '버스정류장' ? (
                    <BusIcon />
                  ) : station.stationClass === '지하철역' ? (
                    <SubwayIcon />
                  ) : (
                    <span className="text-xl">🚉</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[15px] text-gray-900">{station.stationName}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {station.stationClass}
                    {station.distance && ` · ${Math.round(station.distance)}m`}
                  </p>
                </div>
                {/* 추가 정보 (예: 도착 예정 시간)는 여기에 표시할 수 있습니다. */}
                {/* <span className="text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-full flex-shrink-0">
                  도착 정보
                </span> */}
              </div>
            ))}
          </div>
        )}
      </section>

      {loading && (
        <div className="flex justify-center py-8">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div> 
  );
}

function SectionHeader({ title, action }) {
  return (
    <div className="flex items-center justify-between mb-2.5">
      <h2 className="text-[15px] font-bold text-gray-900">{title}</h2>
      {action && (
        <button className="text-xs font-bold text-primary bg-primary-light px-2.5 py-1 rounded-full">
          {action}
        </button>
      )}
    </div>
  );
}

function BusIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="22" height="18" rx="2" ry="2"></rect>
      <line x1="6" y1="7" x2="6" y2="7"></line>
      <line x1="18" y1="7" x2="18" y2="7"></line>
      <line x1="1" y1="15" x2="23" y2="15"></line>
    </svg>
  );
}

function SubwayIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 10s-1.5-2-4-2-4 2-4 2"></path><path d="M7 14h10"></path><path d="M12 18V6"></path><path d="M17 14v4"></path><path d="M7 14v4"></path><path d="M22 10h-4"></path><path d="M2 10h4"></path><path d="M12 22a4 4 0 0 0 4-4v-4a4 4 0 0 0-4-4h0a4 4 0 0 0-4 4v4a4 4 0 0 0 4 4z"></path>
    </svg>
  );
}

function EmptyCard({ emoji, title, desc }) {
  return (
    <div className="bg-surface rounded-2xl p-5 border border-gray-200 shadow-card">
      <div className="flex items-start gap-3">
        <span className="text-2xl">{emoji}</span>
        <div>
          <p className="text-sm font-bold text-gray-900 mb-0.5">{title}</p>
          <p className="text-xs text-gray-400 leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  );
}
