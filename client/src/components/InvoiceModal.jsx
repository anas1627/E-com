import React from 'react';
import { X, Printer, ShoppingBag, ShieldCheck } from 'lucide-react';

export default function InvoiceModal({ order, onClose }) {
  if (!order) return null;

  const invoiceNumber = order.invoice_number || `INV-${order.order_number?.replace('ORD-', '') || '2026-001'}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl space-y-6 animate-fade-in text-xs max-h-[95vh] overflow-y-auto print:shadow-none print:p-0">
        {/* Top Actions (hidden on print) */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 print:hidden">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Official Invoice Receipt</span>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-4 h-4" /> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Invoice Printable Sheet */}
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between pb-6 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-900">OmniCart Retail Pvt. Ltd.</h1>
                <p className="text-[10px] text-slate-400">MG Road, Tech Park, Bengaluru</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-lg font-black font-mono text-purple-700 block">{invoiceNumber}</span>
              <p className="text-slate-500 text-[11px]">
                Date: {new Date(order.created_at || Date.now()).toLocaleDateString()}
              </p>
              <p className="text-slate-500 text-[11px] font-mono">Order Ref: {order.order_number}</p>
            </div>
          </div>

          {/* Customer & Payment Meta */}
          <div className="grid grid-cols-2 gap-6 p-4 bg-slate-50 rounded-2xl">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Billed & Shipped To</span>
              <h4 className="font-bold text-slate-900">{order.customer_name}</h4>
              <p className="text-slate-600 leading-relaxed mt-0.5">
                {order.shipping_address?.street || 'Customer Address'}<br />
                {order.shipping_address?.city}, {order.shipping_address?.state} {order.shipping_address?.zip}<br />
                {order.shipping_address?.country}
              </p>
              <p className="text-slate-400 mt-1">{order.customer_email}</p>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Payment Information</span>
              <p>Payment Method: <strong className="text-slate-900">{order.payment_method}</strong></p>
              <p>Payment Status: <strong className="text-emerald-600">{order.payment_status}</strong></p>
              <p>Fulfillment: <strong className="text-sky-600">{order.order_status}</strong></p>
              {order.tracking_number && (
                <p>Tracking Code: <strong className="font-mono text-slate-800">{order.tracking_number}</strong></p>
              )}
            </div>
          </div>

          {/* Items Table */}
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-2.5">Item Description</th>
                <th className="py-2.5 text-center">Qty</th>
                <th className="py-2.5 text-right">Unit Price</th>
                <th className="py-2.5 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {order.items?.map((it, idx) => (
                <tr key={idx}>
                  <td className="py-3 font-semibold text-slate-800">{it.product_name}</td>
                  <td className="py-3 text-center">{it.quantity}</td>
                  <td className="py-3 text-right font-mono">₹{Number(it.price).toFixed(2)}</td>
                  <td className="py-3 text-right font-mono font-bold text-slate-900">₹{Number(it.total).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Financial Breakdown */}
          <div className="border-t border-slate-200 pt-4 flex justify-end">
            <div className="w-64 space-y-1.5 text-right">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal:</span>
                <span className="font-mono">₹{Number(order.subtotal).toFixed(2)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Discount Applied:</span>
                  <span className="font-mono">-₹{Number(order.discount).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-500">
                <span>Shipping:</span>
                <span className="font-mono">₹{Number(order.shipping_fee).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Sales Tax:</span>
                <span className="font-mono">₹{Number(order.tax).toFixed(2)}</span>
              </div>
              <div className="border-t border-slate-300 pt-2 flex justify-between text-base font-black text-slate-900">
                <span>Total Amount:</span>
                <span className="font-mono">₹{Number(order.total).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Footer Statement */}
          <div className="border-t border-slate-100 pt-4 text-center text-slate-400 text-[10px] space-y-1">
            <p>Thank you for shopping with OmniCart. For inquiries, contact support@omnicart.in.</p>
            <p className="flex items-center justify-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              Verified Electronic Transaction • Authentic Purchase Receipt
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
