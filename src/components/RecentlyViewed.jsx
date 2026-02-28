import { useEffect, useState } from "react";
import { getRecentProperties } from "../utils/recentlyviewed";
import PropertyCard from "./PropertyCard";

const RecentlyViewed = () => {
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    setRecent(getRecentProperties());
  }, []);

  if (recent.length === 0) return null;

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4">Recently Viewed</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {recent.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
};

export default RecentlyViewed;
