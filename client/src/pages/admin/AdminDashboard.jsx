import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  TrendingUp,
  Tag
} from 'lucide-react';
import api from '../../services/api';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await api.getAdminStats();
        if (res.success) {
          setData(res);
        }
      } catch (err) {
        console.error('Failed to load admin stats:', err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (loading) {
    return <div className="p-12 text-center text-xs text-slate-400">Loading admin dashboard analytics...</div>;
  }

  const { stats, recentOrders, categoryStats, lowStockItems } = data || {};

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Admin Overview</h1>
        <p className="text-xs text-slate-500 mt-1">Real-time store metrics, fulfillment pipeline, and catalog health</p>
      </div>

      {/* Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Total Revenue */}
        <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Revenue</span>
            <h3 className="text-2xl font-black text-slate-900 mt-1">₹{stats?.totalRevenue?.toFixed(2) || '0.00'}</h3>
            <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" /> +18.4% from last month
            </span>
          </div>
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        {/* Total Orders */}
        <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Orders</span>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{stats?.totalOrders || 0}</h3>
            <span className="text-[11px] text-sky-600 font-bold flex items-center gap-1 mt-1">
              <Clock className="w-3 h-3" /> {stats?.pendingOrders || 0} pending processing
            </span>
          </div>
          <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-2xl flex items-center justify-center">
            <ShoppingCart className="w-6 h-6" />
          </div>
        </div>

        {/* Total Catalog Products */}
        <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Live Products</span>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{stats?.totalProducts || 0}</h3>
            <span className="text-[11px] text-purple-600 font-semibold flex items-center gap-1 mt-1">
              Active in storefront
            </span>
          </div>
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
        </div>

        {/* Total Customers */}
        <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Registered Shoppers</span>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{stats?.totalCustomers || 0}</h3>
            <span className="text-[11px] text-slate-500 font-semibold flex items-center gap-1 mt-1">
              Active buyer accounts
            </span>
          </div>
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Two Column Layout: Recent Orders & Inventory Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders List (2 Columns) */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Recent Customer Orders</h2>
              <p className="text-xs text-slate-500">Live order status and fulfillment pipeline</p>
            </div>
            <Link
              to="/admin/orders"
              className="text-xs font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1"
            >
              Manage Orders <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="pb-3">Order Number</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Payment</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentOrders && recentOrders.length > 0 ? (
                  recentOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-slate-50/50">
                      <td className="py-3.5 font-mono font-bold text-slate-900">{ord.order_number}</td>
                      <td className="py-3.5 font-semibold text-slate-700">{ord.customer_name}</td>
                      <td className="py-3.5 font-black text-slate-900">₹{Number(ord.total).toFixed(2)}</td>
                      <td className="py-3.5">
                        <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                          ord.payment_status === 'Paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {ord.payment_status}
                        </span>
                      </td>
                      <td className="py-3.5">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                          ord.order_status === 'Delivered'
                            ? 'bg-emerald-100 text-emerald-800'
                            : ord.order_status === 'Cancelled'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-sky-100 text-sky-800'
                        }`}>
                          {ord.order_status}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        <Link
                          to={`/track-order?order=${ord.order_number}`}
                          className="text-purple-600 hover:text-purple-800 font-bold text-[11px]"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-slate-400">No orders recorded yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Low Stock Alert & Category Breakdown */}
        <div className="space-y-6">
          {/* Low Stock Warning Box */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-rose-600">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <h3 className="text-sm font-bold text-slate-900">Inventory Alerts</h3>
            </div>
            <p className="text-xs text-slate-500">Products with 10 or fewer units in stock</p>

            <div className="divide-y divide-slate-100">
              {lowStockItems && lowStockItems.length > 0 ? (
                lowStockItems.map((item) => (
                  <div key={item.id} className="py-2.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5 min-w-0 pr-2">
                      <img
                        src={item.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                        alt=""
                        className="w-8 h-8 rounded-lg object-cover border border-slate-200 flex-shrink-0"
                      />
                      <span className="font-semibold text-slate-800 truncate">{item.name}</span>
                    </div>
                    <span className="px-2 py-0.5 bg-rose-50 text-rose-700 font-bold rounded-md text-[10px] flex-shrink-0">
                      {item.stock} left
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 py-3">All inventory stocks are healthy!</p>
              )}
            </div>

            <Link
              to="/admin/products"
              className="block text-center py-2 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition-colors"
            >
              Restock Products
            </Link>
          </div>

          {/* Category Breakdown */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Catalog Distribution</h3>
            <div className="space-y-2">
              {categoryStats && categoryStats.map((cat, i) => (
                <div key={i} className="flex items-center justify-between text-xs text-slate-600">
                  <span>{cat.name}</span>
                  <span className="font-bold text-slate-900">{cat.product_count} items</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
