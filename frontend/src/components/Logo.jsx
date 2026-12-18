import React from 'react';
import { Link } from 'react-router-dom';

const Logo = ({ className = '', light = false }) => {
  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 group ${className}`}>
      <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-brand-navy flex items-center justify-center shadow-md shadow-brand-blue/20 transition-transform duration-300 group-hover:scale-105 border border-white/10">
        {/* Subtle smartphone outline */}
        <div className="w-5 h-7 rounded border border-white/80 flex flex-col items-center justify-between py-0.5">
          <div className="w-1 h-0.5 rounded-full bg-brand-gold"></div>
          <div className="flex items-center font-black text-[10px] tracking-tight leading-none text-white">
            <span>R</span>
            <span className="text-brand-gold">J</span>
          </div>
          <div className="w-1.5 h-0.5 rounded-full bg-white/60"></div>
        </div>
      </div>
      <div className="flex flex-col">
        <div className="flex items-center leading-none">
          <span className={`font-black text-xl tracking-tight ${light ? 'text-white' : 'text-brand-navy'}`}>
            RJ
          </span>
          <span className="font-extrabold text-xl tracking-tight text-brand-blue ml-1">
            MOBILE
          </span>
        </div>
        <span className="text-[9px] tracking-widest font-semibold uppercase text-brand-gold">
          Pakistan Official
        </span>
      </div>
    </Link>
  );
};

export default Logo;
