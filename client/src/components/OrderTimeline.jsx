import React from 'react';
import { Check, Clock, Package, Truck, Home, AlertCircle } from 'lucide-react';

export default function OrderTimeline({ order }) {
  if (!order) return null;

  const isCancelled = order.order_status === 'Cancelled';

  const milestones = [
    {
      title: 'Order Placed',
      description: 'Order received & recorded in system',
      key: 'Confirmed',
      icon: Clock,
      date: order.created_at ? new Date(order.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Done'
    },
    {
      title: 'Payment Confirmed',
      description: order.payment_status === 'Paid' ? 'Payment processed successfully' : 'Payment pending on delivery',
      key: 'Confirmed',
      icon: Check,
      date: order.payment_status === 'Paid' ? 'Verified' : 'Pending'
    },
    {
      title: 'Processing & Packing',
      description: 'Items sorted, quality verified, and packaged',
      key: 'Processing',
      icon: Package,
      date: 'Fulfillment Hub'
    },
    {
      title: 'Shipped & In Transit',
      description: order.tracking_number ? `Carrier tracking: ${order.tracking_number}` : 'Handed to express logistics',
      key: 'Shipped',
      icon: Truck,
      date: order.estimated_delivery ? `Est: ${order.estimated_delivery}` : null
    },
    {
      title: 'Delivered',
      description: 'Delivered to your shipping address',
      key: 'Delivered',
      icon: Home,
      date: order.order_status === 'Delivered' ? 'Completed' : null
    }
  ];

  const statusHierarchy = {
    'Pending': 1,
    'Confirmed': 2,
    'Processing': 3,
    'Shipped': 4,
    'Delivered': 5,
    'Cancelled': 0
  };

  const currentLevel = statusHierarchy[order.order_status] || 1;

  if (isCancelled) {
    return (
      <div className="p-5 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-3 text-rose-800">
        <AlertCircle className="w-6 h-6 text-rose-600 flex-shrink-0" />
        <div>
          <h4 className="text-sm font-bold">This Order was Cancelled</h4>
          <p className="text-xs text-rose-600 mt-0.5">
            The order was cancelled and inventory has been returned to stock. If paid, your refund is being processed.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-4">
      <div className="relative">
        {/* Horizontal Bar for Desktop */}
        <div className="hidden sm:block absolute top-6 left-12 right-12 h-1 bg-slate-200 -z-0">
          <div
            className="h-full bg-emerald-500 transition-all duration-700"
            style={{
              width: `${Math.min(100, Math.max(0, ((currentLevel - 1) / (milestones.length - 1)) * 100))}%`
            }}
          />
        </div>

        {/* Milestones list */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 sm:gap-2 relative z-10">
          {milestones.map((m, index) => {
            const stepLevel = index + 1;
            const isCompleted = currentLevel >= stepLevel;
            const isCurrent = currentLevel === stepLevel;
            const Icon = m.icon;

            return (
              <div key={index} className="flex sm:flex-col items-start sm:items-center gap-4 sm:gap-2 sm:text-center">
                {/* Node circle */}
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm transition-all duration-300 ${
                    isCompleted
                      ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                      : isCurrent
                      ? 'bg-sky-600 text-white ring-4 ring-sky-100 animate-pulse'
                      : 'bg-white border-2 border-slate-200 text-slate-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                {/* Details */}
                <div className="flex-1">
                  <h4
                    className={`text-xs font-bold ${
                      isCompleted || isCurrent ? 'text-slate-900' : 'text-slate-400'
                    }`}
                  >
                    {m.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 sm:max-w-[130px] sm:mx-auto">
                    {m.description}
                  </p>
                  {m.date && (
                    <span className="inline-block mt-1 text-[10px] font-semibold text-slate-400">
                      {m.date}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
