import { useState } from 'react';
import PropertyCard from '../components/PropertyCard';
import PropertyFilter from '../components/PropertyFilter';
import { properties } from '../data/properties';
import { useFilter } from '../hooks/useFilter';

export default function Properties() {
  const { filters, setFilter, resetFilters, filteredData } = useFilter(properties);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Available Properties</h1>
      <PropertyFilter 
        filters={filters}
        onFilterChange={setFilter}
        onReset={resetFilters}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredData.map(property => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
      {filteredData.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No properties found matching your criteria.</p>
      )}
    </div>
  );
}