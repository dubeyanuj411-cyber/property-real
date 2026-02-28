import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { PropertyContext } from '../context/PropertyContext';
import PropertyComparison from '../components/PropertyComparison';
import Button from '../components/ui/Button';

export default function Compare() {
  const { compareList, removeFromCompare } = useContext(PropertyContext);

  if (compareList.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="mb-8">
          <div className="text-6xl mb-4">🏘️</div>
          <h1 className="text-3xl font-bold mb-4">Compare Properties</h1>
          <p className="text-gray-600 mb-6">You haven't added any properties to compare yet.</p>
          <p className="text-gray-500 mb-8">Visit property details and click "Add to Compare" to start comparing.</p>
        </div>
        <Link to="/properties">
          <Button>Browse Properties</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Compare Properties</h1>
          <p className="text-gray-600 mt-2">Comparing {compareList.length} of 3 properties</p>
        </div>
        {compareList.length > 0 && (
          <Button 
            variant="secondary" 
            onClick={() => compareList.forEach(p => removeFromCompare(p.id))}
          >
            Clear All
          </Button>
        )}
      </div>

      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-gray-700">
          💡 <strong>Tip:</strong> You can compare up to 3 properties side by side. 
          Visit any property details page and click "Add to Compare" to add more properties.
        </p>
      </div>

      <PropertyComparison properties={compareList} onRemove={removeFromCompare} />

      {compareList.length < 3 && (
        <div className="mt-8 text-center">
          <Link to="/properties">
            <Button variant="outline">Add More Properties to Compare</Button>
          </Link>
        </div>
      )}
    </div>
  );
}