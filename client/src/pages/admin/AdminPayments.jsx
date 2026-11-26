import React, { useState, useEffect } from 'react';
import { CreditCard, Trash2, Search, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import api from '../../services/api';

export default function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminPayments();
      if (res.success) {
        setPayments(res.payments);
      }
    } catch (err) {
      console.error('Failed to load payments:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this payment transaction record?')) return;
    try {
      const res = await api.deletePayment(id);
      if (res.success) {
        setPayments(prev => prev.filter(p => p.id !== id));
      }
    } catch (err) {
      alert(err.message || 'Failed to delete payment');
    }
  };

  const filtered = payments.filter(p =>
    (p.invoice_number && p.invoice_number.toLowerCase().includes(search.toLowerCase())) ||
    (p.order_number && p.order_number.toLowerCase().includes(search.toLowerCase())) ||
    (p.customer_name && p.customer_name.toLowerCase().includes(search.toLowerCase())) ||
    (p.payment_mode && p.payment_mode.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">All Payments & Transactions</h1>
        <p className="text-xs text-slate-500 mt-1">Review verified payment transactions, invoice numbers, and gateway methods</p>
      </div>

      {/* Search Bar */}
      <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by invoice number, order ID, customer name or payment mode..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-500 font-mono"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-6">Invoice #</th>
                <th className="py-3.5 px-4">Order Ref</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Payment Mode</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-6">Timestamp</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">Loading payment records...</td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">No payment records found.</td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50">
                    <td className="py-4 px-6 font-mono font-bold text-purple-700">
                      {p.invoice_number || `INV-${p.id}`}
                    </td>
                    <td className="py-4 px-4 font-mono font-bold text-slate-900">
                      {p.order_number || `ORD-#${p.order_id}`}
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-bold text-slate-900 block">{p.customer_name || 'Customer'}</span>
                      <span className="text-[10px] text-slate-400">{p.customer_email}</span>
                    </td>
                    <td className="py-4 px-4 font-black text-slate-900">
                      ₹{Number(p.amount).toFixed(2)}
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-800 rounded-lg font-semibold text-[11px] inline-flex items-center gap-1">
                        <CreditCard className="w-3 h-3 text-slate-500" />
                        {p.payment_mode}
                      </span>
                      {p.transaction_id && (
                        <span className="block text-[9px] font-mono text-slate-400 mt-0.5">
                          {p.transaction_id}
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold text-[10px] rounded-full">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        {p.status || 'Success'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-500">
                      {new Date(p.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Delete payment record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
