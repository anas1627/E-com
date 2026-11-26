import React from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Tags,
  Users,
  Percent,
  CreditCard,
  ArrowLeft,
  LogOut,
  ShoppingBag,
  ShieldAlert,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  if (!isAdmin) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-lg space-y-4">
          <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Administrator Access Required</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            You are currently signed in as a regular customer or not signed in. Please sign in with an administrator account to access store controls.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <Link
              to="/login"
              className="py-2.5 px-4 bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs rounded-xl transition-colors"
            >
              Sign In as Admin (admin@shop.com)
            </Link>
            <Link
              to="/"
              className="py-2.5 px-4 border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs rounded-xl"
            >
              Return to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Orders & Fulfillment', path: '/admin/orders', icon: ShoppingCart },
    { name: 'All Payments', path: '/admin/payments', icon: CreditCard },
    { name: 'Categories & Brands', path: '/admin/categories', icon: Tags },
    { name: 'Customers', path: '/admin/customers', icon: Users },
    { name: 'Discount Coupons', path: '/admin/coupons', icon: Percent },
  ];

  return (
    <div className="min-h-screen bg-slate-100/70 flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 bg-slate-950 text-slate-300 flex flex-col flex-shrink-0">
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-900 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-md">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <span className="text-base font-black text-white">OmniCart</span>
              <span className="block text-[10px] text-purple-400 font-bold uppercase tracking-wider -mt-1">Admin Panel</span>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1.5 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.exact}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-900 space-y-2 text-xs">
          <Link
            to="/"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-slate-400 hover:bg-slate-900 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Visit Storefront
          </Link>

          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-rose-400 hover:bg-rose-950/30 transition-colors text-left"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-purple-600" />
            <span>Store Administrator Mode</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-800">{user.name}</span>
            <img
              src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=7e22ce&color=fff`}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-purple-500/20"
            />
          </div>
        </header>

        {/* Sub-Page Content */}
        <main className="p-6 sm:p-8 max-w-7xl w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
