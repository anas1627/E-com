import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Package, Truck, Copy, Check, Clock, ShieldCheck, AlertCircle } from 'lucide-react';
import api from '../services/api';
import OrderTimeline from '../components/OrderTimeline';

export default function OrderTrackingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [orderQuery, setOrderQuery] = useState(searchParams.get('order') || '');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const param = searchParams.get('order');
    if (param) {
      setOrderQuery(param);
      fetchTrack(param);
    }
  }, [searchParams]);

  const fetchTrack = async (identifier) => {
    if (!identifier.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.trackOrder(identifier.trim());
      if (res.success) {
        setOrder(res.order);
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError(err.message || 'Order not found. Please verify your order identifier.');
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (orderQuery.trim()) {
      setSearchParams({ order: orderQuery.trim() });
      fetchTrack(orderQuery.trim());
    }
  };

  const copyTracking = () => {
    if (order?.tracking_number) {
      navigator.clipboard.writeText(order.tracking_number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm text-center space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-sky-600">Real-Time Logistics</span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Track Your Order
        </h1>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Enter your order reference code (e.g. <strong className="text-slate-800">ORD-2026-98124</strong> or <strong className="text-slate-800">ORD-2026-87102</strong>) to view shipment progress.
        </p>

        <form onSubmit={handleSearch} className="max-w-md mx-auto flex gap-2 pt-2">
          <div className="relative flex-1">
            <input
              type="text"
              required
              placeholder="e.g. ORD-2026-98124"
              value={orderQuery}
              onChange={(e) => setOrderQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-sky-500 font-mono"
            />
            <Package className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs rounded-2xl transition-colors disabled:opacity-50"
          >
            {loading ? 'Searching...' : 'Track'}
          </button>
        </form>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-700 font-semibold max-w-md mx-auto">
            {error}
          </div>
        )}
      </div>

      {/* Order Status Display Card */}
      {order && (
        <div className="space-y-6 animate-fade-in">
          {/* Status Header Overview */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Tracking Order</span>
                <h2 className="text-xl font-mono font-black text-slate-900">{order.order_number}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Placed on {new Date(order.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                  order.order_status === 'Delivered'
                    ? 'bg-emerald-100 text-emerald-700'
                    : order.order_status === 'Cancelled'
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-sky-100 text-sky-700'
                }`}>
                  Status: {order.order_status}
                </span>

                {order.tracking_number && (
                  <button
                    onClick={copyTracking}
                    className="p-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-slate-600 text-xs flex items-center gap-1.5"
                    title="Copy tracking code"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span className="hidden sm:inline font-mono">{order.tracking_number}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Visual Step-by-Step Timeline */}
            <OrderTimeline order={order} />
          </div>

          {/* Delivery & Destination Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Shipping Address */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-2">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Destination Address</h3>
              <p className="text-xs font-bold text-slate-800">{order.customer_name}</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {order.shipping_address?.street}<br />
                {order.shipping_address?.city}, {order.shipping_address?.state} {order.shipping_address?.zip}<br />
                {order.shipping_address?.country}
              </p>
              <p className="text-xs text-slate-400 pt-1">Contact: {order.customer_phone || order.customer_email}</p>
            </div>

            {/* Shipment Logistics */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-2">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Shipping Details</h3>
              <div className="text-xs space-y-1.5 text-slate-600">
                <p>Carrier: <strong className="text-slate-800">OmniCart Global Express</strong></p>
                <p>Payment: <strong className="text-slate-800">{order.payment_method}</strong> ({order.payment_status})</p>
                <p>Estimated Delivery: <strong className="text-sky-700">{order.estimated_delivery || 'In Transit'}</strong></p>
              </div>
            </div>
          </div>

          {/* Ordered Items Table */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Items in Shipment</h3>
            <div className="divide-y divide-slate-100">
              {order.items?.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product_image}
                      alt=""
                      className="w-12 h-12 object-cover rounded-xl border border-slate-200"
                    />
                    <div>
                      <p className="font-bold text-slate-900">{item.product_name}</p>
                      <p className="text-[10px] text-slate-400">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-black text-slate-900">₹{Number(item.total).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-100 flex justify-between text-sm font-black text-slate-900">
              <span>Total Price</span>
              <span>₹{Number(order.total).toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
