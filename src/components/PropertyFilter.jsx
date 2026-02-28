import Input from './ui/Input';
import Button from './ui/Button';

export default function PropertyFilter({ filters, onFilterChange, onReset }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-xl font-semibold mb-4">Filter Properties</h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Input
          label="Location"
          placeholder="Enter location"
          value={filters.location}
          onChange={(e) => onFilterChange('location', e.target.value)}
        />
        <Input
          label="Min Price"
          type="number"
          placeholder="Min price"
          value={filters.minPrice}
          onChange={(e) => onFilterChange('minPrice', e.target.value)}
        />
        <Input
          label="Max Price"
          type="number"
          placeholder="Max price"
          value={filters.maxPrice}
          onChange={(e) => onFilterChange('maxPrice', e.target.value)}
        />
        <Input
          label="Bedrooms"
          type="number"
          placeholder="Min bedrooms"
          value={filters.bedrooms}
          onChange={(e) => onFilterChange('bedrooms', e.target.value)}
        />
        <div className="flex items-end">
          <Button onClick={onReset} variant="secondary" className="w-full">
            Reset Filters
          </Button>
        </div>
      </div>
    </div>
  );
}