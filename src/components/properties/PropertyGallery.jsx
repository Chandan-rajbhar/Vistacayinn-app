import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Images } from 'lucide-react';
import ImageGalleryModal from './ImageGalleryModal';

export default function PropertyGallery({
  images = [],
  title = 'Property',
  heightClass = 'h-64',
  dotsBottomClass = 'bottom-3',
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const touchStartX = useRef(null);

  if (!images.length) return null;

  const prev = (e) => {
    e?.stopPropagation();
    setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };
  const next = (e) => {
    e?.stopPropagation();
    setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  return (
    <>
      <div
        className={`relative w-full ${heightClass} bg-vc-subtle overflow-hidden select-none`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <img
          src={images[activeIndex]}
          alt={`${title} photo ${activeIndex + 1}`}
          onClick={() => setIsModalOpen(true)}
          className="w-full h-full object-cover transition-opacity duration-200 cursor-pointer"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsModalOpen(true);
          }}
          aria-label="Open photo gallery"
          className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/55 hover:bg-black/75 text-white text-[11px] font-medium backdrop-blur-sm flex items-center gap-1.5 shadow-sm active:scale-95 transition"
        >
          <Images className="w-3.5 h-3.5" />
          <span>
            {activeIndex + 1}/{images.length}
          </span>
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white flex items-center justify-center text-vc-primary shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white flex items-center justify-center text-vc-primary shadow-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div
              className={`absolute ${dotsBottomClass} left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/35 backdrop-blur-sm`}
            >
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(idx);
                  }}
                  aria-label={`Go to photo ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/60'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <ImageGalleryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        images={images}
        initialIndex={activeIndex}
        title={title}
      />
    </>
  );
}
