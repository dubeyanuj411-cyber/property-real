import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useContext } from "react";
import { properties } from "../data/properties";
import PropertyGallery from "../components/PropertyGallery";
import MortgageCalculator from "../components/MortgageCalculator";
import { formatPrice } from "../utils/formatPrice";
import { addRecentProperty } from "../utils/recentlyviewed";
import { PropertyContext } from "../context/PropertyContext";
import { useToast } from "../context/ToastContext";
import Button from "../components/ui/Button";

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = properties.find((p) => p.id == id);
  const { addToCompare, compareList } = useContext(PropertyContext);
  const { showToast } = useToast();

  useEffect(() => {
    if (property) {
      addRecentProperty(property);
    }
  }, [property]);

  if (!property) {
    return <div className="text-center">Property not found</div>;
  }

  const handleAddToCompare = () => {
    if (compareList.length >= 3) {
      showToast("You can only compare up to 3 properties", "error");
      return;
    }
    if (compareList.find(p => p.id === property.id)) {
      showToast("Property already in comparison list", "error");
      return;
    }
    addToCompare(property);
    showToast("Property added to comparison");
  };

  return (
    <div className="max-w-6xl mx-auto">
      <button onClick={() => navigate(-1)} className="mb-4 text-blue-600 hover:underline">
        ← Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <PropertyGallery images={property.images || [property.image]} />
          
          <h1 className="text-3xl font-bold mt-6 mb-2">{property.title}</h1>
          <p className="text-gray-600 mb-4">{property.location}</p>
          <p className="text-3xl font-bold text-blue-600 mb-6">{formatPrice(property.price)}</p>

          <div className="mb-6">
            <Button onClick={handleAddToCompare} variant="outline">
              Add to Compare
            </Button>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-semibold mb-4">Description</h2>
            <p className="text-gray-700">{property.description}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-gray-50 rounded">
              <p className="text-gray-600 text-sm">Bedrooms</p>
              <p className="text-xl font-semibold">{property.bedrooms}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded">
              <p className="text-gray-600 text-sm">Bathrooms</p>
              <p className="text-xl font-semibold">{property.bathrooms}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded">
              <p className="text-gray-600 text-sm">Area</p>
              <p className="text-xl font-semibold">{property.area} sqft</p>
            </div>
            <div className="p-4 bg-gray-50 rounded">
              <p className="text-gray-600 text-sm">Type</p>
              <p className="text-xl font-semibold">{property.type || 'House'}</p>
            </div>
          </div>
        </div>

        <div>
          <MortgageCalculator propertyPrice={property.price} />
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;