import { useState, useEffect } from 'react';
import { MapPin, Home, Bus, TrainFront, Plus, Clock, Navigation } from 'lucide-react';

const getDestinations = () => JSON.parse(localStorage.getItem('destinations') || '[]');

export default function TransitTab() {
  const [destinations] = useState(getDestinations);
  const [routes, setRoutes]           = useState([]);
  const [loading, setLoading]         = useState(false);
  const [nearbyStations, setNearbyStations] = useState([]);

  useEffect(() => {
    if (destinations.length > 0) fetchRoutes();
    fetchNearbyStations();
  }, []);

  const fetchRoutes = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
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

  const fetchNearbyStations = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      try {
        const res  = await fetch(`/api/transit/stations?lat=${latitude}&lng=${longitude}&radius=500`);
        const data = await res.json();
        setNearbyStations(data.data?.result?.station || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    });
  };

  return (
    <div className="px-5 pt-3 pb-4 space-y-6">

      {/* 즐겨찾기 목적지 */}
      <section>
        <SectionHeader title="즐겨찾기 목적지" action={<AddButton />} />
        {destinations.length === 0 ? (
          <EmptyState
            icon={<Navigation size={24} className="text-blue-400" />}
            iconBg="bg-blue-50"
            title="목적지를 등록해보세요"
            desc="집·회사 등 자주 가는 곳까지 소요 시간을 바로 확인할 수 있어요"
          />
        ) : (
          <div className="space-y-2">
            {routes.map((route, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                  <Home size={18} className="text-blue-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-bold text-gray-900 truncate">{route.dest.name}</p>
                  <p className="text-[12px] text-gray-400 truncate mt-0.5">{route.data?.summary || '경로 불러오는 중...'}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[20px] font-extrabold text-blue-500 leading-tight">{route.data?.totalTime ?? '--'}</p>
                  <p className="text-[11px] text-gray-400 font-medium">분</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 내 주변 대중교통 */}
      <section>
        <SectionHeader title="내 주변 대중교통" />
        {loading && nearbyStations.length === 0 ? (
          <div className="flex justify-center py-10">
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : nearbyStations.length === 0 ? (
          <EmptyState
            icon={<MapPin size={24} className="text-gray-400" />}
            iconBg="bg-gray-100"
            title="주변 정류장이 없어요"
            desc="현재 위치 주변에 대중교통 정류장이 없습니다"
          />
        ) : (
          <div className="space-y-2">
            {nearbyStations.map((station, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                  {station.stationClass === '버스정류장'
                    ? <Bus size={18} className="text-blue-500" />
                    : <TrainFront size={18} className="text-blue-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-bold text-gray-900 truncate">{station.stationName}</p>
                  <p className="text-[12px] text-gray-400 mt-0.5">
                    {station.stationClass}
                    {station.distance && ` · ${Math.round(station.distance)}m`}
                  </p>
                </div>
                <div className="shrink-0 w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">
                  <Clock size={14} className="text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function SectionHeader({ title, action }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-[17px] font-bold text-[#1F2937] tracking-tight">{title}</h2>
      {action}
    </div>
  );
}

function AddButton() {
  return (
    <button className="flex items-center gap-1 text-[13px] font-semibold text-blue-500 bg-blue-50 px-3 py-1.5 rounded-full">
      <Plus size={13} strokeWidth={2.5} />
      추가
    </button>
  );
}

function EmptyState({ icon, iconBg, title, desc }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center gap-3">
      <div className={`w-14 h-14 rounded-2xl ${iconBg} flex items-center justify-center`}>
        {icon}
      </div>
      <div>
        <p className="text-[15px] font-bold text-gray-800 mb-1">{title}</p>
        <p className="text-[13px] text-gray-400 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
