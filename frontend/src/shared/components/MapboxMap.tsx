import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Property } from '../../entities';

const LVIV_COORDS: [number, number] = [49.8397, 24.0297];

interface LeafletMapProps {
  properties: Property[];
}

export default function LeafletMap({ properties }: LeafletMapProps) {
  useEffect(() => {
    // Fix для іконок маркерів у Next.js
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: '/leaflet/marker-icon-2x.png',
      iconUrl: '/leaflet/marker-icon.png',
      shadowUrl: '/leaflet/marker-shadow.png',
    });
  }, []);

  return (
    <MapContainer
      center={LVIV_COORDS}
      zoom={12}
      style={{ height: '100%', width: '100%', zIndex: 1 }}
      zoomControl={true}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      
      {properties.map((property) => (
        <Marker
          key={property.id}
          position={[
            property.location.coordinates.lat,
            property.location.coordinates.lng,
          ]}
        >
          <Popup>
            <div className="p-2">
              <h3 className="font-semibold text-sm mb-1">{property.title}</h3>
              <p className="text-xs text-gray-600 mb-1">
                {property.location.district}
              </p>
              <p className="text-sm font-bold text-orange-600">
                {property.pricing.price.toLocaleString('uk-UA')} грн
              </p>
              <p className="text-xs text-gray-500">
                {property.features.rooms} кім. • {property.features.totalArea} м²
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
} 