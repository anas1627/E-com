import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { CheckCircle2, ArrowRight, Printer, Package, Truck, ShieldCheck } from 'lucide-react';
import api from '../services/api';

export default function OrderSuccessPage() {
  const { orderNumber } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fire celebratory confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    async function fetchOrder() {
      try {
        const res = await api.trackOrder(orderNumber);
        if (res.success) {
          setOrder(res.order);
        }
      } catch (err) {
        console.error('Failed to load confirmed order:', err);
      } finally {
        setLoading(false);
      }
    }

    if (orderNumber) {
      fetchOrder();
    }
  }, [orderNumber]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      {/* Success Hero Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 text-center shadow-sm space-y-4">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md shadow-emerald-500/20">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-full">
          ORDER CONFIRMED
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Thank you for your order!
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          We have received your purchase and sent a confirmation receipt to{' '}
          <strong className="text-slate-900">{order?.customer_email || 'your email'}</strong>.
        </p>

        {/* Order Details Badge */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-semibold">Order Reference</span>
            <span className="font-mono font-bold text-slate-900">{orderNumber}</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-semibold">Payment Status</span>
            <span className="font-bold text-emerald-600">{order?.payment_status || 'Paid'}</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-semibold">Estimated Delivery</span>
            <span className="font-bold text-sky-600">{order?.estimated_delivery || '3-5 Business Days'}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
          <Link
            to={`/track-order?order=${orderNumber}`}
            className="px-6 py-3.5 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-lg shadow-sky-600/30 transition-all flex items-center gap-2 hover:scale-105"
          >
            Track Parcel Milestone <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            onClick={() => window.print()}
            className="px-5 py-3.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-2xl transition-colors flex items-center gap-2"
          >
            <Printer className="w-4 h-4" /> Print Receipt
          </button>
        </div>
      </div>

      {/* Ordered Items Summary */}
      {order && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
            Purchased Products ({order.items?.length || 0})
          </h2>

          <div className="divide-y divide-slate-100">
            {order.items?.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={item.product_image}
                    alt=""
                    className="w-12 h-12 object-cover rounded-xl border border-slate-200 bg-slate-50"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900">{item.product_name}</h4>
                    <p className="text-[10px] text-slate-400">Quantity: {item.quantity} × ₹{Number(item.price).toFixed(2)}</p>
                  </div>
                </div>
                <span className="font-black text-slate-900">₹{Number(item.total).toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Financial Breakdown */}
          <div className="border-t border-slate-200 pt-4 space-y-1.5 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">₹{Number(order.subtotal).toFixed(2)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Discount</span>
                <span className="font-semibold">-₹{Number(order.discount).toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping Fee</span>
              <span className="font-semibold text-slate-900">₹{Number(order.shipping_fee).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span className="font-semibold text-slate-900">₹{Number(order.tax).toFixed(2)}</span>
            </div>
            <div className="border-t border-slate-200 pt-2 flex justify-between text-base font-black text-slate-900">
              <span>Total Paid</span>
              <span>₹{Number(order.total).toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
