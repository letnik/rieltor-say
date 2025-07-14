import SearchForm from '../../features/search/SearchForm';
import PropertyList from '../../entities/PropertyList';
import { mockProperties } from '../../entities/mockProperties';

export default function SearchResultsPage() {
  return (
    <div className="flex-1 w-full h-screen pl-0 md:pl-[40px] flex flex-row">
      <div className="w-1/2 max-w-none pr-4 flex flex-col overflow-y-auto h-screen">
        <SearchForm />
        <PropertyList properties={mockProperties} />
      </div>
      <div className="w-1/2 bg-gray-100 flex items-center justify-center h-screen overflow-hidden">
        {/* Карта (заглушка) */}
        <div className="w-full h-full flex items-center justify-center text-gray-400 text-xl">
          Карта буде тут
        </div>
      </div>
    </div>
  );
} 