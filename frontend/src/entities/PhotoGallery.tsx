'use client';

import { useState } from 'react';
import { PropertyMedia } from '../shared/types';

interface PhotoGalleryProps {
  images: PropertyMedia['images'];
}

export default function PhotoGallery({ images }: PhotoGalleryProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      handlePrevImage();
    } else if (e.key === 'ArrowRight') {
      handleNextImage();
    } else if (e.key === 'Escape') {
      setIsFullscreen(false);
    }
  };

  if (!images || images.length === 0) {
    return (
      <div className="bg-white rounded-[20px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
        <div className="aspect-[16/10] bg-[#F5F5F5] flex items-center justify-center">
          <div className="text-center text-[#9CA3AF]">
            <svg width="64" height="64" fill="none" viewBox="0 0 24 24" className="mx-auto mb-4">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
              <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="2"/>
              <path d="M21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <p className="text-[16px]">Фотографії відсутні</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Основна галерея */}
      <div className="bg-white rounded-[20px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
        {/* Велике зображення */}
        <div className="relative aspect-[16/10] group">
          <img
            src={images[currentImageIndex]?.url}
            alt={images[currentImageIndex]?.alt}
            className="w-full h-full object-cover"
          />
          
          {/* Кнопки навігації */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/70"
              >
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/70"
              >
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </>
          )}

          {/* Кнопка повноекранного режиму */}
          <button
            onClick={() => setIsFullscreen(true)}
            className="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/70"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M16 21h3a2 2 0 0 0 2-2v-3M8 21H5a2 2 0 0 0-2-2v-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Індикатор поточного зображення */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/50 text-white text-[14px] rounded-full">
              {currentImageIndex + 1} / {images.length}
            </div>
          )}
        </div>

        {/* Мініатюри */}
        {images.length > 1 && (
          <div className="p-4">
            <div className="flex gap-3 overflow-x-auto scrollbar-hide">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-16 rounded-[8px] overflow-hidden border-2 transition-all duration-200 ${
                    index === currentImageIndex
                      ? 'border-[#FF6B57] scale-105'
                      : 'border-transparent hover:border-[#FF6B57]/50'
                  }`}
                >
                  <img
                    src={image.thumbnail}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Повноекранний режим */}
      {isFullscreen && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          {/* Кнопка закриття */}
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 w-12 h-12 bg-white/20 text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Зображення */}
          <div className="relative max-w-[90vw] max-h-[90vh]">
            <img
              src={images[currentImageIndex]?.url}
              alt={images[currentImageIndex]?.alt}
              className="max-w-full max-h-full object-contain"
            />

            {/* Навігація в повноекранному режимі */}
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/20 text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
                    <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/20 text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
                    <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </>
            )}
          </div>

          {/* Індикатор та мініатюри в повноекранному режимі */}
          {images.length > 1 && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-white text-[16px]">
                  {currentImageIndex + 1} / {images.length}
                </span>
              </div>
              <div className="flex gap-2 max-w-[80vw] overflow-x-auto scrollbar-hide">
                {images.map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-12 rounded-[6px] overflow-hidden border-2 transition-all duration-200 ${
                      index === currentImageIndex
                        ? 'border-white scale-110'
                        : 'border-white/30 hover:border-white/70'
                    }`}
                  >
                    <img
                      src={image.thumbnail}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
} 