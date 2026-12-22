import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, LayoutGrid, Maximize2 } from 'lucide-react';

export default function ImageGalleryModal({
  isOpen,
  onClose,
  images = [],
  initialIndex = 0,
  title = 'Property',
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [viewMode, setViewMode] = useState('single'); // 'single' | 'grid'
  const touchStartX = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      setViewMode('single');
    }
  }, [isOpen, initialIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (viewMode === 'single' && images.length > 1) {
        if (e.key === 'ArrowLeft') {
          setCurrentIndex((i) => (i === 0 ? images.length - 1 : i - 1));
        } else if (e.key === 'ArrowRight') {
          setCurrentIndex((i) => (i === images.length - 1 ? 0 : i + 1));
        }
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, viewMode, images.length, onClose]);

  const portalTarget =
    typeof document !== 'undefined'
      ? document.getElementById('app-modal-root') || document.body
      : null;
  const isInsideWrapper = portalTarget && portalTarget.id === 'app-modal-root';

  if (!isOpen || !images.length || !portalTarget) return null;

  const prev = (e) => {
    e?.stopPropagation();
    setCurrentIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const next = (e) => {
    e?.stopPropagation();
    setCurrentIndex((i) => (i === images.length - 1 ? 0 : i + 1));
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

  return createPortal(
    <div
      className={`${
        isInsideWrapper ? 'absolute' : 'fixed'
      } inset-0 z-50 bg-vc-canvas/95 backdrop-blur-md flex flex-col select-none`}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} gallery`}
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between px-4 py-3 bg-white/90 text-vc-primary border-b border-black/5 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0 pr-3">
          <p className="text-sm font-semibold truncate">{title}</p>
          <p className="text-xs text-vc-secondary">
            {viewMode === 'single'
              ? `${currentIndex + 1} of ${images.length} photos`
              : `All ${images.length} photos`}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {images.length > 1 && (
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'single' ? 'grid' : 'single'))}
              aria-label={viewMode === 'single' ? 'Show all photos grid' : 'Show single photo'}
              className="h-9 px-3 rounded-full bg-vc-subtle hover:bg-black/10 text-vc-primary text-xs font-medium flex items-center gap-1.5 transition"
            >
              {viewMode === 'single' ? (
                <>
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>All Photos</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Viewer</span>
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="w-9 h-9 rounded-full bg-vc-subtle hover:bg-black/10 text-vc-primary flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div
          className="flex-1 overflow-y-auto p-3 no-scrollbar"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="grid grid-cols-2 gap-2">
            {images.map((src, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setCurrentIndex(idx);
                  setViewMode('single');
                }}
                className={`relative aspect-[4/3] rounded-xl overflow-hidden bg-vc-subtle border-2 transition ${
                  idx === currentIndex
                    ? 'border-vc-orange'
                    : 'border-transparent hover:border-black/15'
                }`}
              >
                <img
                  src={src}
                  alt={`${title} photo ${idx + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-white/90 text-vc-primary text-[10px] font-medium shadow-sm">
                  {idx + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div
            className="flex-1 relative flex items-center justify-center px-3 py-4 overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[currentIndex]}
              alt={`${title} photo ${currentIndex + 1}`}
              className="max-h-full max-w-full object-contain rounded-xl shadow-card"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photo"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-vc-primary border border-black/5 flex items-center justify-center shadow-md transition active:scale-95"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photo"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-vc-primary border border-black/5 flex items-center justify-center shadow-md transition active:scale-95"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div
              className="px-3 py-2.5 bg-white/90 border-t border-black/5 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-start gap-2 overflow-x-auto no-scrollbar">
                {images.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition ${
                      idx === currentIndex
                        ? 'border-vc-orange opacity-100 scale-105'
                        : 'border-transparent opacity-60 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${title} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>,
    portalTarget
  );
}
