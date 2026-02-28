import { createContext, useState } from 'react';
import { properties } from '../data/properties';

export const PropertyContext = createContext();

export function PropertyProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  // Initialize with first 2 properties for demo
  const [compareList, setCompareList] = useState([
    properties[0],
    properties[1]
  ]);

  const addToWishlist = (property) => {
    setWishlist(prev => [...prev, property]);
  };

  const removeFromWishlist = (propertyId) => {
    setWishlist(prev => prev.filter(p => p.id !== propertyId));
  };

  const addToCompare = (property) => {
    if (compareList.length < 3 && !compareList.find(p => p.id === property.id)) {
      setCompareList(prev => [...prev, property]);
    }
  };

  const removeFromCompare = (propertyId) => {
    setCompareList(prev => prev.filter(p => p.id !== propertyId));
  };

  return (
    <PropertyContext.Provider value={{
      wishlist,
      compareList,
      addToWishlist,
      removeFromWishlist,
      addToCompare,
      removeFromCompare
    }}>
      {children}
    </PropertyContext.Provider>
  );
}