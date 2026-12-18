import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useParams, useLocation, useNavigate } from 'react-router-dom';
import {
  SlidersHorizontal,
  X,
  RotateCcw,
  LayoutGrid,
  ListFilter,
  Check,
  Search,
  ChevronDown,
  AlertCircle
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const Mobiles = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);

  // Filter states initialized from URL params / route
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || '-createdAt');
  const [isDeal, setIsDeal] = useState(location.pathname === '/deals' || searchParams.get('deal') === 'true');
  const [isFeatured, setIsFeatured] = useState(searchParams.get('featured') === 'true');
  const [isBestseller, setIsBestseller] = useState(searchParams.get('bestseller') === 'true');
  const [search, setSearch] = useState(searchParams.get('search') || '');

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Fetch brands and categories on mount
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [brandRes, catRes] = await Promise.all([
          api.get('/brands'),
          api.get('/categories'),
        ]);
        if (brandRes.data?.brands) {
          setBrands(brandRes.data.brands);
        } else if (brandRes.data?.data) {
          setBrands(brandRes.data.data);
        }
        if (catRes.data?.categories) {
          setCategories(catRes.data.categories);
        } else if (catRes.data?.data) {
          setCategories(catRes.data.data);
        }
      } catch (err) {
        console.error('Failed to load filter metadata', err);
      }
    };
    fetchMetadata();
  }, []);

  // Synchronize route & URL search parameters to filter states
  useEffect(() => {
    const brandParam = searchParams.get('brand');
    const targetBrand = slug || brandParam;

    if (targetBrand) {
      if (brands.length > 0) {
        const matched = brands.find(
          (b) => b.slug === targetBrand || b._id === targetBrand || b.name.toLowerCase() === targetBrand.toLowerCase()
        );
        setSelectedBrand(matched ? matched._id : targetBrand);
      } else {
        setSelectedBrand(targetBrand);
      }
    } else {
      setSelectedBrand('');
    }

    setSelectedCategory(searchParams.get('category') || '');
    setMinPrice(searchParams.get('minPrice') || '');
    setMaxPrice(searchParams.get('maxPrice') || '');
    setSortBy(searchParams.get('sort') || '-createdAt');

    const dealsActive = location.pathname === '/deals' || searchParams.get('deal') === 'true';
    setIsDeal(dealsActive);
    setIsFeatured(searchParams.get('featured') === 'true');
    setIsBestseller(searchParams.get('bestseller') === 'true');
    setSearch(searchParams.get('search') || '');
  }, [searchParams, slug, brands, location.pathname]);

  // Fetch products with current filters
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (selectedBrand) params.append('brand', selectedBrand);
      if (selectedCategory) params.append('category', selectedCategory);
      if (minPrice !== '' && minPrice !== undefined && minPrice !== null) params.append('minPrice', minPrice);
      if (maxPrice !== '' && maxPrice !== undefined && maxPrice !== null) params.append('maxPrice', maxPrice);
      if (sortBy) params.append('sort', sortBy);
      if (isDeal) params.append('deal', 'true');
      if (isFeatured) params.append('featured', 'true');
      if (isBestseller) params.append('bestseller', 'true');
      if (search && search.trim()) params.append('search', search.trim());
      params.append('limit', '50');

      const queryString = params.toString();
      const endpoint = queryString ? `/products?${queryString}` : '/products';
      const res = await api.get(endpoint);

      // Support data, products, results, or direct array responses
      const productList =
        res.data?.products ||
        res.data?.data ||
        res.data?.results ||
        (Array.isArray(res.data) ? res.data : []);

      const totalCount =
        res.data?.total ??
        res.data?.count ??
        (Array.isArray(productList) ? productList.length : 0);

      setProducts(Array.isArray(productList) ? productList : []);
      setTotal(typeof totalCount === 'number' ? totalCount : productList.length);
    } catch (err) {
      console.error('Failed to fetch filtered products', err);
      setError(err.response?.data?.message || err.message || 'Unable to connect to server');
      setProducts([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [selectedBrand, selectedCategory, minPrice, maxPrice, sortBy, isDeal, isFeatured, isBestseller, search]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleResetFilters = () => {
    setSelectedBrand('');
    setSelectedCategory('');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('-createdAt');
    setIsDeal(false);
    setIsFeatured(false);
    setIsBestseller(false);
    setSearch('');
    setSearchParams({});
    if (slug || location.pathname !== '/mobiles') {
      navigate('/mobiles');
    }
  };

  const pricePresets = [
    { label: 'All Prices', min: '', max: '' },
    { label: 'Under Rs. 100,000', min: '0', max: '100000' },
    { label: 'Rs. 100,000 – 200,000', min: '100000', max: '200000' },
    { label: 'Rs. 200,000 – 350,000', min: '200000', max: '350000' },
    { label: 'Above Rs. 350,000', min: '350000', max: '' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Top Banner / Breadcrumb */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-8 border-b border-slate-200 gap-4">
        <div>
          <h1 className="text-2xl sm:text-4xl font-black text-brand-navy tracking-tight">
            All Smartphones
          </h1>
          <p className="text-xs sm:text-sm text-brand-grey mt-1">
            Browse our complete catalog of PTA-approved genuine mobile phones with warranty
          </p>
        </div>

        {/* Sort and Mobile Filter Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold text-brand-navy shadow-sm"
          >
            <SlidersHorizontal className="w-4 h-4 text-brand-blue" />
            Filters
          </button>

          <div className="flex items-center gap-2 bg-white border border-slate-200 px-3.5 py-2 rounded-xl text-xs shadow-sm">
            <span className="text-brand-grey font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent font-bold text-brand-navy outline-none cursor-pointer"
            >
              <option value="-createdAt">Newest Arrivals</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
              <option value="-rating">Customer Rating</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* SIDEBAR FILTERS (Desktop) */}
        <div className="hidden lg:block bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-6 sticky top-28">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="font-bold text-base text-brand-navy flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-brand-blue" />
              Filter Catalog
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-xs font-semibold text-brand-blue hover:text-brand-blue-dark flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* Search inside catalog */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
              Search Model
            </label>
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="e.g. S24, iPhone 16..."
                className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-2 pl-8 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Brands Filter */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-3">
              Brands
            </label>
            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
              <button
                onClick={() => setSelectedBrand('')}
                className={`w-full flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg transition-colors ${
                  selectedBrand === ''
                    ? 'bg-brand-blue text-white font-bold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>All Brands</span>
              </button>
              {brands.map((b) => (
                <button
                  key={b._id}
                  onClick={() => setSelectedBrand(b._id)}
                  className={`w-full flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg transition-colors ${
                    selectedBrand === b._id
                      ? 'bg-brand-blue text-white font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{b.name}</span>
                  {selectedBrand === b._id && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Presets */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-3">
              Price Range
            </label>
            <div className="space-y-1.5">
              {pricePresets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setMinPrice(preset.min);
                    setMaxPrice(preset.max);
                  }}
                  className={`w-full text-left text-xs py-1.5 px-2.5 rounded-lg transition-colors ${
                    minPrice === preset.min && maxPrice === preset.max
                      ? 'bg-slate-800 text-white font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Special Toggles */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <label className="flex items-center gap-2.5 text-xs text-slate-700 font-semibold cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isDeal}
                onChange={(e) => setIsDeal(e.target.checked)}
                className="w-4 h-4 rounded text-brand-blue focus:ring-brand-blue/30"
              />
              <span>Hot Deals & Discounts</span>
            </label>

            <label className="flex items-center gap-2.5 text-xs text-slate-700 font-semibold cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-brand-blue focus:ring-brand-blue/30"
              />
              <span>Featured Flagships</span>
            </label>

            <label className="flex items-center gap-2.5 text-xs text-slate-700 font-semibold cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isBestseller}
                onChange={(e) => setIsBestseller(e.target.checked)}
                className="w-4 h-4 rounded text-brand-blue focus:ring-brand-blue/30"
              />
              <span>Bestsellers</span>
            </label>
          </div>
        </div>

        {/* PRODUCTS GRID */}
        <div className="lg:col-span-3">
          {/* Header count info */}
          <div className="flex items-center justify-between text-xs text-brand-grey mb-6">
            <span>
              Showing <strong className="text-brand-navy">{products.length}</strong> of{' '}
              <strong className="text-brand-navy">{total}</strong> phones
            </span>
          </div>

          {loading ? (
            <div className="min-h-[40vh] flex flex-col items-center justify-center gap-3">
              <div className="w-10 h-10 border-4 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
              <span className="text-xs font-semibold text-brand-grey">Loading latest smartphone inventory...</span>
            </div>
          ) : error ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-red-200">
              <div className="w-16 h-16 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-brand-navy mb-1">Unable to Load Products</h3>
              <p className="text-xs text-brand-grey max-w-sm mx-auto mb-6">
                {error}. Please verify the backend connection and try again.
              </p>
              <button
                onClick={fetchProducts}
                className="bg-brand-blue text-white text-xs font-bold px-6 py-2.5 rounded-full hover:bg-brand-blue-dark transition-all"
              >
                Retry
              </button>
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-brand-navy mb-1">No Smartphones Found</h3>
              <p className="text-xs text-brand-grey max-w-sm mx-auto mb-6">
                We couldn't find any phone matching your filter criteria. Try clearing some filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-brand-blue text-white text-xs font-bold px-6 py-2.5 rounded-full hover:bg-brand-blue-dark transition-all"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* MOBILE FILTER MODAL DRAWER */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-xs bg-white h-full p-6 overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-bold text-base text-brand-navy">Filters</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="p-1 rounded-lg text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Brands */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                Brands
              </label>
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedBrand('')}
                  className={`w-full text-left text-xs p-2 rounded-lg ${selectedBrand === '' ? 'bg-brand-blue text-white font-bold' : ''}`}
                >
                  All Brands
                </button>
                {brands.map((b) => (
                  <button
                    key={b._id}
                    onClick={() => setSelectedBrand(b._id)}
                    className={`w-full text-left text-xs p-2 rounded-lg ${selectedBrand === b._id ? 'bg-brand-blue text-white font-bold' : ''}`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price presets */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                Price
              </label>
              <div className="space-y-1">
                {pricePresets.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setMinPrice(p.min);
                      setMaxPrice(p.max);
                    }}
                    className={`w-full text-left text-xs p-2 rounded-lg ${minPrice === p.min && maxPrice === p.max ? 'bg-slate-800 text-white font-bold' : ''}`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full bg-brand-blue text-white font-bold py-3 rounded-xl text-sm"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Mobiles;
