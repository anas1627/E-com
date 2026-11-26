import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  User,
  Search,
  Menu,
  X,
  ShieldCheck,
  ChevronDown,
  LayoutDashboard,
  Package,
  LogOut,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { totalItems, openCart } = useCart();
  const { wishlist } = useWishlist();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [showPromoBar, setShowPromoBar] = useState(true);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 shadow-sm">
      {/* Top Announcement Bar (Dismissible) */}
      {showPromoBar && (
        <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 bg-sky-500/20 text-sky-400 font-semibold px-2 py-0.5 rounded-full text-[11px]">
                <Sparkles className="w-3 h-3 text-sky-400" /> LIMITED TIME
              </span>
              <span>Use code <strong className="text-white">WELCOME20</strong> for 20% off orders over ₹4,200!</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-6">
                <Link to="/track-order" className="hover:text-white transition-colors">Track Order</Link>
                <span className="text-slate-600">|</span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 100% Secure Checkout
                </span>
              </div>
              <button
                onClick={() => setShowPromoBar(false)}
                className="p-0.5 text-slate-400 hover:text-white rounded transition-colors"
                title="Dismiss announcement"
                aria-label="Dismiss announcement"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                Omni<span className="text-sky-600">Cart</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 -mt-1">All-In-One Store</span>
            </div>
          </Link>

          {/* Center Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-lg mx-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search premium products, brands, electronics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-24 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all placeholder:text-slate-400"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-slate-900 hover:bg-sky-600 text-white text-xs font-semibold rounded-full transition-colors"
              >
                Search
              </button>
            </div>
          </form>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Wishlist */}
            <Link
              to="/profile?tab=wishlist"
              className="relative p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
              title="My Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Drawer Trigger */}
            <button
              onClick={openCart}
              className="relative p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors flex items-center gap-2 group"
              title="Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 group-hover:text-sky-600 transition-colors" />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-5 h-5 px-1 bg-sky-600 text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-sm">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="hidden lg:inline text-xs font-semibold text-slate-700">Cart</span>
            </button>

            {/* User Account / Auth Dropdown */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
                >
                  <img
                    src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=0284c7&color=fff`}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-sky-500/30"
                  />
                  <div className="hidden xl:flex flex-col text-left">
                    <span className="text-xs font-semibold text-slate-800 leading-tight max-w-[90px] truncate">{user.name}</span>
                    <span className="text-[10px] text-slate-500 capitalize">{user.role}</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden xl:block" />
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 animate-fade-in"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-800">{user.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                      {isAdmin && (
                        <span className="inline-block mt-1 px-2 py-0.5 bg-purple-100 text-purple-700 font-bold text-[10px] rounded-md">
                          Admin Access
                        </span>
                      )}
                    </div>

                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-purple-700 hover:bg-purple-50 transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4" /> Admin Dashboard
                      </Link>
                    )}

                    <Link
                      to="/profile?tab=orders"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      <Package className="w-4 h-4 text-slate-400" /> My Orders
                    </Link>

                    <Link
                      to="/profile"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      <User className="w-4 h-4 text-slate-400" /> Profile Settings
                    </Link>

                    <div className="border-t border-slate-100 my-1"></div>

                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 transition-colors text-left font-medium"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-sky-600 hover:bg-slate-100 rounded-full transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="hidden sm:inline-flex px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold rounded-full shadow-sm shadow-sky-600/30 transition-all hover:scale-105"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Secondary Category Navigation Bar */}
        <nav className="hidden md:flex items-center space-x-8 py-2.5 text-xs font-medium text-slate-600 border-t border-slate-100">
          <Link to="/shop" className="hover:text-sky-600 transition-colors font-semibold text-slate-900">
            All Products
          </Link>
          <Link to="/shop?category=electronics" className="hover:text-sky-600 transition-colors">
            Electronics
          </Link>
          <Link to="/shop?category=audio-sound" className="hover:text-sky-600 transition-colors">
            Audio & Sound
          </Link>
          <Link to="/shop?category=fashion-apparel" className="hover:text-sky-600 transition-colors">
            Fashion & Apparel
          </Link>
          <Link to="/shop?category=footwear" className="hover:text-sky-600 transition-colors">
            Footwear
          </Link>
          <Link to="/shop?category=home-living" className="hover:text-sky-600 transition-colors">
            Home & Living
          </Link>
          <Link to="/shop?category=smart-accessories" className="hover:text-sky-600 transition-colors">
            Smart Accessories
          </Link>
          <Link to="/track-order" className="hover:text-sky-600 transition-colors ml-auto text-sky-600 font-semibold">
            Track Any Order →
          </Link>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-4 animate-fade-in">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </form>

          <div className="flex flex-col space-y-2 text-sm font-medium text-slate-700">
            <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="py-2 px-3 hover:bg-slate-50 rounded-lg">All Products</Link>
            <Link to="/shop?category=electronics" onClick={() => setMobileMenuOpen(false)} className="py-2 px-3 hover:bg-slate-50 rounded-lg">Electronics</Link>
            <Link to="/shop?category=audio-sound" onClick={() => setMobileMenuOpen(false)} className="py-2 px-3 hover:bg-slate-50 rounded-lg">Audio & Sound</Link>
            <Link to="/shop?category=fashion-apparel" onClick={() => setMobileMenuOpen(false)} className="py-2 px-3 hover:bg-slate-50 rounded-lg">Fashion & Apparel</Link>
            <Link to="/shop?category=footwear" onClick={() => setMobileMenuOpen(false)} className="py-2 px-3 hover:bg-slate-50 rounded-lg">Footwear</Link>
            <Link to="/shop?category=home-living" onClick={() => setMobileMenuOpen(false)} className="py-2 px-3 hover:bg-slate-50 rounded-lg">Home & Living</Link>
            <Link to="/track-order" onClick={() => setMobileMenuOpen(false)} className="py-2 px-3 text-sky-600 font-bold hover:bg-sky-50 rounded-lg">Track Order</Link>
            {isAdmin && (
              <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="py-2 px-3 text-purple-700 font-bold hover:bg-purple-50 rounded-lg">Admin Control Panel</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
