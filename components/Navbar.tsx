import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Heart } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { cart, searchProducts } = useShop();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/shop?search=${searchQuery}`);
  };

  return (
    <nav className="sticky top-0 z-50 bg-earth-beige/95 backdrop-blur-sm border-b border-earth-stone shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <span className="text-2xl font-serif font-bold text-plant-primary">Plant Zon</span>
            <span className="text-2xl">🌱</span>
          </Link>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 items-center justify-center px-8">
            <form onSubmit={handleSearch} className="w-full max-w-md relative">
              <input
                type="text"
                placeholder="Search plants, pots..."
                className="w-full pl-10 pr-4 py-2 rounded-full border border-earth-stone focus:outline-none focus:border-plant-primary focus:ring-1 focus:ring-plant-primary bg-plant-tint text-earth-brown placeholder-earth-brown/50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-plant-primary" />
            </form>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/shop" className="text-earth-brown hover:text-plant-primary font-medium">Shop</Link>
            
            {user?.isAdmin && (
              <Link to="/admin" className="text-plant-primary font-medium hover:underline">Admin</Link>
            )}

            <Link to="/cart" className="relative text-earth-brown hover:text-plant-primary">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-floral-coral text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            
            <div className="relative group">
               {user ? (
                 <div className="flex items-center gap-2 cursor-pointer">
                    <User className="h-6 w-6 text-plant-primary" />
                    <span className="text-sm font-medium text-earth-brown">{user.name}</span>
                    <button onClick={logout} className="text-xs text-earth-brown/70 hover:text-floral-coral ml-2">Sign Out</button>
                 </div>
               ) : (
                 <Link to="/login" className="text-earth-brown hover:text-plant-primary">
                   <User className="h-6 w-6" />
                 </Link>
               )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
             <Link to="/cart" className="relative text-earth-brown mr-4">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-floral-coral text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-earth-brown hover:text-plant-primary focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-earth-beige border-t border-earth-stone">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
             <form onSubmit={handleSearch} className="px-2 mb-4 relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-earth-stone bg-plant-tint text-earth-brown"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-5 top-2.5 h-5 w-5 text-plant-primary" />
            </form>
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-earth-brown hover:text-plant-primary hover:bg-plant-tint">Home</Link>
            <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-earth-brown hover:text-plant-primary hover:bg-plant-tint">Shop</Link>
             {user ? (
                 <>
                   <div className="px-3 py-2 text-plant-primary font-bold">Hi, {user.name}</div>
                   {user.isAdmin && <Link to="/admin" className="block px-3 py-2 text-plant-primary hover:bg-plant-tint">Admin Dashboard</Link>}
                   <button onClick={() => { logout(); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-floral-coral hover:bg-red-50">Sign Out</button>
                 </>
               ) : (
                 <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-earth-brown hover:text-plant-primary hover:bg-plant-tint">Login</Link>
               )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;