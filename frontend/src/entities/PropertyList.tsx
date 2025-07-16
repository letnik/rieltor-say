import { Property } from './index';
import PropertyCard from './PropertyCard';

interface PropertyListProps {
  properties: Property[];
}

export default function PropertyList({ properties }: PropertyListProps) {
  console.log('PropertyList properties:', properties);
  return (
    <div className="flex flex-col gap-6">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
} 