import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  User,
  Package,
  MapPin,
  Lock,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Account = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'profile';
  const { user, updateProfile, addAddress, deleteAddress, logout } = useAuth();

  const [activeTab, setActiveTab] = useState(initialTab);
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Profile update form
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [profileMsg, setProfileMsg] = useState(null);

  // Password update form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordMsg, setPasswordMsg] = useState(null);

  // New Address form
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [newAddr, setNewAddr] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    address: '',
    city: 'Lahore',
    state: 'Punjab',
    zipCode: '54000',
    isDefault: true,
  });

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setPhone(user.phone || '');
    }
  }, [user]);

  // Fetch orders when tab switched to orders
  useEffect(() => {
    if (activeTab === 'orders') {
      const fetchOrders = async () => {
        setLoadingOrders(true);
        try {
          const res = await api.get('/orders/my');
          if (res.data?.success) {
            setOrders(res.data.orders);
          }
        } catch (err) {
          console.error('Error fetching orders', err);
        } finally {
          setLoadingOrders(false);
        }
      };
      fetchOrders();
    }
  }, [activeTab]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMsg(null);
    const res = await updateProfile({ name, phone });
    if (res.success) {
      setProfileMsg({ type: 'success', text: 'Profile updated successfully' });
    } else {
      setProfileMsg({ type: 'error', text: res.message || 'Update failed' });
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordMsg(null);
    try {
      const res = await api.put('/auth/change-password', { currentPassword, newPassword });
      if (res.data?.success) {
        setPasswordMsg({ type: 'success', text: 'Password changed successfully' });
        setCurrentPassword('');
        setNewPassword('');
      }
    } catch (err) {
      setPasswordMsg({ type: 'error', text: err.response?.data?.message || 'Password change failed' });
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    const res = await addAddress(newAddr);
    if (res.success) {
      setShowAddressModal(false);
      setNewAddr({ fullName: name, phone, address: '', city: 'Lahore', state: 'Punjab', zipCode: '54000', isDefault: false });
    }
  };

  const formatPrice = (num) => 'Rs. ' + Number(num).toLocaleString('en-PK');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-navy text-white text-2xl font-bold flex items-center justify-center shadow-md">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-brand-navy">{user?.name}</h1>
            <div className="text-xs text-brand-grey">{user?.email} • {user?.phone || 'No phone set'}</div>
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-brand-blue mt-1">
              {user?.role === 'admin' ? 'Store Administrator' : 'Verified Customer'}
            </span>
          </div>
        </div>

        <button
          onClick={logout}
          className="text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2.5 rounded-xl transition-colors self-start sm:self-auto"
        >
          Sign Out
        </button>
      </div>

      {/* Tabs Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm space-y-1">
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all text-left ${
              activeTab === 'profile' ? 'bg-brand-blue text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <User className="w-4 h-4" />
            Profile & Security
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all text-left ${
              activeTab === 'orders' ? 'bg-brand-blue text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Package className="w-4 h-4" />
            My Orders
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all text-left ${
              activeTab === 'addresses' ? 'bg-brand-blue text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <MapPin className="w-4 h-4" />
            Delivery Addresses
          </button>
        </div>

        {/* Content Pane */}
        <div className="lg:col-span-9 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
          {/* TAB 1: Profile & Security */}
          {activeTab === 'profile' && (
            <div className="space-y-8">
              {/* Profile Details */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-brand-navy">Personal Information</h3>
                {profileMsg && (
                  <div className={`p-3 rounded-xl text-xs font-semibold ${
                    profileMsg.type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'
                  }`}>
                    {profileMsg.text}
                  </div>
                )}
                <form onSubmit={handleProfileSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all shadow-sm"
                    >
                      Save Profile Changes
                    </button>
                  </div>
                </form>
              </div>

              {/* Password Change */}
              <div className="pt-6 border-t border-slate-100 space-y-4">
                <h3 className="text-base font-bold text-brand-navy flex items-center gap-2">
                  <Lock className="w-4 h-4 text-brand-blue" /> Change Password
                </h3>
                {passwordMsg && (
                  <div className={`p-3 rounded-xl text-xs font-semibold ${
                    passwordMsg.type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'
                  }`}>
                    {passwordMsg.text}
                  </div>
                )}
                <form onSubmit={handlePasswordSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Current Password</label>
                    <input
                      type="password"
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">New Password</label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="bg-slate-800 hover:bg-brand-navy text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all shadow-sm"
                    >
                      Update Password
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* TAB 2: Orders */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="text-base font-bold text-brand-navy">Your Order History</h3>
              {loadingOrders ? (
                <div className="text-center py-10 text-xs font-semibold text-brand-grey">Loading orders...</div>
              ) : orders.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <Package className="w-12 h-12 text-slate-300 mx-auto" />
                  <p className="text-xs text-brand-grey">You haven't placed any orders yet.</p>
                  <Link to="/mobiles" className="inline-block bg-brand-blue text-white text-xs font-bold px-6 py-2.5 rounded-full">
                    Shop Mobiles
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div key={ord._id} className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/50 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
                        <div>
                          <span className="text-xs font-bold text-brand-blue">{ord.orderNumber}</span>
                          <span className="text-xs text-brand-grey ml-2">
                            • {new Date(ord.createdAt).toLocaleDateString('en-PK')}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            ord.orderStatus === 'delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-brand-blue'
                          }`}>
                            {ord.orderStatus}
                          </span>
                          <Link
                            to={`/track-order?order=${ord.orderNumber}`}
                            className="text-xs font-bold text-brand-blue hover:underline flex items-center gap-1"
                          >
                            Track <ExternalLink className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>

                      {/* Line items */}
                      <div className="space-y-2">
                        {ord.orderItems?.map((it, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs">
                            <span className="font-medium text-brand-navy">
                              {it.quantity}x {it.name} {it.color ? `(${it.color})` : ''}
                            </span>
                            <span className="font-bold text-slate-700">{formatPrice(it.price * it.quantity)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs font-black">
                        <span>Total Paid:</span>
                        <span className="text-sm text-brand-navy">{formatPrice(ord.totalAmount)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Delivery Addresses */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-brand-navy">Saved Delivery Addresses</h3>
                <button
                  onClick={() => setShowAddressModal(true)}
                  className="bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Address
                </button>
              </div>

              {/* Address List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user?.addresses?.map((addr) => (
                  <div key={addr._id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2 relative">
                    {addr.isDefault && (
                      <span className="bg-brand-blue text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                        Default
                      </span>
                    )}
                    <div className="font-bold text-xs text-brand-navy">{addr.fullName}</div>
                    <div className="text-xs text-slate-600">{addr.address}</div>
                    <div className="text-xs text-slate-600">{addr.city}, {addr.state} {addr.zipCode}</div>
                    <div className="text-xs text-slate-500">Phone: {addr.phone}</div>

                    <button
                      onClick={() => deleteAddress(addr._id)}
                      className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 pt-2 font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Address Modal */}
              {showAddressModal && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4">
                    <h4 className="font-bold text-base text-brand-navy">Add New Address</h4>
                    <form onSubmit={handleAddAddress} className="space-y-3">
                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={newAddr.fullName}
                          onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 text-xs p-2.5 rounded-xl outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">Phone</label>
                        <input
                          type="tel"
                          required
                          value={newAddr.phone}
                          onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 text-xs p-2.5 rounded-xl outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">Address</label>
                        <input
                          type="text"
                          required
                          value={newAddr.address}
                          onChange={(e) => setNewAddr({ ...newAddr, address: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 text-xs p-2.5 rounded-xl outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs font-semibold text-slate-700 block mb-1">City</label>
                          <input
                            type="text"
                            required
                            value={newAddr.city}
                            onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 text-xs p-2.5 rounded-xl outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-700 block mb-1">Postal Code</label>
                          <input
                            type="text"
                            value={newAddr.zipCode}
                            onChange={(e) => setNewAddr({ ...newAddr, zipCode: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 text-xs p-2.5 rounded-xl outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <button
                          type="submit"
                          className="flex-1 bg-brand-blue text-white font-bold text-xs py-2.5 rounded-xl"
                        >
                          Save Address
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowAddressModal(false)}
                          className="px-4 bg-slate-100 text-slate-600 font-bold text-xs py-2.5 rounded-xl"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Account;
