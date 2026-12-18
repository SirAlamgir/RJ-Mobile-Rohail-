import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  CheckCircle2,
  ChevronRight,
  Flame,
  Award
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [bestsellers, setBestsellers] = useState([]);
  const [deals, setDeals] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  // Hero Slider index
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: 'iPhone 16 Pro Max',
      tagline: 'Titanium. So Strong. So Light. So Pro.',
      desc: 'Powered by the revolutionary A18 Pro chip, 4K 120 fps Dolby Vision, and dedicated Camera Control. Official PTA Approved with 1-Year Apple Warranty.',
      price: 'Rs. 479,999',
      originalPrice: 'Rs. 495,000',
      badge: '2026 Flagship Arrival',
      image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800',
      link: '/product/apple-iphone-16-pro-max-256gb',
      bgGradient: 'from-[#0d1624] via-[#101b2d] to-[#1a2d4b]',
      accentColor: '#D6A85F',
    },
    {
      title: 'Samsung Galaxy S24 Ultra',
      tagline: 'Welcome to the Era of Mobile AI',
      desc: 'Circle to Search, Live Call Translation, Note Assist, Titanium Armor Frame, and legendary 200MP Quad Camera with built-in S-Pen.',
      price: 'Rs. 414,999',
      originalPrice: 'Rs. 435,000',
      badge: 'Galaxy AI Enabled',
      image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800',
      link: '/product/samsung-galaxy-s24-ultra-512gb',
      bgGradient: 'from-[#0b172a] via-[#152542] to-[#1e3a66]',
      accentColor: '#3B82F6',
    },
    {
      title: 'Xiaomi 14 Ultra',
      tagline: 'A New Pinnacle of Mobile Optics',
      desc: 'Co-engineered with Leica. Quad 50MP cameras featuring 1-inch Sony LYT-900 sensor, stepless variable aperture, and Snapdragon 8 Gen 3.',
      price: 'Rs. 349,999',
      originalPrice: 'Rs. 365,000',
      badge: 'Leica Quad Camera',
      image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800',
      link: '/product/xiaomi-14-ultra-512gb-leica-optics',
      bgGradient: 'from-[#141416] via-[#202024] to-[#2d2e35]',
      accentColor: '#EF4444',
    },
  ];

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(slideTimer);
  }, [heroSlides.length]);

  useEffect(() => {
    const loadStorefrontData = async () => {
      try {
        const [featRes, bestRes, dealRes, lateRes, brandRes] = await Promise.all([
          api.get('/products/featured'),
          api.get('/products/bestsellers'),
          api.get('/products/deals'),
          api.get('/products/latest'),
          api.get('/brands'),
        ]);

        if (featRes.data?.success) setFeaturedProducts(featRes.data.products);
        if (bestRes.data?.success) setBestsellers(bestRes.data.products);
        if (dealRes.data?.success) setDeals(dealRes.data.products);
        if (lateRes.data?.success) setLatestProducts(lateRes.data.products);
        if (brandRes.data?.success) setBrands(brandRes.data.brands);
      } catch (err) {
        console.error('Failed to load storefront data', err);
      } finally {
        setLoading(false);
      }
    };

    loadStorefrontData();
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <div className="space-y-16 pb-16">
      {/* 1. HERO SLIDER */}
      <section className="relative overflow-hidden bg-brand-navy">
        <div className={`transition-all duration-700 bg-gradient-to-r ${slide.bgGradient}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Text content */}
              <div className="lg:col-span-7 space-y-6 text-white text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 backdrop-blur-md border border-white/15 text-brand-gold">
                  <Sparkles className="w-3.5 h-3.5" />
                  {slide.badge}
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                  {slide.title}
                </h1>

                <p className="text-lg sm:text-xl font-medium text-brand-gold">
                  {slide.tagline}
                </p>

                <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                  {slide.desc}
                </p>

                {/* Pricing & CTA */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <div className="text-left">
                    <span className="text-xs text-slate-400 block uppercase tracking-wider font-semibold">Special Price</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl sm:text-3xl font-black text-white">{slide.price}</span>
                      <span className="text-sm text-slate-400 line-through">{slide.originalPrice}</span>
                    </div>
                  </div>

                  <Link
                    to={slide.link}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-sm bg-brand-blue hover:bg-brand-blue-dark text-white transition-all shadow-lg shadow-brand-blue/30 hover:scale-105 active:scale-95"
                  >
                    Order Now
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/mobiles"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full font-bold text-sm bg-white/10 hover:bg-white/20 text-white transition-all border border-white/20 backdrop-blur-sm"
                  >
                    View All Mobiles
                  </Link>
                </div>
              </div>

              {/* Product Hero Image */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-64 sm:w-80 lg:w-96 aspect-square flex items-center justify-center">
                  <div className="absolute inset-0 bg-brand-blue/20 blur-3xl rounded-full scale-90"></div>
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="relative z-10 w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === idx ? 'w-8 bg-brand-gold' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. POPULAR SMARTPHONE BRANDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
              Official Smartphone Brands
            </h2>
            <p className="text-xs sm:text-sm text-brand-grey mt-1">
              Authorized dealers for all leading global mobile manufacturers in Pakistan
            </p>
          </div>
          <Link to="/mobiles" className="text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-dark flex items-center gap-1 group">
            Browse All <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {brands.map((b) => (
            <Link
              key={b._id}
              to={`/mobiles?brand=${b._id}`}
              className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-brand-blue/40 shadow-sm hover:shadow-card transition-all flex flex-col items-center justify-center text-center group"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center p-2 mb-3 group-hover:scale-110 transition-transform">
                <img
                  src={b.logo || 'https://via.placeholder.com/80'}
                  alt={b.name}
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <span className="font-bold text-sm text-brand-navy group-hover:text-brand-blue transition-colors">
                {b.name}
              </span>
              <span className="text-[11px] text-brand-grey mt-0.5">
                Official Stock
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FLASH DEALS & LIMITED PROMOTIONS */}
      {deals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 rounded-3xl p-6 sm:p-8 text-white mb-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-amber-300 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-200">Exclusive Limited Discounts</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                  Hot Deals & Special Price Cuts
                </h3>
                <p className="text-xs sm:text-sm text-red-100 max-w-lg">
                  Grab official PTA-registered smartphones with special instant price markdowns. Stock is limited!
                </p>
              </div>

              <Link
                to="/mobiles?deal=true"
                className="self-start md:self-auto bg-white hover:bg-slate-100 text-red-600 font-bold px-6 py-3 rounded-full text-sm shadow-md transition-all shrink-0"
              >
                View All Deals
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {deals.slice(0, 4).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 4. FEATURED FLAGSHIPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-brand-gold text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4" /> Top Tier Specifications
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight mt-1">
              Featured Flagship Phones
            </h2>
          </div>
          <Link to="/mobiles?featured=true" className="text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-dark flex items-center gap-1 group">
            See All <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. BESTSELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
              Most Popular Bestsellers
            </h2>
            <p className="text-xs sm:text-sm text-brand-grey mt-1">
              Customer favorites loved for reliable battery, fast charging, and superior cameras
            </p>
          </div>
          <Link to="/mobiles?bestseller=true" className="text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-dark flex items-center gap-1 group">
            View Bestsellers <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {bestsellers.slice(0, 4).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. WHY BUY FROM RJ MOBILE? */}
      <section className="bg-slate-100/70 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
              Why Pakistan Chooses RJ MOBILE
            </h2>
            <p className="text-sm text-brand-grey mt-2">
              We eliminate counterfeit concerns by stocking only genuine, sealed devices with certified PTA registration and official brand warranty support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center">
              <div className="w-16 h-16 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center mx-auto mb-5">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg text-brand-navy mb-2">100% PTA Approved</h3>
              <p className="text-xs sm:text-sm text-brand-grey leading-relaxed">
                Every smartphone purchased from RJ Mobile is pre-registered and approved by Pakistan Telecommunication Authority. Zero IMEI blocking risks.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center">
              <div className="w-16 h-16 rounded-2xl bg-brand-gold/15 text-brand-gold-dark flex items-center justify-center mx-auto mb-5">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg text-brand-navy mb-2">Open Parcel Delivery</h3>
              <p className="text-xs sm:text-sm text-brand-grey leading-relaxed">
                Enjoy complete peace of mind. For orders across major cities, inspect the phone packaging and seal before making payment to the courier.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg text-brand-navy mb-2">Official Brand Warranty</h3>
              <p className="text-xs sm:text-sm text-brand-grey leading-relaxed">
                Complete 1-year official brand warranty supported by authorized service centers nationwide (Apple, Samsung, Xiaomi, Vivo, etc.).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. VERIFIED CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
            Loved By Tech Enthusiasts
          </h2>
          <p className="text-xs sm:text-sm text-brand-grey mt-1">
            Real feedback from verified buyers across Pakistan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
            <div className="flex items-center gap-1 text-amber-400 mb-3">
              {'★★★★★'}
            </div>
            <h4 className="font-bold text-brand-navy text-sm mb-1.5">
              "Swift Delivery to Islamabad"
            </h4>
            <p className="text-xs text-brand-grey leading-relaxed mb-4">
              "Ordered the iPhone 16 Pro Max. The phone arrived in a sealed box within 24 hours. PTA approved, IMEI checked out immediately on DIRBS. Highly recommend RJ Mobile!"
            </p>
            <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
              <div className="w-8 h-8 rounded-full bg-brand-blue text-white text-xs font-bold flex items-center justify-center">
                RK
              </div>
              <div>
                <div className="font-bold text-xs text-brand-navy">Rohail K.</div>
                <div className="text-[10px] text-emerald-600 font-semibold">Verified Buyer • Islamabad</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
            <div className="flex items-center gap-1 text-amber-400 mb-3">
              {'★★★★★'}
            </div>
            <h4 className="font-bold text-brand-navy text-sm mb-1.5">
              "Galaxy S24 Ultra S-Pen is Superb"
            </h4>
            <p className="text-xs text-brand-grey leading-relaxed mb-4">
              "Purchased the Titanium Gray S24 Ultra. The customer support on WhatsApp was extremely courteous and shared pictures of the sealed parcel before dispatch."
            </p>
            <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
              <div className="w-8 h-8 rounded-full bg-brand-gold text-brand-navy text-xs font-bold flex items-center justify-center">
                AM
              </div>
              <div>
                <div className="font-bold text-xs text-brand-navy">Ahmed M.</div>
                <div className="text-[10px] text-emerald-600 font-semibold">Verified Buyer • Lahore</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
            <div className="flex items-center gap-1 text-amber-400 mb-3">
              {'★★★★★'}
            </div>
            <h4 className="font-bold text-brand-navy text-sm mb-1.5">
              "Best Pricing on Xiaomi in Karachi"
            </h4>
            <p className="text-xs text-brand-grey leading-relaxed mb-4">
              "Got the Redmi Note 13 Pro+ on sale with free delivery. Arrived in pristine condition. Excellent packaging with bubble wrap and tamper-proof tape."
            </p>
            <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
              <div className="w-8 h-8 rounded-full bg-slate-800 text-white text-xs font-bold flex items-center justify-center">
                ZA
              </div>
              <div>
                <div className="font-bold text-xs text-brand-navy">Zainab Ali</div>
                <div className="text-[10px] text-emerald-600 font-semibold">Verified Buyer • Karachi</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER / PROMOTION FOOTER BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-navy text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="relative z-10 max-w-xl space-y-4">
            <span className="text-brand-gold text-xs font-bold uppercase tracking-wider">Stay Ahead with Tech</span>
            <h3 className="text-2xl sm:text-4xl font-black tracking-tight">
              Get Notified for New Smartphone Launches & Price Drops
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Subscribe to the RJ Mobile newsletter for exclusive discount vouchers, flash sale alerts, and tech news in Pakistan.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing to RJ Mobile updates!'); }} className="flex flex-col sm:flex-row gap-3 pt-2">
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                className="bg-white/10 border border-white/20 text-white placeholder-slate-400 px-5 py-3 rounded-full text-sm outline-none focus:ring-2 focus:ring-brand-blue flex-grow"
              />
              <button
                type="submit"
                className="bg-brand-blue hover:bg-brand-blue-dark text-white font-bold px-8 py-3 rounded-full text-sm transition-all shadow-md shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
