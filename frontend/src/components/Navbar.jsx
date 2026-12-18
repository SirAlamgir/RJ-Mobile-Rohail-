import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  Heart,
  Scale,
  User,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Shield,
  Package,
  Layers,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import Logo from './Logo';
import api from '../services/api';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemsCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { compareCount } = useCompare();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [brands, setBrands] = useState([]);

  const searchRef = useRef(null);
  const userMenuRef = useRef(null);

  // Fetch top brands for dropdown
  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const res = await api.get('/brands');
        if (res.data?.success) {
          setBrands(res.data.brands.slice(0, 8));
        }
      } catch (err) {
        console.warn('Brands fetch error');
      }
    };
    fetchBrands();
  }, []);

  // Instant autocomplete search
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSearchResults([]);
      setShowSearchDropdown(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await api.get(`/products?search=${encodeURIComponent(searchQuery)}&limit=5`);
        if (res.data?.success) {
          setSearchResults(res.data.products);
          setShowSearchDropdown(true);
        }
      } catch (err) {
        console.warn('Search query error', err);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Click outside listener for dropdowns
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearchDropdown(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchDropdown(false);
      navigate(`/mobiles?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo */}
          <Logo />

          {/* Search Bar - Desktop */}
          <div ref={searchRef} className="hidden md:block flex-1 max-w-lg relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.trim().length >= 2 && setShowSearchDropdown(true)}
                placeholder="Search iPhone, Samsung Galaxy, Xiaomi, OnePlus..."
                className="w-full bg-slate-100 hover:bg-slate-50 focus:bg-white text-brand-navy pl-11 pr-4 py-2.5 rounded-full text-sm border border-transparent focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition-all outline-none"
              />
              <Search className="w-4 h-4 text-brand-grey absolute left-4 top-1/2 -translate-y-1/2" />
            </form>

            {/* Autocomplete Dropdown */}
            {showSearchDropdown && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
                <div className="p-2 border-b border-slate-100 text-xs font-semibold text-brand-grey uppercase tracking-wider px-3">
                  Matching Smartphones
                </div>
                <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                  {searchResults.map((product) => (
                    <Link
                      key={product._id}
                      to={`/product/${product.slug}`}
                      onClick={() => setShowSearchDropdown(false)}
                      className="flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors"
                    >
                      <img
                        src={product.images?.[0] || 'https://via.placeholder.com/80'}
                        alt={product.name}
                        className="w-12 h-12 object-contain bg-slate-50 rounded-lg p-1"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-brand-navy truncate">
                          {product.name}
                        </div>
                        <div className="text-xs text-brand-blue font-bold">
                          Rs. {(product.discountPrice > 0 ? product.discountPrice : product.price).toLocaleString('en-PK')}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link
                  to={`/mobiles?search=${encodeURIComponent(searchQuery)}`}
                  onClick={() => setShowSearchDropdown(false)}
                  className="block p-2.5 text-center text-xs font-bold text-brand-blue bg-slate-50 hover:bg-brand-blue hover:text-white transition-colors"
                >
                  View all results for "{searchQuery}"
                </Link>
              </div>
            )}
          </div>

          {/* Quick Actions & Account */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Compare icon button */}
            <Link
              to="/compare"
              className="relative p-2.5 rounded-full text-brand-charcoal hover:text-brand-blue hover:bg-slate-100 transition-colors hidden sm:flex items-center justify-center"
              title="Compare Phones"
            >
              <Scale className="w-5 h-5" />
              {compareCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-brand-navy text-brand-gold text-[10px] font-bold rounded-full flex items-center justify-center border border-white">
                  {compareCount}
                </span>
              )}
            </Link>

            {/* Wishlist icon button */}
            <Link
              to="/wishlist"
              className="relative p-2.5 rounded-full text-brand-charcoal hover:text-rose-500 hover:bg-rose-50 transition-colors hidden sm:flex items-center justify-center"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Cart button */}
            <Link
              to="/cart"
              className="relative p-2.5 rounded-full text-brand-charcoal hover:text-brand-blue hover:bg-blue-50 transition-colors flex items-center justify-center"
              title="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {itemsCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-brand-blue text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-white">
                  {itemsCount}
                </span>
              )}
            </Link>

            {/* User Account / Auth Dropdown */}
            <div ref={userMenuRef} className="relative">
              {isAuthenticated ? (
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-full hover:bg-slate-100 transition-colors border border-slate-200"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-brand-blue to-brand-navy text-white text-xs font-bold flex items-center justify-center">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <span className="hidden md:inline text-xs font-semibold text-brand-navy max-w-[90px] truncate">
                    {user?.name?.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-brand-grey hidden md:block" />
                </button>
              ) : (
                <Link
                  to="/login"
                  className="hidden sm:inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-blue text-white text-xs font-bold px-4 py-2.5 rounded-full transition-all shadow-sm"
                >
                  <User className="w-3.5 h-3.5" />
                  Sign In
                </Link>
              )}

              {/* User Dropdown Menu */}
              {userDropdownOpen && isAuthenticated && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50">
                  <div className="px-4 py-2.5 border-b border-slate-100">
                    <div className="text-xs font-bold text-brand-navy truncate">{user?.name}</div>
                    <div className="text-[11px] text-brand-grey truncate">{user?.email}</div>
                  </div>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-brand-gold-dark hover:bg-amber-50 transition-colors"
                    >
                      <Shield className="w-4 h-4 text-brand-gold" />
                      Admin Dashboard
                    </Link>
                  )}

                  <Link
                    to="/account"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-xs text-brand-charcoal hover:bg-slate-50 transition-colors"
                  >
                    <User className="w-4 h-4 text-brand-grey" />
                    My Account & Addresses
                  </Link>

                  <Link
                    to="/account?tab=orders"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-xs text-brand-charcoal hover:bg-slate-50 transition-colors"
                  >
                    <Package className="w-4 h-4 text-brand-grey" />
                    My Orders
                  </Link>

                  <Link
                    to="/wishlist"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-xs text-brand-charcoal hover:bg-slate-50 transition-colors sm:hidden"
                  >
                    <Heart className="w-4 h-4 text-rose-500" />
                    Wishlist ({wishlistCount})
                  </Link>

                  <Link
                    to="/compare"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-xs text-brand-charcoal hover:bg-slate-50 transition-colors sm:hidden"
                  >
                    <Scale className="w-4 h-4 text-brand-blue" />
                    Compare ({compareCount})
                  </Link>

                  <div className="border-t border-slate-100 my-1"></div>

                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      logout();
                      navigate('/');
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors font-semibold"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-brand-navy md:hidden hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Secondary Category Navigation Bar - Desktop */}
        <nav className="hidden md:flex items-center justify-between py-2.5 border-t border-slate-100 text-xs font-semibold text-brand-charcoal">
          <div className="flex items-center gap-6">
            <Link to="/mobiles" className="hover:text-brand-blue flex items-center gap-1.5 transition-colors">
              <Layers className="w-3.5 h-3.5 text-brand-blue" />
              All Smartphones
            </Link>

            {brands.slice(0, 6).map((b) => (
              <Link
                key={b._id}
                to={`/mobiles?brand=${b._id}`}
                className="hover:text-brand-blue transition-colors text-slate-600 hover:text-slate-900"
              >
                {b.name}
              </Link>
            ))}

            <Link to="/mobiles?deal=true" className="hover:text-rose-600 text-rose-600 font-bold flex items-center gap-1 transition-colors">
              <Sparkles className="w-3.5 h-3.5" />
              Hot Deals
            </Link>
          </div>

          <div className="flex items-center gap-5 text-slate-500 font-medium">
            <Link to="/compare" className="hover:text-brand-blue transition-colors">
              Compare Phones
            </Link>
            <Link to="/about" className="hover:text-brand-blue transition-colors">
              About RJ Mobile
            </Link>
            <Link to="/contact" className="hover:text-brand-blue transition-colors">
              Contact Us
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search phones..."
              className="w-full bg-slate-100 pl-10 pr-4 py-2.5 rounded-full text-sm border-none outline-none"
            />
            <Search className="w-4 h-4 text-brand-grey absolute left-3.5 top-1/2 -translate-y-1/2" />
          </form>

          <div className="flex flex-col space-y-2 text-sm font-semibold">
            <Link
              to="/mobiles"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-slate-50 rounded-lg flex items-center gap-2"
            >
              <Layers className="w-4 h-4 text-brand-blue" />
              All Smartphones
            </Link>
            <Link
              to="/mobiles?deal=true"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-2 font-bold"
            >
              <Sparkles className="w-4 h-4" />
              Special Deals & Discounts
            </Link>
            <Link
              to="/compare"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-slate-50 rounded-lg flex items-center gap-2"
            >
              <Scale className="w-4 h-4 text-brand-blue" />
              Compare Phones ({compareCount})
            </Link>
            <Link
              to="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-slate-50 rounded-lg flex items-center gap-2"
            >
              <Heart className="w-4 h-4 text-rose-500" />
              Saved Wishlist ({wishlistCount})
            </Link>
            <Link
              to="/track-order"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-slate-50 rounded-lg flex items-center gap-2"
            >
              <Package className="w-4 h-4 text-brand-grey" />
              Track Your Order
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-slate-50 rounded-lg"
            >
              About RJ Mobile
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-slate-50 rounded-lg"
            >
              Contact Support
            </Link>

            {!isAuthenticated && (
              <div className="pt-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full bg-brand-blue text-white text-center py-2.5 rounded-xl font-bold block shadow-md"
                >
                  Sign In / Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
