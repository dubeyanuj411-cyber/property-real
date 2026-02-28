export default function About() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">About Property Nest</h1>
        <p className="text-xl text-gray-600">Your trusted partner in finding the perfect home</p>
      </div>

      {/* Main Content with Image */}
      <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
        <div>
          <img 
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop" 
            alt="Modern house" 
            className="rounded-2xl shadow-lg w-full h-80 object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
          <p className="text-lg text-gray-700 mb-4">
            Welcome to Property Nest, your trusted partner in finding the perfect property. 
            With years of experience in the real estate market, we are committed to helping 
            you find your dream home.
          </p>
          <p className="text-lg text-gray-700">
            Our team of experienced professionals works tirelessly to provide you with the 
            best properties at competitive prices. Whether you're buying, selling, or renting, 
            we're here to guide you every step of the way.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 mb-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-gray-700 mb-4">
              To make property search and purchase as seamless and enjoyable as possible, 
              connecting people with their perfect homes.
            </p>
            <p className="text-lg text-gray-700">
              We believe everyone deserves a place they can call home, and we're dedicated 
              to making that dream a reality through innovative technology and personalized service.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <img 
              src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&h=400&fit=crop" 
              alt="Team meeting" 
              className="rounded-2xl shadow-lg w-full h-80 object-cover"
            />
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Why Choose Us</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="mb-4">
              <img 
                src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=400&h=250&fit=crop" 
                alt="Properties" 
                className="rounded-lg w-full h-48 object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold mb-3">Extensive Listings</h3>
            <p className="text-gray-600">
              Access to thousands of verified properties across multiple locations
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="mb-4">
              <img 
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=250&fit=crop" 
                alt="Expert team" 
                className="rounded-lg w-full h-48 object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold mb-3">Expert Guidance</h3>
            <p className="text-gray-600">
              Professional support from experienced real estate experts
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="mb-4">
              <img 
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop" 
                alt="Technology" 
                className="rounded-lg w-full h-48 object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold mb-3">Advanced Tools</h3>
            <p className="text-gray-600">
              Cutting-edge search and comparison tools for better decisions
            </p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-gray-50 rounded-2xl p-8 mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Values</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex gap-4">
            <div className="text-4xl">🎯</div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Transparency</h3>
              <p className="text-gray-600">Clear pricing with no hidden fees or surprises</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-4xl">🤝</div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Trust</h3>
              <p className="text-gray-600">Building lasting relationships with our clients</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-4xl">⚡</div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Innovation</h3>
              <p className="text-gray-600">Using latest technology for better experience</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-4xl">💪</div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Dedication</h3>
              <p className="text-gray-600">Committed to helping you find your perfect home</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        <div className="text-center p-6 bg-blue-50 rounded-xl">
          <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
          <div className="text-gray-600">Properties</div>
        </div>
        <div className="text-center p-6 bg-green-50 rounded-xl">
          <div className="text-4xl font-bold text-green-600 mb-2">300+</div>
          <div className="text-gray-600">Happy Clients</div>
        </div>
        <div className="text-center p-6 bg-purple-50 rounded-xl">
          <div className="text-4xl font-bold text-purple-600 mb-2">50+</div>
          <div className="text-gray-600">Cities</div>
        </div>
        <div className="text-center p-6 bg-orange-50 rounded-xl">
          <div className="text-4xl font-bold text-orange-600 mb-2">15+</div>
          <div className="text-gray-600">Years</div>
        </div>
      </div>
    </div>
  );
}