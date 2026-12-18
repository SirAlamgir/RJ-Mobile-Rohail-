import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight, Phone, Clock, ShieldCheck } from 'lucide-react';

const OrderConfirmation = () => {
  const { id } = useParams();

  return (
    <div className="max-w-2xl mx-auto my-12 px-4 text-center">
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-card space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
            Order Confirmed
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
            Thank You for Your Order!
          </h1>
          <p className="text-xs sm:text-sm text-brand-grey max-w-md mx-auto">
            Your order has been recorded in our system. Our dispatch team is preparing your sealed parcel.
          </p>
        </div>

        {/* Order Number Box */}
        <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl max-w-sm mx-auto space-y-1">
          <span className="text-xs font-semibold text-brand-grey uppercase tracking-wider">Your Order Reference</span>
          <div className="text-xl sm:text-2xl font-black text-brand-blue tracking-wide">
            {id || 'RJ-001001'}
          </div>
          <span className="text-[11px] text-slate-500 block">Save this code to track parcel status</span>
        </div>

        {/* Value notices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-2 text-xs text-slate-600">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-3">
            <Clock className="w-5 h-5 text-brand-blue shrink-0" />
            <div>
              <div className="font-bold text-brand-navy">Estimated Delivery</div>
              <div className="text-slate-500">3 to 5 business days</div>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0" />
            <div>
              <div className="font-bold text-brand-navy">Open Parcel Policy</div>
              <div className="text-slate-500">Check seal before paying</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Link
            to={`/track-order?order=${id}`}
            className="w-full sm:w-auto bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs px-6 py-3.5 rounded-full transition-all shadow-md flex items-center justify-center gap-2"
          >
            <Package className="w-4 h-4" />
            Track Order Live
          </Link>
          <Link
            to="/mobiles"
            className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-brand-navy font-bold text-xs px-6 py-3.5 rounded-full transition-colors flex items-center justify-center gap-2"
          >
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
