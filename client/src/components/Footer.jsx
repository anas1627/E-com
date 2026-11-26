import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ShieldCheck, Truck, RotateCcw, Headphones, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      {/* Service Highlights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-sky-400">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">Free Global Shipping</h4>
            <p className="text-xs text-slate-400 mt-1">Complimentary shipping on all orders over ₹8,400.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-emerald-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">Secure Transactions</h4>
            <p className="text-xs text-slate-400 mt-1">256-bit encrypted checkout with buyer protection.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-amber-400">
            <RotateCcw className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">30-Day Easy Returns</h4>
            <p className="text-xs text-slate-400 mt-1">Hassle-free refunds and prepaid return labels.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-purple-400">
            <Headphones className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">24/7 Dedicated Care</h4>
            <p className="text-xs text-slate-400 mt-1">Direct live chat and priority email assistance.</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand Info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="text-2xl font-black tracking-tight text-white">
              Omni<span className="text-sky-400">Cart</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            Your all-in-one marketplace for curated electronics, lifestyle footwear, studio audio, home essentials, and modern fashion backed by instant order tracking.
          </p>
          <div className="pt-2 text-xs text-slate-400">
            <p>Customer Support: <span className="text-white font-medium">support@omnicart.in</span></p>
            <p className="mt-1">Headquarters: <span className="text-white font-medium">MG Road, Tech Park, Bengaluru</span></p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4">Explore Store</h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li><Link to="/shop" className="hover:text-white transition-colors">Catalog & Products</Link></li>
            <li><Link to="/shop?category=electronics" className="hover:text-white transition-colors">Electronics & Gadgets</Link></li>
            <li><Link to="/shop?category=audio-sound" className="hover:text-white transition-colors">Studio Audio</Link></li>
            <li><Link to="/shop?category=footwear" className="hover:text-white transition-colors">Athletic Footwear</Link></li>
            <li><Link to="/shop?category=fashion-apparel" className="hover:text-white transition-colors">Fashion & Apparel</Link></li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4">Customer Care</h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li><Link to="/track-order" className="hover:text-white transition-colors font-medium text-sky-400">Track Your Order</Link></li>
            <li><Link to="/profile?tab=orders" className="hover:text-white transition-colors">Order History</Link></li>
            <li><Link to="/profile" className="hover:text-white transition-colors">Account Settings</Link></li>
            <li><Link to="/cart" className="hover:text-white transition-colors">View Cart</Link></li>
            <li><Link to="/login" className="hover:text-white transition-colors">Sign In / Register</Link></li>
          </ul>
        </div>

        {/* Newsletter Subscription */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4">Stay in the Loop</h4>
          <p className="text-xs text-slate-400 mb-3">Subscribe for exclusive flash sales, restock alerts, and ₹1,680 off your first purchase.</p>
          <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }} className="space-y-2">
            <div className="relative">
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-sky-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              Subscribe <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© 2026 OmniCart Inc. Built with React, Tailwind CSS, Express, and SQLite/MySQL.</p>
        <div className="flex items-center gap-6">
          <Link to="/admin" className="hover:text-slate-400 transition-colors">Admin Portal</Link>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
