import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { PropertyContext } from "../context/PropertyContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { compareList } = useContext(PropertyContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="w-full px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Absolute Left */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-lg">
              PN
            </div>
            <span className="text-xl font-bold text-blue-600 whitespace-nowrap">Property Nest</span>
          </Link>

          {/* Navigation Links - Center */}
          <ul className="hidden md:flex gap-8 items-center">
            <li>
              <Link 
                to="/" 
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/properties" 
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Properties
              </Link>
            </li>
            <li>
              <Link 
                to="/compare" 
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors relative"
              >
                Compare
                {compareList.length > 0 && (
                  <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {compareList.length}
                  </span>
                )}
              </Link>
            </li>
            <li>
              <Link 
                to="/about" 
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                About
              </Link>
            </li>
            <li>
              <Link 
                to="/contact" 
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* User Section - Right */}
          <div className="flex items-center gap-4 flex-shrink-0">
            {user ? (
              <>
                <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-full">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {user.email.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-gray-700 font-medium">
                    {user.email.split('@')[0]}
                  </span>
                </div>
                <button 
                  onClick={handleLogout} 
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link 
                to="/login" 
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;