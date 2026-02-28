import { formatPrice } from "../utils/formatPrice";
import Button from "./ui/Button";

const PropertyComparison = ({ properties, onRemove }) => {
  if (properties.length === 0) {
    return <p className="text-center text-gray-500">No properties to compare</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse bg-white shadow-md rounded-lg">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-4 text-left font-semibold">Feature</th>
            {properties.map(prop => (
              <th key={prop.id} className="p-4 text-left">
                <div className="flex flex-col">
                  <img 
                    src={prop.image} 
                    alt={prop.title} 
                    className="w-full h-32 object-cover rounded mb-2"
                  />
                  <span className="font-semibold">{prop.title}</span>
                  {onRemove && (
                    <Button 
                      variant="secondary" 
                      className="mt-2 text-sm"
                      onClick={() => onRemove(prop.id)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="p-4 font-medium bg-gray-50">Price</td>
            {properties.map(prop => (
              <td key={prop.id} className="p-4 text-blue-600 font-bold">
                {formatPrice(prop.price)}
              </td>
            ))}
          </tr>
          <tr className="border-b">
            <td className="p-4 font-medium bg-gray-50">Location</td>
            {properties.map(prop => (
              <td key={prop.id} className="p-4">{prop.location}</td>
            ))}
          </tr>
          <tr className="border-b">
            <td className="p-4 font-medium bg-gray-50">Bedrooms</td>
            {properties.map(prop => (
              <td key={prop.id} className="p-4">{prop.bedrooms}</td>
            ))}
          </tr>
          <tr className="border-b">
            <td className="p-4 font-medium bg-gray-50">Bathrooms</td>
            {properties.map(prop => (
              <td key={prop.id} className="p-4">{prop.bathrooms}</td>
            ))}
          </tr>
          <tr className="border-b">
            <td className="p-4 font-medium bg-gray-50">Area</td>
            {properties.map(prop => (
              <td key={prop.id} className="p-4">{prop.area} sqft</td>
            ))}
          </tr>
          <tr className="border-b">
            <td className="p-4 font-medium bg-gray-50">Type</td>
            {properties.map(prop => (
              <td key={prop.id} className="p-4">{prop.type || 'House'}</td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default PropertyComparison;