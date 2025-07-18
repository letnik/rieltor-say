'use client';

import { useState, useEffect } from 'react';
import { PropertyMedia } from '../shared/types';

interface PhotoGalleryProps {
  images: PropertyMedia['images'];
  showTabs?: boolean;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export default function PhotoGallery({
  images,
  showTabs = false,
  activeTab = 'photos',
  onTabChange,
}: PhotoGalleryProps) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Показуємо лише перші 4 фото в сітці
  const gridImages = images?.slice(0, 4) || [];
  const remainingCount = Math.max(0, (images?.length || 0) - 4);

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
    setIsPopupOpen(true);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!isPopupOpen) return;

    if (e.key === 'ArrowLeft') {
      handlePrevImage();
    } else if (e.key === 'ArrowRight') {
      handleNextImage();
    } else if (e.key === 'Escape') {
      setIsPopupOpen(false);
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPopupOpen]);

  if (!images || images.length === 0) {
    return (
      <div className="h-full bg-gray-100 flex items-center justify-center relative">
        {/* Tab buttons overlay */}
        {showTabs && (
          <div className="absolute top-4 right-4 z-10 flex bg-white/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden">
            <button
              onClick={() => onTabChange?.('photos')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'photos'
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Фото (0)
            </button>
            <button
              onClick={() => onTabChange?.('map')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'map' ? 'bg-orange-500 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Карта
            </button>
          </div>
        )}

        <div className="text-center text-gray-500">
          <svg width="64" height="64" fill="none" viewBox="0 0 24 24" className="mx-auto mb-4">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
            <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="2" />
            <path
              d="M21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          <p className="text-lg">Фотографії відсутні</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Photo Grid */}
      <div className="h-full flex flex-col gap-1 relative">
        {/* Tab buttons overlay */}
        {showTabs && (
          <div className="absolute top-4 right-4 z-10 flex bg-white/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden">
            <button
              onClick={() => onTabChange?.('photos')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'photos'
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Фото ({images.length})
            </button>
            <button
              onClick={() => onTabChange?.('map')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'map' ? 'bg-orange-500 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Карта
            </button>
          </div>
        )}

        {/* Large photo (top half) */}
        {gridImages[0] && (
          <div className="h-1/2 w-full">
            <div
              className="h-full w-full cursor-pointer group relative overflow-hidden"
              onClick={() => handleImageClick(0)}
            >
              <img
                src={gridImages[0].url}
                alt={gridImages[0].alt || 'Property photo'}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
          </div>
        )}

        {/* Bottom half - split into left and right */}
        <div className="h-1/2 flex gap-1">
          {/* Left side - single photo */}
          {gridImages[1] && (
            <div className="w-1/2 h-full">
              <div
                className="h-full w-full cursor-pointer group relative overflow-hidden"
                onClick={() => handleImageClick(1)}
              >
                <img
                  src={gridImages[1].url}
                  alt={gridImages[1].alt || 'Property photo'}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
            </div>
          )}

          {/* Right side - two photos stacked */}
          <div className="w-1/2 flex flex-col gap-1">
            {/* Top right photo */}
            {gridImages[2] && (
              <div className="flex-1 h-full">
                <div
                  className="h-full w-full cursor-pointer group relative overflow-hidden"
                  onClick={() => handleImageClick(2)}
                >
                  <img
                    src={gridImages[2].url}
                    alt={gridImages[2].alt || 'Property photo'}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
              </div>
            )}

            {/* Bottom right photo */}
            {gridImages[3] && (
              <div className="flex-1 h-full">
                <div
                  className="h-full w-full cursor-pointer group relative overflow-hidden"
                  onClick={() => handleImageClick(3)}
                >
                  <img
                    src={gridImages[3].url}
                    alt={gridImages[3].alt || 'Property photo'}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

                  {/* Show remaining count on last image */}
                  {remainingCount > 0 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white text-xl font-semibold">+{remainingCount}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Popup Gallery */}
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          {/* Close button */}
          <button
            onClick={() => setIsPopupOpen(false)}
            className="absolute top-4 right-4 w-12 h-12 bg-white/20 text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-colors z-10"
          >
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Navigation buttons */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-colors z-10"
              >
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M15 18l-6-6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-colors z-10"
              >
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M9 18l6-6-6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </>
          )}

          {/* Current image */}
          <div className="max-w-[90vw] max-h-[90vh] relative">
            <img
              src={images[currentImageIndex]?.url}
              alt={images[currentImageIndex]?.alt || 'Property photo'}
              className="max-w-full max-h-full object-contain"
            />
          </div>

          {/* Image counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-white/20 text-white rounded-full text-sm">
            {currentImageIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
