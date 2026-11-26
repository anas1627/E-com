import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Clock,
  ShieldCheck,
  Truck,
  RotateCcw,
  Star,
  ChevronRight,
  TrendingUp,
  Zap
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Countdown timer for Flash Sale
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 35, seconds: 48 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    async function loadData() {
      try {
        const [prodData, catData] = await Promise.all([
          api.getProducts({ limit: 8 }),
          api.getCategories()
        ]);
        if (prodData.success) setFeaturedProducts(prodData.products);
        if (catData.success) setCategories(catData.categories);
      } catch (err) {
        console.error('Home data load error:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-4 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-sky-950/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop&q=80"
          alt="Modern E-Commerce Storefront"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30"
        />

        <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-12 py-20 sm:py-28 lg:py-32 flex flex-col items-start max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-4 h-4 text-sky-400" /> Season Launch 2026
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] text-white">
            Curated Tech & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">
              Modern Lifestyle
            </span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
            Discover precision-engineered electronics, high-fidelity sound, and everyday essentials. Backed by live parcel tracking and real-time order visibility.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="px-7 py-3.5 bg-sky-500 hover:bg-sky-400 text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-2xl shadow-lg shadow-sky-500/30 transition-all hover:scale-105 flex items-center gap-2"
            >
              Shop Collection <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/track-order"
              className="px-6 py-3.5 bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold rounded-2xl backdrop-blur-md transition-colors"
            >
              Track an Order
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-6 text-xs text-slate-400 pt-8 border-t border-slate-800/80 w-full">
            <div>
              <span className="block text-xl font-black text-white">20+</span>
              <span>Premium Brands</span>
            </div>
            <div className="w-px h-8 bg-slate-800" />
            <div>
              <span className="block text-xl font-black text-white">99.8%</span>
              <span>Fulfillment Accuracy</span>
            </div>
            <div className="w-px h-8 bg-slate-800" />
            <div>
              <span className="block text-xl font-black text-white">24/7</span>
              <span>Priority Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="p-5 bg-white border border-slate-200/80 rounded-2xl flex items-center gap-4 shadow-sm hover:border-sky-300 transition-colors">
            <div className="p-3 bg-sky-50 text-sky-600 rounded-xl">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Free Express Delivery</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">On orders over ₹8,400</p>
            </div>
          </div>

          <div className="p-5 bg-white border border-slate-200/80 rounded-2xl flex items-center gap-4 shadow-sm hover:border-emerald-300 transition-colors">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Secure Payment</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">100% Protected Checkout</p>
            </div>
          </div>

          <div className="p-5 bg-white border border-slate-200/80 rounded-2xl flex items-center gap-4 shadow-sm hover:border-amber-300 transition-colors">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">30-Day Guarantee</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Hassle-free return policy</p>
            </div>
          </div>

          <div className="p-5 bg-white border border-slate-200/80 rounded-2xl flex items-center gap-4 shadow-sm hover:border-purple-300 transition-colors">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Real-Time Tracking</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">End-to-end parcel updates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest">Browse by Department</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Popular Categories
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs font-bold text-slate-700 hover:text-sky-600 flex items-center gap-1 group"
          >
            All Categories <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-900 shadow-sm hover:shadow-xl transition-all"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-4 left-3 right-3 text-white">
                <h3 className="text-xs font-bold leading-tight group-hover:text-sky-300 transition-colors">
                  {cat.name}
                </h3>
                <span className="text-[10px] text-slate-400 block mt-1">
                  {cat.product_count || '12+'} Items
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> Trending Now
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Featured Products
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs font-bold text-slate-700 hover:text-sky-600 flex items-center gap-1 group"
          >
            Explore Full Catalog <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-square bg-slate-200 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Flash Sale Promo Banner with Live Countdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-sky-900 via-slate-900 to-indigo-950 text-white overflow-hidden p-8 sm:p-12 shadow-2xl">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold mb-4">
                <Clock className="w-3.5 h-3.5" /> FLASH DEAL OF THE WEEK
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Save Up To 40% On Premium Audio & Smart Wearables
              </h2>
              <p className="mt-3 text-slate-300 text-xs sm:text-sm leading-relaxed">
                Experience studio acoustic clarity and advanced health tracking. Apply coupon <strong className="text-white underline">FLASHSALE</strong> at checkout.
              </p>

              {/* Countdown timer blocks */}
              <div className="mt-6 flex items-center justify-center lg:justify-start gap-3">
                <div className="px-4 py-2 bg-white/10 rounded-xl backdrop-blur-md text-center min-w-[65px]">
                  <span className="block text-2xl font-black text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Hours</span>
                </div>
                <span className="text-xl font-bold text-slate-400">:</span>
                <div className="px-4 py-2 bg-white/10 rounded-xl backdrop-blur-md text-center min-w-[65px]">
                  <span className="block text-2xl font-black text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Mins</span>
                </div>
                <span className="text-xl font-bold text-slate-400">:</span>
                <div className="px-4 py-2 bg-white/10 rounded-xl backdrop-blur-md text-center min-w-[65px]">
                  <span className="block text-2xl font-black text-sky-400">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Secs</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <Link
                to="/shop?category=audio-sound"
                className="px-8 py-4 bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-xl shadow-sky-500/30 transition-all hover:scale-105"
              >
                Claim Flash Deals Now
              </Link>
              <span className="text-xs text-slate-400">Guaranteed authentic items with 1-year warranty</span>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-widest">Verified Buyer Feedback</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Loved By Thousands Of Customers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-sm space-y-4">
            <div className="flex text-amber-400 gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed italic">
              "The MacBook Pro arrived within 2 days! Being able to enter my order number and watch each fulfillment milestone live gave me total peace of mind."
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                alt="Sarah J."
                className="w-9 h-9 rounded-full object-cover"
              />
              <div>
                <h4 className="text-xs font-bold text-slate-900">Sarah Jenkins</h4>
                <p className="text-[10px] text-slate-400">Verified Buyer • Austin, TX</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-sm space-y-4">
            <div className="flex text-amber-400 gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed italic">
              "Hands down the best shopping experience. The Sony XM5 noise canceling headphones are 100% genuine and the WELCOME20 coupon saved me ₹6,720!"
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
                alt="Michael C."
                className="w-9 h-9 rounded-full object-cover"
              />
              <div>
                <h4 className="text-xs font-bold text-slate-900">Michael Chang</h4>
                <p className="text-[10px] text-slate-400">Verified Buyer • Seattle, WA</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-sm space-y-4">
            <div className="flex text-amber-400 gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed italic">
              "The checkout flow is seamless. Instant confirmation, clear carrier tracking number, and customer support answered my inquiry in under 5 minutes."
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
                alt="Emily R."
                className="w-9 h-9 rounded-full object-cover"
              />
              <div>
                <h4 className="text-xs font-bold text-slate-900">Emily Rodriguez</h4>
                <p className="text-[10px] text-slate-400">Verified Buyer • Denver, CO</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
