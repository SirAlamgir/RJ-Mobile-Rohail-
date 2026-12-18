import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Scale,
  Trash2,
  Plus,
  ShoppingBag,
  Check,
  X,
  Layers,
  Cpu,
  HardDrive,
  Camera,
  Battery,
  Wifi,
  Sparkles
} from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useCart } from '../context/CartContext';
import api from '../services/api';

const Compare = () => {
  const { compareItems, removeFromCompare, clearCompare, addToCompare } = useCompare();
  const { addToCart } = useCart();
  const [availablePhones, setAvailablePhones] = useState([]);
  const [selectorOpen, setSelectorOpen] = useState(false);

  useEffect(() => {
    const fetchPhones = async () => {
      try {
        const res = await api.get('/products?limit=20');
        if (res.data?.success) {
          setAvailablePhones(res.data.products);
        }
      } catch (err) {
        console.error('Failed to load comparison candidates', err);
      }
    };
    fetchPhones();
  }, []);

  const formatPrice = (num) => 'Rs. ' + Number(num).toLocaleString('en-PK');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight flex items-center gap-2.5">
            <Scale className="w-7 h-7 text-brand-blue" />
            Compare Smartphones
          </h1>
          <p className="text-xs sm:text-sm text-brand-grey mt-1">
            Compare specs side-by-side (2 to 4 phones) to choose the best device for your budget
          </p>
        </div>

        {compareItems.length > 0 && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectorOpen(!selectorOpen)}
              className="bg-brand-blue hover:bg-brand-blue-dark text-white text-xs font-bold px-4 py-2.5 rounded-full flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Add Phone ({compareItems.length}/4)
            </button>
            <button
              onClick={clearCompare}
              className="text-xs text-rose-600 hover:text-rose-700 font-semibold px-3 py-2 rounded-lg hover:bg-rose-50 transition-colors"
            >
              Clear Comparison
            </button>
          </div>
        )}
      </div>

      {/* Phone Selector Dropdown Modal/Card */}
      {selectorOpen && (
        <div className="bg-white p-6 rounded-3xl border border-brand-blue/30 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-brand-navy">Select a Smartphone to Add</h3>
            <button onClick={() => setSelectorOpen(false)} className="text-xs text-slate-500 font-bold">
              Close
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {availablePhones
              .filter((p) => !compareItems.some((ci) => ci._id === p._id))
              .map((p) => (
                <button
                  key={p._id}
                  onClick={() => {
                    addToCompare(p);
                    setSelectorOpen(false);
                  }}
                  className="p-3 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-brand-blue rounded-2xl text-left transition-all flex flex-col items-center text-center group"
                >
                  <img src={p.images?.[0]} alt="" className="w-12 h-12 object-contain mb-2 group-hover:scale-105" />
                  <span className="text-[11px] font-bold text-brand-navy line-clamp-2 leading-tight">
                    {p.name}
                  </span>
                  <span className="text-[10px] text-brand-blue font-bold mt-1">
                    {formatPrice(p.discountPrice || p.price)}
                  </span>
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Comparison View */}
      {compareItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 max-w-xl mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-brand-blue flex items-center justify-center mx-auto mb-4">
            <Scale className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-brand-navy mb-2">No Phones in Comparison</h2>
          <p className="text-xs sm:text-sm text-brand-grey mb-6 leading-relaxed">
            Select 2 to 4 smartphones from our catalogue to compare technical specifications, cameras, battery capacities, and prices side-by-side.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/mobiles"
              className="bg-brand-blue hover:bg-brand-blue-dark text-white text-xs font-bold px-6 py-3 rounded-full transition-all shadow-md"
            >
              Browse Mobiles Catalog
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              {/* Product Header Row */}
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/60">
                  <th className="p-4 sm:p-6 w-48 text-xs font-extrabold uppercase text-brand-navy tracking-wider">
                    Specification
                  </th>
                  {compareItems.map((item) => (
                    <th key={item._id} className="p-4 sm:p-6 w-64 align-top">
                      <div className="space-y-3">
                        <div className="relative aspect-square w-32 mx-auto bg-white rounded-2xl p-3 border border-slate-100 flex items-center justify-center">
                          <img src={item.images?.[0]} alt={item.name} className="max-h-full max-w-full object-contain" />
                          <button
                            onClick={() => removeFromCompare(item._id)}
                            className="absolute -top-2 -right-2 p-1.5 bg-rose-50 text-rose-500 hover:bg-rose-100 rounded-full shadow-sm"
                            title="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-center space-y-1">
                          <Link to={`/product/${item.slug}`} className="font-bold text-sm text-brand-navy hover:text-brand-blue line-clamp-2">
                            {item.name}
                          </Link>
                          <div className="text-base font-black text-brand-blue">
                            {formatPrice(item.discountPrice > 0 ? item.discountPrice : item.price)}
                          </div>
                        </div>

                        <button
                          onClick={() => addToCart(item, 1)}
                          className="w-full bg-brand-navy hover:bg-brand-blue text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Specs Rows */}
              <tbody className="divide-y divide-slate-100 text-xs">
                {/* Brand */}
                <tr>
                  <td className="p-4 font-bold text-brand-navy bg-slate-50/40">Brand</td>
                  {compareItems.map((item) => (
                    <td key={item._id} className="p-4 font-semibold text-slate-700">
                      {item.brand?.name || 'Smartphone'}
                    </td>
                  ))}
                </tr>

                {/* Display */}
                <tr>
                  <td className="p-4 font-bold text-brand-navy bg-slate-50/40">Display Size & Type</td>
                  {compareItems.map((item) => (
                    <td key={item._id} className="p-4 text-slate-600">
                      {item.specs?.display?.size} ({item.specs?.display?.type})
                    </td>
                  ))}
                </tr>

                {/* Refresh Rate */}
                <tr>
                  <td className="p-4 font-bold text-brand-navy bg-slate-50/40">Refresh Rate</td>
                  {compareItems.map((item) => (
                    <td key={item._id} className="p-4 text-slate-600 font-medium">
                      {item.specs?.display?.refreshRate || '60Hz'}
                    </td>
                  ))}
                </tr>

                {/* Processor */}
                <tr>
                  <td className="p-4 font-bold text-brand-navy bg-slate-50/40">Processor / Chipset</td>
                  {compareItems.map((item) => (
                    <td key={item._id} className="p-4 text-slate-600">
                      {item.specs?.processor?.chipset || 'Octa-core'}
                    </td>
                  ))}
                </tr>

                {/* RAM & Storage */}
                <tr>
                  <td className="p-4 font-bold text-brand-navy bg-slate-50/40">RAM & Internal Storage</td>
                  {compareItems.map((item) => (
                    <td key={item._id} className="p-4 text-slate-600 font-semibold">
                      {item.specs?.memory?.ram} RAM • {item.specs?.memory?.storage} Storage
                    </td>
                  ))}
                </tr>

                {/* Main Camera */}
                <tr>
                  <td className="p-4 font-bold text-brand-navy bg-slate-50/40">Rear Camera</td>
                  {compareItems.map((item) => (
                    <td key={item._id} className="p-4 text-slate-600">
                      {item.specs?.camera?.main}
                    </td>
                  ))}
                </tr>

                {/* Front Camera */}
                <tr>
                  <td className="p-4 font-bold text-brand-navy bg-slate-50/40">Front Camera</td>
                  {compareItems.map((item) => (
                    <td key={item._id} className="p-4 text-slate-600">
                      {item.specs?.camera?.front}
                    </td>
                  ))}
                </tr>

                {/* Battery & Charging */}
                <tr>
                  <td className="p-4 font-bold text-brand-navy bg-slate-50/40">Battery & Charging</td>
                  {compareItems.map((item) => (
                    <td key={item._id} className="p-4 text-slate-600 font-medium">
                      {item.specs?.battery?.capacity} • {item.specs?.battery?.charging}
                    </td>
                  ))}
                </tr>

                {/* Wireless Charging */}
                <tr>
                  <td className="p-4 font-bold text-brand-navy bg-slate-50/40">Wireless Charging</td>
                  {compareItems.map((item) => (
                    <td key={item._id} className="p-4 text-slate-600">
                      {item.specs?.battery?.wireless === 'Yes' ? (
                        <span className="text-emerald-600 font-bold flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Supported
                        </span>
                      ) : (
                        <span className="text-slate-400">Not Supported</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* Operating System */}
                <tr>
                  <td className="p-4 font-bold text-brand-navy bg-slate-50/40">Operating System</td>
                  {compareItems.map((item) => (
                    <td key={item._id} className="p-4 text-slate-600 font-medium">
                      {item.specs?.os}
                    </td>
                  ))}
                </tr>

                {/* Network */}
                <tr>
                  <td className="p-4 font-bold text-brand-navy bg-slate-50/40">5G Connectivity</td>
                  {compareItems.map((item) => (
                    <td key={item._id} className="p-4 text-slate-600">
                      <span className="text-emerald-600 font-bold flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> 5G Supported
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Water Resistance */}
                <tr>
                  <td className="p-4 font-bold text-brand-navy bg-slate-50/40">Water Resistance</td>
                  {compareItems.map((item) => (
                    <td key={item._id} className="p-4 text-slate-600">
                      {item.specs?.waterResistance || 'Standard splash resistant'}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Compare;
