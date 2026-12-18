import React from 'react';
import { ShieldCheck, Award, Truck, Users, MapPin, CheckCircle2 } from 'lucide-react';
import Logo from '../components/Logo';

const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Hero section */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-gold bg-amber-50 border border-amber-200/60 px-3 py-1 rounded-full">
          About RJ MOBILE
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-brand-navy tracking-tight">
          Pakistan's Most Trusted Smartphone Destination
        </h1>
        <p className="text-sm text-brand-grey leading-relaxed">
          Founded in Lahore, RJ MOBILE has grown to become Pakistan’s trusted premier retailer of authentic, PTA-approved flagship and mid-range mobile devices.
        </p>
      </div>

      {/* Story Card */}
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <h2 className="text-xl sm:text-2xl font-black text-brand-navy">Our Mission</h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          The Pakistani smartphone marketplace is often flooded with refurbished units, non-PTA imports, and counterfeit accessories. At RJ MOBILE, our guiding philosophy is straightforward: <strong>zero compromise on authenticity</strong>. Every device in our inventory is factory sealed, officially PTA-registered on the DIRBS portal, and backed by a genuine 1-year brand warranty.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-100 text-center">
          <div className="p-4 bg-slate-50 rounded-2xl">
            <div className="text-2xl sm:text-3xl font-black text-brand-blue">100%</div>
            <div className="text-xs text-brand-grey font-semibold mt-1">Official PTA Approved</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl">
            <div className="text-2xl sm:text-3xl font-black text-brand-blue">24-48h</div>
            <div className="text-xs text-brand-grey font-semibold mt-1">Nationwide Express Delivery</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl">
            <div className="text-2xl sm:text-3xl font-black text-brand-blue">50,000+</div>
            <div className="text-xs text-brand-grey font-semibold mt-1">Happy Customers in Pakistan</div>
          </div>
        </div>
      </div>

      {/* Physical Stores in Pakistan */}
      <div className="bg-brand-navy text-white p-8 sm:p-12 rounded-3xl space-y-6">
        <h2 className="text-xl sm:text-2xl font-black">Our Flagship Outlets</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-300">
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex items-center gap-2 font-bold text-white text-sm">
              <MapPin className="w-4 h-4 text-brand-gold" />
              Hafeez Centre Outlet (Lahore)
            </div>
            <p>Shop #42, Main Boulevard, Gulberg III, Lahore.</p>
            <p className="text-brand-gold font-semibold">Hours: Mon - Sat: 11:00 AM - 10:00 PM</p>
          </div>

          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex items-center gap-2 font-bold text-white text-sm">
              <MapPin className="w-4 h-4 text-brand-gold" />
              Blue Area Outlet (Islamabad)
            </div>
            <p>Plaza 14, Jinnah Avenue, Blue Area, Islamabad.</p>
            <p className="text-brand-gold font-semibold">Hours: Mon - Sat: 11:30 AM - 10:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
