import { useState, useEffect } from 'react';

export default function useLocation() {
  const [location, setLocation] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | loading | ready | gps-only | denied | unavailable

  useEffect(() => {
    if (!navigator.geolocation) {
      setStatus('unavailable');
      return;
    }

    setStatus('loading');

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const lat = coords.latitude;
        const lon = coords.longitude;
        console.log('[Location] GPS 성공:', lat, lon);
        try {
          const res = await fetch(`/api/geocode?lat=${lat}&lon=${lon}`);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          console.log('[Location] API 응답:', data);

          const district     = data.city || data.principalSubdivision || '';
          const neighborhood = data.locality || '';

          if (!district && !neighborhood) throw new Error('빈 응답');

          setLocation({ lat, lon, district, neighborhood });
          setStatus('ready');
        } catch (err) {
          console.error('[Location] API 실패:', err.message);
          setLocation({ lat, lon, district: '', neighborhood: '' });
          setStatus('gps-only');
        }
      },
      (err) => {
        console.error('[Location] GPS 실패 code:', err.code, err.message);
        setStatus(err.code === 1 ? 'denied' : 'unavailable');
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  }, []);

  return { location, status };
}
