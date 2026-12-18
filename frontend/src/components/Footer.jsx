import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, Truck, Headphones, RotateCcw } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t border-slate-800">
      {/* Value Proposition Banners */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-slate-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="w-12 h-12 rounded-xl bg-brand-blue/20 text-brand-blue flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">100% PTA Approved</h4>
              <p className="text-xs text-brand-grey mt-0.5">Genuine stock with official brand warranty</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="w-12 h-12 rounded-xl bg-brand-gold/20 text-brand-gold flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Nationwide Express</h4>
              <p className="text-xs text-brand-grey mt-0.5">Fast TCS delivery across all Pakistan</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">7 Days Replacement</h4>
              <p className="text-xs text-brand-grey mt-0.5">Hassle-free replacement policy</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Dedicated Support</h4>
              <p className="text-xs text-brand-grey mt-0.5">Expert phone advice 7 days a week</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Logo light={true} />
            <p className="text-sm text-brand-grey max-w-sm leading-relaxed">
              RJ MOBILE is Pakistan’s premier destination for original smartphones, flagship tech, and verified mobile accessories. Official PTA registered devices with verified brand warranties.
            </p>
            <div className="space-y-2 text-xs text-brand-grey pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>Shop #42, Hafeez Centre, Main Boulevard, Gulberg III, Lahore, Pakistan</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <a href="tel:+923001234567" className="hover:text-white transition-colors">+92 300 1234567</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <a href="mailto:support@rjmobile.pk" className="hover:text-white transition-colors">support@rjmobile.pk</a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-bold text-sm uppercase tracking-wider text-white mb-4">
              Explore Mobiles
            </h5>
            <ul className="space-y-2.5 text-xs text-brand-grey">
              <li><Link to="/mobiles" className="hover:text-white transition-colors">All Smartphones</Link></li>
              <li><Link to="/mobiles?deal=true" className="hover:text-white transition-colors">Hot Deals & Discounts</Link></li>
              <li><Link to="/mobiles?bestseller=true" className="hover:text-white transition-colors">Bestsellers</Link></li>
              <li><Link to="/mobiles?featured=true" className="hover:text-white transition-colors">Flagship Series</Link></li>
              <li><Link to="/compare" className="hover:text-white transition-colors">Compare Specifications</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h5 className="font-bold text-sm uppercase tracking-wider text-white mb-4">
              Customer Care
            </h5>
            <ul className="space-y-2.5 text-xs text-brand-grey">
              <li><Link to="/track-order" className="hover:text-white transition-colors">Track Your Order</Link></li>
              <li><Link to="/account" className="hover:text-white transition-colors">My Profile & Orders</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Our Stores</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact & Complaints</Link></li>
              <li><span className="text-brand-grey/60">Warranty Claims Portal</span></li>
            </ul>
          </div>

          {/* Payment & Security */}
          <div>
            <h5 className="font-bold text-sm uppercase tracking-wider text-white mb-4">
              Safe Payments
            </h5>
            <p className="text-xs text-brand-grey mb-3">
              We offer multiple secure payment options tailored for Pakistan:
            </p>
            <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
              <span className="bg-slate-800 text-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-700">Cash on Delivery</span>
              <span className="bg-slate-800 text-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-700">Bank Transfer</span>
              <span className="bg-slate-800 text-red-400 px-2.5 py-1.5 rounded-lg border border-slate-700">JazzCash</span>
              <span className="bg-slate-800 text-emerald-400 px-2.5 py-1.5 rounded-lg border border-slate-700">EasyPaisa</span>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-brand-gold">
              ⚡ Open Parcel on Delivery Available in Lahore & Islamabad
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-grey gap-4">
        <div>
          © {new Date().getFullYear()} RJ MOBILE. All rights reserved. Registered in Pakistan.
        </div>
        <div className="flex items-center gap-6">
          <Link to="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/about" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link to="/contact" className="hover:text-white transition-colors">Store Locator</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
