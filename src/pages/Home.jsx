import { properties } from "../data/properties";
import PropertyCard from "../components/PropertyCard";
import RecentlyViewed from "../components/RecentlyViewed";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white p-16 rounded-2xl mb-12 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Find Your Dream Home
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Browse thousands of properties in your area
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/properties">
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg rounded-lg font-medium transition-colors">
                Browse Properties
              </button>
            </Link>
            <Link to="/contact">
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 text-lg rounded-lg font-medium transition-colors">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 text-6xl opacity-20">🏠</div>
        <div className="absolute bottom-10 right-10 text-6xl opacity-20">🏡</div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-xl shadow-md text-center border-t-4 border-blue-600 hover:shadow-lg transition-shadow">
          <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
          <div className="text-gray-600">Properties Listed</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center border-t-4 border-green-600 hover:shadow-lg transition-shadow">
          <div className="text-4xl font-bold text-green-600 mb-2">300+</div>
          <div className="text-gray-600">Happy Clients</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center border-t-4 border-purple-600 hover:shadow-lg transition-shadow">
          <div className="text-4xl font-bold text-purple-600 mb-2">50+</div>
          <div className="text-gray-600">Cities Covered</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center border-t-4 border-orange-600 hover:shadow-lg transition-shadow">
          <div className="text-4xl font-bold text-orange-600 mb-2">15+</div>
          <div className="text-gray-600">Years Experience</div>
        </div>
      </div>

      {/* Featured Properties */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Featured Properties</h2>
            <p className="text-gray-600 mt-2">Handpicked properties just for you</p>
          </div>
          <Link to="/properties">
            <Button variant="outline">View All →</Button>
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {properties.slice(0, 6).map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>

      {/* Recently Viewed */}
      <RecentlyViewed />

      {/* Why Choose Us */}
      <section className="mt-16 bg-gradient-to-br from-gray-50 to-blue-50 p-12 rounded-2xl">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Why Choose DreamHomes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">🏘️</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Wide Selection</h3>
            <p className="text-gray-600">
              Thousands of verified properties across multiple locations to choose from
            </p>
          </div>
          <div className="text-center bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">💼</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Expert Guidance</h3>
            <p className="text-gray-600">
              Professional support and consultation throughout your property journey
            </p>
          </div>
          <div className="text-center bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Best Prices</h3>
            <p className="text-gray-600">
              Competitive pricing with transparent deals and no hidden charges
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;