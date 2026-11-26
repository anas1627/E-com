import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  CreditCard,
  Truck,
  ShieldCheck,
  CheckCircle,
  Lock,
  ArrowRight,
  ShoppingBag,
  DollarSign,
  QrCode,
  Building2
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function CheckoutPage() {
  const { cartItems, subtotal, discountAmount, shippingFee, tax, grandTotal, appliedCoupon, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    fullName: user?.name || 'Sarah Jenkins',
    email: user?.email || 'user@shop.com',
    phone: '+1 (555) 234-5678',
    street: '742 Evergreen Terrace',
    city: 'Springfield',
    state: 'OR',
    zip: '97477',
    country: 'United States',
    paymentMethod: 'Credit Card',
    notes: ''
  });

  // Mock Card Details
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '4242 •••• •••• 4242',
    cardExpiry: '12/28',
    cardCvc: '888',
    cardName: user?.name || 'Sarah Jenkins'
  });

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Your cart is empty</h2>
        <p className="text-xs text-slate-500">Please add items to your cart before proceeding to checkout.</p>
        <Link to="/shop" className="inline-block px-5 py-2.5 bg-sky-600 text-white text-xs font-bold rounded-xl">
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const orderPayload = {
        customerName: formData.fullName,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        shippingAddress: {
          fullName: formData.fullName,
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zip: formData.zip,
          country: formData.country,
          phone: formData.phone
        },
        items: cartItems.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          image: item.image
        })),
        paymentMethod: formData.paymentMethod,
        couponCode: appliedCoupon?.code,
        notes: formData.notes
      };

      const res = await api.createOrder(orderPayload);
      if (res.success) {
        clearCart();
        navigate(`/order-success/${res.order.order_number}`);
      }
    } catch (err) {
      console.error('Order placement failed:', err);
      setError(err.message || 'Failed to place order. Please check your information and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Express Checkout</h1>
        <p className="text-xs text-slate-500 mt-1">Complete your order with encrypted SSL protection</p>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-700 font-semibold">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Left Form: Customer & Shipping & Payment */}
        <div className="lg:col-span-2 space-y-8">
          {/* Section 1: Contact Information */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 text-xs flex items-center justify-center font-bold">1</span>
              Contact Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Shipping Address */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 text-xs flex items-center justify-center font-bold">2</span>
              Shipping Destination
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Street Address *</label>
                <input
                  type="text"
                  name="street"
                  required
                  value={formData.street}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">City *</label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">State / Province *</label>
                <input
                  type="text"
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">ZIP / Postal Code *</label>
                <input
                  type="text"
                  name="zip"
                  required
                  value={formData.zip}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Country *</label>
                <input
                  type="text"
                  name="country"
                  required
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Payment Method */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 text-xs flex items-center justify-center font-bold">3</span>
              Payment Method
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <label
                className={`p-3.5 border rounded-2xl cursor-pointer flex flex-col gap-1.5 transition-all ${
                  formData.paymentMethod === 'Credit Card'
                    ? 'border-sky-600 bg-sky-50/50 ring-2 ring-sky-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Credit Card"
                  checked={formData.paymentMethod === 'Credit Card'}
                  onChange={handleChange}
                  className="sr-only"
                />
                <CreditCard className="w-5 h-5 text-sky-600" />
                <span className="text-xs font-bold text-slate-900">Card</span>
                <span className="text-[10px] text-slate-500">Visa, MC, Amex</span>
              </label>

              <label
                className={`p-3.5 border rounded-2xl cursor-pointer flex flex-col gap-1.5 transition-all ${
                  formData.paymentMethod === 'UPI / Razorpay'
                    ? 'border-sky-600 bg-sky-50/50 ring-2 ring-sky-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="UPI / Razorpay"
                  checked={formData.paymentMethod === 'UPI / Razorpay'}
                  onChange={handleChange}
                  className="sr-only"
                />
                <QrCode className="w-5 h-5 text-purple-600" />
                <span className="text-xs font-bold text-slate-900">UPI / QR</span>
                <span className="text-[10px] text-slate-500">Instant scan</span>
              </label>

              <label
                className={`p-3.5 border rounded-2xl cursor-pointer flex flex-col gap-1.5 transition-all ${
                  formData.paymentMethod === 'NetBanking'
                    ? 'border-sky-600 bg-sky-50/50 ring-2 ring-sky-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="NetBanking"
                  checked={formData.paymentMethod === 'NetBanking'}
                  onChange={handleChange}
                  className="sr-only"
                />
                <Building2 className="w-5 h-5 text-blue-600" />
                <span className="text-xs font-bold text-slate-900">NetBanking</span>
                <span className="text-[10px] text-slate-500">All major banks</span>
              </label>

              <label
                className={`p-3.5 border rounded-2xl cursor-pointer flex flex-col gap-1.5 transition-all ${
                  formData.paymentMethod === 'Cash on Delivery'
                    ? 'border-sky-600 bg-sky-50/50 ring-2 ring-sky-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Cash on Delivery"
                  checked={formData.paymentMethod === 'Cash on Delivery'}
                  onChange={handleChange}
                  className="sr-only"
                />
                <DollarSign className="w-5 h-5 text-emerald-600" />
                <span className="text-xs font-bold text-slate-900">Cash (COD)</span>
                <span className="text-[10px] text-slate-500">Doorstep delivery</span>
              </label>
            </div>

            {/* Credit Card Interactive Preview */}
            {formData.paymentMethod === 'Credit Card' && (
              <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-3 text-xs mt-3">
                <div className="flex justify-between items-center text-slate-400">
                  <span className="uppercase text-[10px] tracking-widest font-bold">Simulated Card Gateway</span>
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="space-y-1">
                  <p className="text-slate-400 text-[10px]">Card Number</p>
                  <p className="font-mono text-sm tracking-widest">{cardDetails.cardNumber}</p>
                </div>
                <div className="flex justify-between text-[11px] text-slate-300 pt-2 border-t border-slate-800">
                  <span>Cardholder: <strong>{cardDetails.cardName}</strong></span>
                  <span>Expires: <strong>{cardDetails.cardExpiry}</strong></span>
                </div>
              </div>
            )}

            {/* UPI / Razorpay Mock QR View */}
            {formData.paymentMethod === 'UPI / Razorpay' && (
              <div className="p-4 bg-purple-50/80 border border-purple-200 rounded-2xl flex flex-col sm:flex-row items-center gap-4 text-xs mt-3">
                <div className="w-24 h-24 bg-white p-2 border border-purple-200 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                  <QrCode className="w-16 h-16 text-purple-700" />
                </div>
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-[10px] uppercase font-bold text-purple-600 tracking-wider">Fast UPI Transfer</span>
                  <h4 className="font-bold text-slate-900 text-sm">Scan to Pay ₹{grandTotal.toFixed(2)}</h4>
                  <p className="text-slate-500 text-[11px]">UPI ID: <strong className="font-mono text-purple-800">nexstore@upi</strong></p>
                  <p className="text-[10px] text-slate-400">Instant validation via payment webhook simulation.</p>
                </div>
              </div>
            )}

            {/* NetBanking View */}
            {formData.paymentMethod === 'NetBanking' && (
              <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-2xl space-y-2 text-xs mt-3">
                <label className="block font-semibold text-slate-800">Select Financial Institution</label>
                <select className="w-full p-2.5 bg-white border border-blue-200 rounded-xl font-medium text-slate-800">
                  <option>Chase Bank (Online Banking)</option>
                  <option>Bank of America</option>
                  <option>Wells Fargo</option>
                  <option>Citibank</option>
                  <option>HDFC Bank</option>
                  <option>State Bank of India (SBI)</option>
                  <option>ICICI Bank</option>
                </select>
                <p className="text-[10px] text-slate-500">You will be securely redirected to complete payment authentication.</p>
              </div>
            )}

            {/* Cash on Delivery View */}
            {formData.paymentMethod === 'Cash on Delivery' && (
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-1 text-xs mt-3">
                <h4 className="font-bold text-emerald-900">Pay Cash upon Parcel Delivery</h4>
                <p className="text-slate-600 text-[11px]">
                  Please have the exact cash amount (₹{grandTotal.toFixed(2)}) ready for the delivery courier. Your order will be placed as <span className="font-bold text-amber-600">Payment: Pending</span> until delivered.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Order Summary */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-4">
            Items in Order ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})
          </h2>

          {/* Items Preview */}
          <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 pr-1">
            {cartItems.map((item) => (
              <div key={item.id} className="py-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5 min-w-0 pr-2">
                  <img
                    src={item.image}
                    alt=""
                    className="w-10 h-10 object-cover rounded-xl border border-slate-200 flex-shrink-0"
                  />
                  <div className="truncate">
                    <p className="font-bold text-slate-800 truncate">{item.name}</p>
                    <p className="text-[10px] text-slate-400">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-black text-slate-900 flex-shrink-0">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* Cost Summary */}
          <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">₹{subtotal.toFixed(2)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Coupon ({appliedCoupon?.code})</span>
                <span className="font-semibold">-₹{discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-semibold text-slate-900">
                {shippingFee === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `₹${shippingFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Taxes (8%)</span>
              <span className="font-semibold text-slate-900">₹{tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-slate-200 pt-3 flex justify-between text-base font-black text-slate-900">
              <span>Grand Total</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-xl shadow-sky-600/30 transition-all flex items-center justify-center gap-2 hover:scale-[1.01] disabled:opacity-50"
          >
            {loading ? 'Processing Order...' : (
              <>
                Place Order (₹{grandTotal.toFixed(2)}) <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <p className="text-[10px] text-center text-slate-400">
            By placing this order, you agree to our Terms of Sale and Return Policies.
          </p>
        </div>
      </form>
    </div>
  );
}
