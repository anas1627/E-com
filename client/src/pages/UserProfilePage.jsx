import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import {
  User,
  Package,
  Heart,
  Truck,
  RotateCcw,
  CheckCircle,
  XCircle,
  Clock,
  ArrowRight,
  LogOut,
  ShoppingBag,
  ShieldCheck,
  FileText,
  Lock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import api from '../services/api';
import InvoiceModal from '../components/InvoiceModal';

export default function UserProfilePage() {
  const { user, logout, updateProfile } = useAuth();
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeTab = searchParams.get('tab') || 'orders'; // 'orders', 'profile', 'wishlist'

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // Profile Form state
  const [name, setName] = useState(user?.name || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [updating, setUpdating] = useState(false);
  const [updateMsg, setUpdateMsg] = useState(null);

  // Invoice Modal & Password State
  const [invoiceOrder, setInvoiceOrder] = useState(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwMsg, setPwMsg] = useState(null);
  const [changingPw, setChangingPw] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setPwMsg({ type: 'error', text: 'New passwords do not match' });
      return;
    }
    setChangingPw(true);
    setPwMsg(null);
    try {
      const res = await api.changePassword({ currentPassword, newPassword });
      if (res.success) {
        setPwMsg({ type: 'success', text: res.message });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      setPwMsg({ type: 'error', text: err.message || 'Failed to change password' });
    } finally {
      setChangingPw(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    setName(user.name);
    setAvatar(user.avatar || '');
    loadOrders();
  }, [user]);

  const loadOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await api.getMyOrders();
      if (res.success) {
        setOrders(res.orders);
      }
    } catch (err) {
      console.error('Failed to load user orders:', err);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    try {
      const res = await api.cancelOrder(orderId);
      if (res.success) {
        alert(res.message);
        loadOrders();
      }
    } catch (err) {
      alert(err.message || 'Failed to cancel order');
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setUpdateMsg(null);
    try {
      const res = await updateProfile({ name, avatar });
      if (res.success) {
        setUpdateMsg('Profile updated successfully!');
      }
    } catch (err) {
      setUpdateMsg('Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* User Header Profile Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <img
            src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=0284c7&color=fff`}
            alt={user.name}
            className="w-16 h-16 rounded-full object-cover ring-4 ring-sky-500/20 shadow-md"
          />
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <h1 className="text-xl font-bold text-slate-900">{user.name}</h1>
              {user.role === 'admin' && (
                <span className="px-2 py-0.5 bg-purple-100 text-purple-700 font-bold text-[10px] rounded-md">
                  Admin
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">{user.email}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Member since {new Date(user.created_at).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user.role === 'admin' && (
            <Link
              to="/admin"
              className="px-4 py-2 bg-purple-50 text-purple-700 hover:bg-purple-100 font-bold text-xs rounded-xl border border-purple-200 transition-colors"
            >
              Admin Dashboard
            </Link>
          )}
          <button
            onClick={logout}
            className="px-4 py-2 border border-slate-200 text-slate-700 hover:text-rose-600 hover:bg-rose-50 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex border-b border-slate-200 gap-6 text-xs sm:text-sm font-bold">
        <button
          onClick={() => setSearchParams({ tab: 'orders' })}
          className={`pb-3 flex items-center gap-2 transition-colors relative ${
            activeTab === 'orders' ? 'text-sky-600' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Package className="w-4 h-4" /> My Orders ({orders.length})
          {activeTab === 'orders' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-600" />}
        </button>

        <button
          onClick={() => setSearchParams({ tab: 'wishlist' })}
          className={`pb-3 flex items-center gap-2 transition-colors relative ${
            activeTab === 'wishlist' ? 'text-sky-600' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Heart className="w-4 h-4" /> Saved Wishlist ({wishlist.length})
          {activeTab === 'wishlist' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-600" />}
        </button>

        <button
          onClick={() => setSearchParams({ tab: 'profile' })}
          className={`pb-3 flex items-center gap-2 transition-colors relative ${
            activeTab === 'profile' ? 'text-sky-600' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <User className="w-4 h-4" /> Profile Settings
          {activeTab === 'profile' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-600" />}
        </button>

        <button
          onClick={() => setSearchParams({ tab: 'security' })}
          className={`pb-3 flex items-center gap-2 transition-colors relative ${
            activeTab === 'security' ? 'text-sky-600' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Lock className="w-4 h-4" /> Change Password
          {activeTab === 'security' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-600" />}
        </button>
      </div>

      {/* Tab 1: Orders History */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {loadingOrders ? (
            <div className="p-8 text-center text-xs text-slate-400">Loading your purchase history...</div>
          ) : orders.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-3">
              <Package className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">You haven't placed any orders yet</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Once you order items, you can track packaging, courier transit, and delivery progress right here.
              </p>
              <Link to="/shop" className="inline-block mt-3 px-5 py-2.5 bg-sky-600 text-white font-bold text-xs rounded-xl">
                Explore Store
              </Link>
            </div>
          ) : (
            orders.map((ord) => (
              <div
                key={ord.id}
                className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4 hover:border-slate-300 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Order Reference</span>
                    <h3 className="font-mono font-bold text-slate-900 text-sm">{ord.order_number}</h3>
                    <p className="text-[11px] text-slate-500">
                      {new Date(ord.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} • {ord.total_items} items
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      ord.order_status === 'Delivered'
                        ? 'bg-emerald-100 text-emerald-700'
                        : ord.order_status === 'Cancelled'
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-sky-100 text-sky-700'
                    }`}>
                      {ord.order_status}
                    </span>
                    <span className="text-base font-black text-slate-900">₹{Number(ord.total).toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 text-xs pt-2">
                  <div className="text-slate-500">
                    Carrier Tracking: <strong className="font-mono text-slate-800">{ord.tracking_number || 'Preparing'}</strong>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setInvoiceOrder(ord)}
                      className="px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5"
                      title="View printable invoice"
                    >
                      <FileText className="w-3.5 h-3.5 text-purple-600" /> Invoice Receipt
                    </button>

                    <Link
                      to={`/track-order?order=${ord.order_number}`}
                      className="px-4 py-2 bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5"
                    >
                      <Truck className="w-3.5 h-3.5" /> Track Milestone
                    </Link>

                    {ord.order_status === 'Pending' && (
                      <button
                        onClick={() => handleCancelOrder(ord.id)}
                        className="px-3 py-2 border border-rose-200 text-rose-600 hover:bg-rose-50 font-bold text-xs rounded-xl transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Saved Wishlist */}
      {activeTab === 'wishlist' && (
        <div>
          {wishlist.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-3">
              <Heart className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">Your wishlist is empty</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Tap the heart icon on any product to save it here for later.
              </p>
              <Link to="/shop" className="inline-block mt-3 px-5 py-2.5 bg-sky-600 text-white font-bold text-xs rounded-xl">
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlist.map((item) => (
                <div key={item.id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm flex flex-col p-4 space-y-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full aspect-square object-cover rounded-2xl bg-slate-100"
                  />
                  <div className="flex-1">
                    <Link
                      to={`/product/${item.slug || item.id}`}
                      className="text-xs font-bold text-slate-900 hover:text-sky-600 line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm font-black text-slate-900 mt-1">₹{Number(item.price).toFixed(2)}</p>
                  </div>
                  <div className="flex gap-2 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => addToCart(item, 1)}
                      className="flex-1 py-2 bg-slate-900 hover:bg-sky-600 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Move to Cart
                    </button>
                    <button
                      onClick={() => toggleWishlist(item)}
                      className="p-2 border border-slate-200 hover:bg-rose-50 hover:text-rose-600 text-slate-400 rounded-xl"
                      title="Remove"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Profile Settings Form */}
      {activeTab === 'profile' && (
        <div className="max-w-xl bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Edit Profile Info</h2>

          {updateMsg && (
            <div className="p-3 bg-sky-50 border border-sky-200 rounded-2xl text-xs font-semibold text-sky-800">
              {updateMsg}
            </div>
          )}

          <form onSubmit={handleProfileSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Your Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                disabled
                value={user.email}
                className="w-full p-2.5 bg-slate-100 border border-slate-200 rounded-xl text-slate-400 cursor-not-allowed"
              />
              <span className="text-[10px] text-slate-400">Email cannot be changed directly</span>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Avatar Image URL</label>
              <input
                type="url"
                placeholder="https://..."
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
              />
            </div>

            <button
              type="submit"
              disabled={updating}
              className="py-3 px-6 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-sky-600/20 disabled:opacity-50"
            >
              {updating ? 'Saving Changes...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>
      )}

      {/* Tab 4: Security & Change Password */}
      {activeTab === 'security' && (
        <div className="max-w-xl bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Change Account Password</h2>

          {pwMsg && (
            <div className={`p-3 rounded-2xl text-xs font-semibold ${
              pwMsg.type === 'success' ? 'bg-emerald-50 border border-emerald-200 text-emerald-800' : 'bg-rose-50 border border-rose-200 text-rose-800'
            }`}>
              {pwMsg.text}
            </div>
          )}

          <form onSubmit={handlePasswordChange} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Current Password *</label>
              <input
                type="password"
                required
                placeholder="Enter existing password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">New Password (Min 6 characters) *</label>
              <input
                type="password"
                required
                minLength={6}
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Confirm New Password *</label>
              <input
                type="password"
                required
                minLength={6}
                placeholder="Re-type new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
              />
            </div>

            <button
              type="submit"
              disabled={changingPw}
              className="py-3 px-6 bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md disabled:opacity-50"
            >
              {changingPw ? 'Saving...' : 'Update Password'}
            </button>
          </form>
        </div>
      )}

      {/* Invoice Modal */}
      {invoiceOrder && (
        <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />
      )}
    </div>
  );
}
