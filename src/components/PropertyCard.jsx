import { Link } from "react-router-dom";
import { formatPrice } from "../utils/formatPrice";

const PropertyCard = ({ property }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-48 object-cover" 
        />
        <div className="absolute top-2 right-2 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {property.type}
        </div>
        <div className="absolute bottom-2 left-2 bg-white px-3 py-1 rounded-full text-sm font-semibold text-blue-600">
          {formatPrice(property.price)}
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2 line-clamp-1">{property.title}</h3>
        <p className="text-gray-600 mb-3 flex items-center gap-1">
          <span>📍</span> {property.location}
        </p>

        <div className="flex gap-4 text-sm text-gray-600 mb-4 pb-4 border-b">
          <span className="flex items-center gap-1">
            <span>🛏️</span> {property.bedrooms} Beds
          </span>
          <span className="flex items-center gap-1">
            <span>🚿</span> {property.bathrooms} Baths
          </span>
          <span className="flex items-center gap-1">
            <span>📏</span> {property.area} sqft
          </span>
        </div>

        <Link 
          to={`/property/${property.id}`} 
          className="block text-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;