import { useState, useMemo } from 'react';

export function useFilter(data) {
  const [filters, setFilters] = useState({
    location: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    type: ''
  });

  const setFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({ location: '', minPrice: '', maxPrice: '', bedrooms: '', type: '' });
  };

  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchLocation = !filters.location || 
        item.location.toLowerCase().includes(filters.location.toLowerCase());
      const matchMinPrice = !filters.minPrice || item.price >= parseFloat(filters.minPrice);
      const matchMaxPrice = !filters.maxPrice || item.price <= parseFloat(filters.maxPrice);
      const matchBedrooms = !filters.bedrooms || item.bedrooms >= parseInt(filters.bedrooms);
      const matchType = !filters.type || item.type === filters.type;
      
      return matchLocation && matchMinPrice && matchMaxPrice && matchBedrooms && matchType;
    });
  }, [data, filters]);

  return { filters, setFilter, resetFilters, filteredData };
}
