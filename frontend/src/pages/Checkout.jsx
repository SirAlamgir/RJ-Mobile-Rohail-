import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Building,
  Smartphone,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, subtotal, shippingCost, total, clearCart } = useCart();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    address: user?.addresses?.[0]?.address || '',
    city: user?.addresses?.[0]?.city || 'Lahore',
    state: user?.addresses?.[0]?.state || 'Punjab',
    zipCode: user?.addresses?.[0]?.zipCode || '54000',
    paymentMethod: 'cod',
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const formatPrice = (num) => 'Rs. ' + Number(num).toLocaleString('en-PK');

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto my-16 text-center p-8 bg-white rounded-3xl border border-slate-200">
        <h2 className="text-xl font-bold text-brand-navy mb-2">Cart is empty</h2>
        <p className="text-xs text-brand-grey mb-6">Add a smartphone to cart before proceeding to checkout.</p>
        <Link to="/mobiles" className="bg-brand-blue text-white text-xs font-bold px-6 py-3 rounded-full">
          Browse Mobiles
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
        orderItems: cartItems.map((item) => ({
          product: item.product,
          quantity: item.quantity,
          color: item.color,
        })),
        shippingAddress: {
          fullName: formData.fullName,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
        },
        paymentMethod: formData.paymentMethod,
        notes: formData.notes,
      };

      const res = await api.post('/orders', orderPayload);
      if (res.data?.success && res.data.order) {
        clearCart();
        navigate(`/order-confirmation/${res.data.order.orderNumber}`);
      } else {
        setError(res.data?.message || 'Failed to place order');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error processing order. Please verify your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
          Secure Checkout
        </h1>
        <p className="text-xs sm:text-sm text-brand-grey mt-1">
          Complete your delivery details and choose your preferred payment option
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-700 text-xs font-semibold">
          <AlertCircle className="w-5 h-5 shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Shipping & Payment Details */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Delivery Address */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="font-bold text-base text-brand-navy flex items-center gap-2">
              <Truck className="w-5 h-5 text-brand-blue" />
              1. Delivery Information (Pakistan)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Rohail Khan"
                  className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Phone Number (Active for Delivery) *</label>
                <input
                  type="tel"
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="0300-1234567"
                  className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Complete Street Address *</label>
              <input
                type="text"
                required
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="House / Flat #, Street, Sector / Area"
                className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">City *</label>
                <input
                  type="text"
                  required
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="e.g. Lahore"
                  className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Province / State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="e.g. Punjab"
                  className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Postal Code</label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  placeholder="e.g. 54000"
                  className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Special Delivery Instructions (Optional)</label>
              <textarea
                rows="2"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="e.g. Please call before arriving or deliver between 2 PM - 6 PM"
                className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
              ></textarea>
            </div>
          </div>

          {/* 2. Payment Method */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="font-bold text-base text-brand-navy flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-brand-blue" />
              2. Payment Method
            </h3>

            <div className="space-y-3">
              {/* Cash on Delivery */}
              <label className={`p-4 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
                formData.paymentMethod === 'cod'
                  ? 'border-brand-blue bg-blue-50/40 ring-2 ring-brand-blue/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={formData.paymentMethod === 'cod'}
                  onChange={handleChange}
                  className="mt-1"
                />
                <div>
                  <div className="font-bold text-sm text-brand-navy">Cash on Delivery (COD)</div>
                  <div className="text-xs text-brand-grey mt-0.5">Pay in cash when your parcel is delivered at your doorstep by courier.</div>
                </div>
              </label>

              {/* Bank Transfer */}
              <label className={`p-4 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
                formData.paymentMethod === 'bank_transfer'
                  ? 'border-brand-blue bg-blue-50/40 ring-2 ring-brand-blue/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="bank_transfer"
                  checked={formData.paymentMethod === 'bank_transfer'}
                  onChange={handleChange}
                  className="mt-1"
                />
                <div>
                  <div className="font-bold text-sm text-brand-navy">Direct Bank Transfer</div>
                  <div className="text-xs text-brand-grey mt-0.5">Meezan Bank & HBL IBAN provided on confirmation. Instant order processing upon receipt.</div>
                </div>
              </label>

              {/* JazzCash / EasyPaisa */}
              <label className={`p-4 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
                formData.paymentMethod === 'jazzcash'
                  ? 'border-brand-blue bg-blue-50/40 ring-2 ring-brand-blue/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="jazzcash"
                  checked={formData.paymentMethod === 'jazzcash'}
                  onChange={handleChange}
                  className="mt-1"
                />
                <div>
                  <div className="font-bold text-sm text-brand-navy">JazzCash / EasyPaisa Mobile Wallet</div>
                  <div className="text-xs text-brand-grey mt-0.5">Pay via mobile wallet account number.</div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Order Summary Sidebar */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6 sticky top-28">
          <h3 className="font-bold text-base text-brand-navy">Order Summary</h3>

          {/* Cart items list preview */}
          <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto space-y-3 pr-1">
            {cartItems.map((item) => (
              <div key={`${item.product}-${item.color}`} className="pt-3 first:pt-0 flex items-center gap-3">
                <img src={item.image} alt="" className="w-12 h-12 object-contain bg-slate-50 p-1 rounded-xl shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-xs text-brand-navy truncate">{item.name}</div>
                  <div className="text-[11px] text-brand-grey">
                    Qty: {item.quantity} {item.color ? `• ${item.color}` : ''}
                  </div>
                </div>
                <div className="font-bold text-xs text-brand-navy shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          {/* Calculations */}
          <div className="space-y-2.5 text-xs text-slate-600 pt-4 border-t border-slate-100">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-bold text-brand-navy">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Fee:</span>
              <span className={`font-bold ${shippingCost === 0 ? 'text-emerald-600' : 'text-brand-navy'}`}>
                {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>PTA Duty & GST:</span>
              <span className="font-bold text-emerald-600">Included</span>
            </div>
            <div className="flex justify-between text-base font-black text-brand-navy pt-2 border-t border-slate-100">
              <span>Total Payable:</span>
              <span className="text-xl font-black text-brand-blue">{formatPrice(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-blue hover:bg-brand-blue-dark text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            {loading ? 'Processing Order...' : 'Confirm & Place Order'}
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="text-[11px] text-center text-slate-400">
            By placing your order, you agree to RJ Mobile’s standard terms & 7-day replacement warranty.
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
