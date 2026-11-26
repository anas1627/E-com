import React, { useState, useEffect } from 'react';
import { Tag, Plus, Trash2, Percent } from 'lucide-react';
import api from '../../services/api';

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState('percentage');
  const [discountValue, setDiscountValue] = useState('');
  const [minPurchase, setMinPurchase] = useState('0');

  useEffect(() => {
    loadCoupons();
  }, []);

  const loadCoupons = async () => {
    setLoading(true);
    try {
      const res = await api.getCoupons();
      if (res.success) {
        setCoupons(res.coupons);
      }
    } catch (err) {
      console.error('Failed to load coupons:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    if (!code.trim() || !discountValue) return;

    try {
      const res = await api.createCoupon({
        code: code.trim().toUpperCase(),
        discount_type: discountType,
        discount_value: Number(discountValue),
        min_purchase: Number(minPurchase) || 0
      });
      if (res.success) {
        setCode('');
        setDiscountValue('');
        setMinPurchase('0');
        loadCoupons();
      }
    } catch (err) {
      alert(err.message || 'Failed to create coupon');
    }
  };

  const handleDeleteCoupon = async (id) => {
    if (!window.confirm('Delete this coupon?')) return;
    try {
      const res = await api.deleteCoupon(id);
      if (res.success) {
        setCoupons(prev => prev.filter(c => c.id !== id));
      }
    } catch (err) {
      alert(err.message || 'Failed to delete coupon');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Promotions & Coupons</h1>
        <p className="text-xs text-slate-500 mt-1">Configure checkout discount codes and promotional campaigns</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Create Coupon Form */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Percent className="w-4 h-4 text-purple-600" /> Create Promo Code
          </h2>

          <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Coupon Code *</label>
              <input
                type="text"
                required
                placeholder="e.g. FLASH50"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl uppercase font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Discount Type *</label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="percentage">Percentage Off (%)</option>
                <option value="fixed">Fixed Rupee Off (₹)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Discount Value *</label>
              <input
                type="number"
                required
                placeholder="e.g. 20 (for 20% or ₹20)"
                value={discountValue}
                onChange={(e) => setDiscountValue(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Minimum Cart Subtotal (₹)</label>
              <input
                type="number"
                value={minPurchase}
                onChange={(e) => setMinPurchase(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-colors shadow-md"
            >
              Add Coupon Code
            </button>
          </form>
        </div>

        {/* Existing Coupons List */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900">Active Coupons ({coupons.length})</h2>

          <div className="divide-y divide-slate-100">
            {loading ? (
              <p className="py-6 text-center text-xs text-slate-400">Loading coupons...</p>
            ) : coupons.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-400">No active coupons found.</p>
            ) : (
              coupons.map((c) => (
                <div key={c.id} className="py-3.5 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-mono font-bold text-slate-900 text-sm bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded-lg border border-purple-200 inline-block">
                      {c.code}
                    </span>
                    <p className="text-slate-500 mt-1">
                      {c.discount_type === 'percentage' ? `${c.discount_value}% Discount` : `₹${c.discount_value} Flat Discount`} • Min Purchase: ₹{Number(c.min_purchase).toFixed(2)}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteCoupon(c.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                    title="Delete Coupon"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
