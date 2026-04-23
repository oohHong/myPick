import { useMemo, useState } from 'react';
import SearchSection from '../common/SearchSection';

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

const BANNER_IMAGES = CATEGORIES.flatMap((category) => category.images);

function pickRandomIndex(length, excludedIndex = -1) {
  if (length <= 1) {
    return 0;
  }

  let nextIndex = Math.floor(Math.random() * length);

  while (nextIndex === excludedIndex) {
    nextIndex = Math.floor(Math.random() * length);
  }

  return nextIndex;
}

export default function FoodTab({ showSearchInput, setShowSearchInput }) {
  const [bannerImageIndex, setBannerImageIndex] = useState(() => pickRandomIndex(BANNER_IMAGES.length));
  const [bannerErrorCount, setBannerErrorCount] = useState(0);
  const [categoryImageIndexes, setCategoryImageIndexes] = useState(() =>
    Object.fromEntries(
      CATEGORIES.map((category) => [category.id, pickRandomIndex(category.images.length)])
    )
  );
  const [categoryErrorCounts, setCategoryErrorCounts] = useState(() =>
    Object.fromEntries(CATEGORIES.map((category) => [category.id, 0]))
  );

  const categoryImages = useMemo(
    () =>
      Object.fromEntries(
        CATEGORIES.map((category) => [category.id, category.images[categoryImageIndexes[category.id] ?? 0]])
      ),
    [categoryImageIndexes]
  );

  const bannerImage = BANNER_IMAGES[bannerImageIndex] ?? BANNER_IMAGES[0];
  const isBannerAvailable = bannerErrorCount < BANNER_IMAGES.length;

  function handleBannerError() {
    setBannerErrorCount((count) => count + 1);
    setBannerImageIndex((currentIndex) => pickRandomIndex(BANNER_IMAGES.length, currentIndex));
  }

  function rotateCategoryImage(categoryId, imageCount) {
    setCategoryImageIndexes((currentIndexes) => {
      const currentIndex = currentIndexes[categoryId] ?? 0;
      const nextIndex = pickRandomIndex(imageCount, currentIndex);

      return {
        ...currentIndexes,
        [categoryId]: nextIndex,
      };
    });
  }

  function handleCategoryImageError(categoryId, imageCount) {
    setCategoryErrorCounts((currentCounts) => ({
      ...currentCounts,
      [categoryId]: (currentCounts[categoryId] ?? 0) + 1,
    }));

    rotateCategoryImage(categoryId, imageCount);
  }

  return (
    <div className="px-6 py-2 space-y-8">
      <SearchSection showSearchInput={showSearchInput} setShowSearchInput={setShowSearchInput} />

      <section className="relative w-full aspect-[16/9] overflow-hidden rounded-[24px] shadow-sm">
        {isBannerAvailable ? (
          <img
            src={bannerImage}
            className="h-full w-full object-cover"
            alt="추천 음식 배너"
            onError={handleBannerError}
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-orange-300 via-amber-400 to-rose-400" />
        )}
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-6">
          <p className="mb-1 text-xs font-bold text-white/80">Recommendation</p>
          <h2 className="text-2xl font-black leading-tight text-white">
            오늘 추천하는
            <br />
            맛집은?
          </h2>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            className="group relative aspect-[4/5] w-full overflow-hidden rounded-[24px] shadow-sm transition-all active:scale-[0.97]"
            type="button"
          >
            {(categoryErrorCounts[category.id] ?? 0) < category.images.length ? (
              <img
                src={categoryImages[category.id]}
                alt={category.label}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                onError={() => handleCategoryImageError(category.id, category.images.length)}
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-orange-300 via-amber-400 to-rose-400" />
            )}
            <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40" />
            <div className="absolute inset-0 flex flex-col justify-end p-5 text-left">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-tighter text-white/80">
                {category.desc}
              </p>
              <p className="text-[19px] font-bold tracking-tight text-white">{category.label}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
