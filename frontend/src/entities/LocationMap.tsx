'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';

// Fix для іконок маркерів в Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface LocationMapProps {
  coordinates: {
    lat: number;
    lng: number;
  };
  address: string;
  title: string;
}

export default function LocationMap({ coordinates, address, title }: LocationMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Створюємо карту тільки якщо вона ще не створена
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView(
        [coordinates.lat, coordinates.lng],
        16,
      );

      // Додаємо шар OpenStreetMap
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);

      // Створюємо кастомну іконку для маркера
      const customIcon = L.icon({
        iconUrl:
          'data:image/svg+xml;base64,' +
          btoa(`
          <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 0C7.16344 0 0 7.16344 0 16C0 28 16 40 16 40C16 40 32 28 32 16C32 7.16344 24.8366 0 16 0Z" fill="#FF6B57"/>
            <circle cx="16" cy="16" r="8" fill="white"/>
          </svg>
        `),
        iconSize: [32, 40],
        iconAnchor: [16, 40],
        popupAnchor: [0, -40],
      });

      // Додаємо маркер
      const marker = L.marker([coordinates.lat, coordinates.lng], { icon: customIcon }).addTo(
        mapInstanceRef.current,
      );

      // Додаємо popup з інформацією
      const popupContent = `
        <div class="max-w-xs">
          <div class="font-semibold text-[14px] mb-1">${title}</div>
          <div class="text-[12px] text-gray-600">${address}</div>
        </div>
      `;

      marker
        .bindPopup(popupContent, {
          maxWidth: 300,
        })
        .openPopup();
    }

    // Cleanup функція
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [coordinates, address, title]);

  return (
    <div className="h-full bg-white overflow-hidden flex flex-col">
      <div className="p-4 border-b border-[#F1F5F9] flex-shrink-0">
        <h3 className="text-[20px] font-semibold text-[#222] mb-2">Розташування</h3>
        <div className="flex items-center gap-2 text-[#9CA3AF]">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path
              d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span className="text-[14px]">{address}</span>
        </div>
      </div>

      <div ref={mapRef} className="flex-1 w-full relative" />

      <div className="p-4 bg-[#F8FAFC] text-center flex-shrink-0">
        <button
          onClick={() => {
            window.open(
              `https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`,
              '_blank',
            );
          }}
          className="text-[#FF6B57] hover:text-[#ff3b1f] transition-colors text-[14px] font-medium"
        >
          Відкрити в Google Maps
        </button>
      </div>
    </div>
  );
}
