import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 text-gray-900 hover:text-blue-600 transition-colors">
            <Store className="h-8 w-8" />
            <span className="text-xl font-bold">ShopHub</span>
          </Link>

          <div className="flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Products
            </Link>
            <Link
              to="/cart"
              className="relative flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            {user ? (
              <button
                onClick={async () => {
                  const { error } = await signOut();
                  if (!error) navigate('/login');
                }}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Logout
              </button>
            ) : (
              <Link to="/login" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
