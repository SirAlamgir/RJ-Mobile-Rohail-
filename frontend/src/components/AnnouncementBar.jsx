import React from 'react';
import { Phone, ShieldCheck, Truck, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const AnnouncementBar = () => {
  return (
    <div className="bg-brand-navy text-white text-xs border-b border-brand-charcoal/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-4 text-brand-grey text-[11px] sm:text-xs">
          <span className="flex items-center gap-1.5 text-white/90">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
            100% Genuine & PTA Approved
          </span>
          <span className="hidden md:flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-brand-blue" />
            Free Express Delivery on Orders Over Rs. 50,000
          </span>
        </div>

        <div className="flex items-center gap-4 text-brand-grey text-[11px] sm:text-xs ml-auto">
          <Link to="/track-order" className="hover:text-brand-gold transition-colors flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            Track Order
          </Link>
          <span className="text-white/20">|</span>
          <a href="tel:+923001234567" className="hover:text-white transition-colors flex items-center gap-1 font-medium text-white/90">
            <Phone className="w-3.5 h-3.5 text-brand-gold" />
            0300-1234567
          </a>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
