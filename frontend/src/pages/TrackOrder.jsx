import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Package,
  Search,
  CheckCircle2,
  Clock,
  Truck,
  Check,
  AlertCircle
} from 'lucide-react';
import api from '../services/api';

const TrackOrder = () => {
  const [searchParams] = useSearchParams();
  const [orderNumber, setOrderNumber] = useState(searchParams.get('order') || '');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchOrder = async (numberToSearch) => {
    if (!numberToSearch.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/orders/track/${encodeURIComponent(numberToSearch.trim())}`);
      if (res.data?.success && res.data.order) {
        setOrder(res.data.order);
      } else {
        setError('Order not found. Please verify your order number.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Could not find an order with this tracking code.');
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const urlOrder = searchParams.get('order');
    if (urlOrder) {
      setOrderNumber(urlOrder);
      fetchOrder(urlOrder);
    }
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchOrder(orderNumber);
  };

  // Timeline steps definition
  const steps = [
    { key: 'pending', label: 'Order Placed', desc: 'Received & logged in system' },
    { key: 'confirmed', label: 'Confirmed', desc: 'Verified & verified by team' },
    { key: 'processing', label: 'Processing', desc: 'IMEI matched & sealed' },
    { key: 'shipped', label: 'Shipped', desc: 'Dispatched via TCS Express' },
    { key: 'delivered', label: 'Delivered', desc: 'Handed over to customer' },
  ];

  const getStepStatus = (stepKey, currentStatus) => {
    const orderRanks = { pending: 1, confirmed: 2, processing: 3, shipped: 4, delivered: 5, cancelled: -1 };
    const currentRank = orderRanks[currentStatus] || 1;
    const stepRank = orderRanks[stepKey];

    if (currentStatus === 'cancelled') return 'cancelled';
    if (currentRank > stepRank) return 'completed';
    if (currentRank === stepRank) return 'current';
    return 'upcoming';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h1 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
          Track Your Order
        </h1>
        <p className="text-xs sm:text-sm text-brand-grey">
          Enter your RJ Mobile order number (e.g. RJ-001001) to view real-time delivery status
        </p>

        {/* Search input form */}
        <form onSubmit={handleSearch} className="flex gap-2 max-w-md mx-auto pt-4">
          <div className="relative flex-1">
            <input
              type="text"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="e.g. RJ-001001"
              className="w-full bg-white border border-slate-300 text-xs sm:text-sm font-bold uppercase tracking-wider px-4 py-3 pl-10 rounded-full outline-none focus:border-brand-blue shadow-sm"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all shadow-md shrink-0"
          >
            {loading ? 'Searching...' : 'Track'}
          </button>
        </form>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center justify-center gap-2 text-red-600 text-xs font-semibold max-w-md mx-auto">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}

      {/* Order Tracking Card */}
      {order && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-card space-y-8">
          {/* Header Info */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-grey">Order Number</span>
              <div className="text-2xl font-black text-brand-blue">{order.orderNumber}</div>
              <span className="text-xs text-slate-500">
                Placed on {new Date(order.createdAt).toLocaleDateString('en-PK', { dateStyle: 'long' })}
              </span>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-grey block">Current Status</span>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mt-1 ${
                order.orderStatus === 'delivered'
                  ? 'bg-emerald-100 text-emerald-800'
                  : order.orderStatus === 'cancelled'
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-blue-100 text-brand-blue'
              }`}>
                {order.orderStatus}
              </span>
              {order.trackingNumber && (
                <div className="text-xs font-semibold text-slate-600 mt-1">
                  Courier Tracking: <span className="text-brand-navy font-bold">{order.trackingNumber}</span>
                </div>
              )}
            </div>
          </div>

          {/* Visual Timeline */}
          {order.orderStatus !== 'cancelled' ? (
            <div className="py-4">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 relative">
                {steps.map((st, i) => {
                  const status = getStepStatus(st.key, order.orderStatus);
                  const isDone = status === 'completed';
                  const isCurrent = status === 'current';

                  return (
                    <div key={st.key} className="flex flex-col items-center text-center space-y-2 relative">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        isDone
                          ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                          : isCurrent
                          ? 'bg-brand-blue text-white ring-4 ring-blue-100 animate-pulse'
                          : 'bg-slate-100 text-slate-400'
                      }`}>
                        {isDone ? <Check className="w-5 h-5" /> : i + 1}
                      </div>

                      <div className="font-bold text-xs text-brand-navy">{st.label}</div>
                      <div className="text-[10px] text-slate-400 hidden sm:block">{st.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-center text-xs font-bold text-rose-600">
              This order was cancelled.
            </div>
          )}

          {/* Delivery & Items details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-100 text-xs">
            <div className="space-y-2">
              <h4 className="font-bold text-brand-navy uppercase tracking-wider text-[11px]">Shipping Destination</h4>
              <div className="text-slate-700 font-semibold">{order.shippingAddress?.fullName}</div>
              <div className="text-slate-600">{order.shippingAddress?.address}</div>
              <div className="text-slate-600">{order.shippingAddress?.city}, {order.shippingAddress?.state}</div>
              <div className="text-slate-600">Contact: {order.shippingAddress?.phone}</div>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-brand-navy uppercase tracking-wider text-[11px]">Payment Details</h4>
              <div className="text-slate-700 font-semibold uppercase">Method: {order.paymentMethod?.replace('_', ' ')}</div>
              <div className="text-slate-600">Status: <span className="font-bold uppercase text-brand-navy">{order.paymentStatus}</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackOrder;
