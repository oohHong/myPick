import { useMemo, useState, useRef } from 'react';
import { ChevronRight, Search, X } from 'lucide-react';

const CATEGORIES = [
  {
    id: 'korean',
    label: '한식',
    desc: '오늘은 든든한 집밥',
    images: [
      'https://images.unsplash.com/photo-1744444204256-9678abf3209d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1718777791262-c66d11baaa3b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1689832832008-2d816ba73aec?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'chinese',
    label: '중식',
    desc: '향신의 매력 한 접시',
    images: [
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'japanese',
    label: '일식',
    desc: '깔끔하고 섬세한 한 끼',
    images: [
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'western',
    label: '양식',
    desc: '기분 좋은 클래식 메뉴',
    images: [
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521389508051-d7ffb5dc8f70?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'cafe',
    label: '카페',
    desc: '달콤한 휴식 한 잔',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'pub',
    label: '주점',
    desc: '하루 마무리 한 잔',
    images: [
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=1200&q=80',
    ],
  },
];

const BANNER_IMAGES = CATEGORIES.flatMap((c) => c.images);

function pickRandomIndex(length, excludedIndex = -1) {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  while (next === excludedIndex) next = Math.floor(Math.random() * length);
  return next;
}

const QUICK_CHIPS = ['한식', '중식', '일식', '양식', '카페', '주점'];

export default function FoodTab({ greeting }) {
  const [query, setQuery]           = useState('');
  const [activeChip, setActiveChip] = useState(null);
  const [bannerLoaded, setBannerLoaded]   = useState(false);
  const inputRef = useRef(null);
  const [bannerImageIndex, setBannerImageIndex] = useState(() => pickRandomIndex(BANNER_IMAGES.length));
  const [bannerErrorCount, setBannerErrorCount] = useState(0);
  const [categoryImageIndexes, setCategoryImageIndexes] = useState(() =>
    Object.fromEntries(CATEGORIES.map((c) => [c.id, pickRandomIndex(c.images.length)]))
  );
  const [categoryErrorCounts, setCategoryErrorCounts] = useState(() =>
    Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]))
  );

  const categoryImages = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c.id, c.images[categoryImageIndexes[c.id] ?? 0]])),
    [categoryImageIndexes]
  );

  const bannerImage = BANNER_IMAGES[bannerImageIndex] ?? BANNER_IMAGES[0];
  const isBannerAvailable = bannerErrorCount < BANNER_IMAGES.length;

  function handleBannerError() {
    setBannerErrorCount((n) => n + 1);
    setBannerImageIndex((i) => pickRandomIndex(BANNER_IMAGES.length, i));
  }

  function rotateCategoryImage(id, count) {
    setCategoryImageIndexes((prev) => ({ ...prev, [id]: pickRandomIndex(count, prev[id] ?? 0) }));
  }

  function handleCategoryImageError(id, count) {
    setCategoryErrorCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    rotateCategoryImage(id, count);
  }

  return (
    <div className="px-5 pt-1 pb-4 space-y-4">

      {/* 인사말 */}
      <div>
        <h1 className="text-[24px] font-black text-[#1F2937] tracking-tight leading-tight">
          {greeting.text}
        </h1>
        <p className="text-[13px] text-gray-400 mt-0.5">{greeting.sub}</p>
      </div>

      {/* 검색바 */}
      <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-4 py-3.5 shadow-sm">
        <Search size={16} strokeWidth={2} className="text-gray-400 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="식당, 음식 종류로 검색"
          className="flex-1 text-[15px] text-gray-800 placeholder:text-gray-400 bg-transparent outline-none"
        />
        {query && (
          <button onClick={() => { setQuery(''); inputRef.current?.focus(); }} className="shrink-0">
            <X size={15} className="text-gray-400" />
          </button>
        )}
      </div>

      {/* 퀵 카테고리 칩 */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            onClick={() => setActiveChip(activeChip === chip ? null : chip)}
            className={`shrink-0 px-4 py-2 rounded-full text-[13px] font-semibold border transition-all ${
              activeChip === chip
                ? 'bg-[#1F2937] text-white border-[#1F2937]'
                : 'bg-white text-gray-600 border-gray-200 shadow-sm'
            }`}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* 추천 배너 */}
      <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl shadow-lg shadow-black/10">
        {!bannerLoaded && <div className="absolute inset-0 skeleton" />}
        {isBannerAvailable ? (
          <img
            src={bannerImage}
            className={`h-full w-full object-cover transition-opacity duration-300 ${bannerLoaded ? 'opacity-100' : 'opacity-0'}`}
            alt="추천 음식 배너"
            onLoad={() => setBannerLoaded(true)}
            onError={handleBannerError}
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-orange-300 via-amber-400 to-rose-400" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 p-5">
          <p className="text-[11px] font-semibold text-white/60 tracking-widest uppercase mb-1">Recommendation</p>
          <h2 className="text-[22px] font-black leading-tight text-white">
            오늘 추천하는<br />맛집은?
          </h2>
        </div>
      </div>

      {/* 카테고리 */}
      <section>
        <SectionHeader title="카테고리" />
        <div className="grid grid-cols-2 gap-3">
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              imageSrc={categoryImages[category.id]}
              errorCount={categoryErrorCounts[category.id] ?? 0}
              onError={() => handleCategoryImageError(category.id, category.images.length)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

function CategoryCard({ category, imageSrc, errorCount, onError }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <button
      className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-md shadow-black/10 transition-all duration-200 active:scale-[0.97]"
      type="button"
    >
      {!loaded && <div className="absolute inset-0 skeleton" />}
      {errorCount < category.images.length ? (
        <img
          src={imageSrc}
          alt={category.label}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={onError}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-orange-300 via-amber-400 to-rose-400" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <div className="absolute bottom-0 left-0 p-4 text-left">
        <p className="text-[11px] font-medium text-white/60 mb-0.5">{category.desc}</p>
        <p className="text-[17px] font-bold text-white leading-tight">{category.label}</p>
      </div>
    </button>
  );
}

function SectionHeader({ title, action }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-[17px] font-bold text-[#1F2937] tracking-tight">{title}</h2>
      {action && (
        <button className="flex items-center gap-0.5 text-[13px] font-semibold text-gray-400">
          {action} <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}
