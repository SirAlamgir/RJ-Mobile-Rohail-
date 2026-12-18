import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  Scale,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RotateCcw,
  Check,
  Star,
  ChevronRight,
  Layers,
  Cpu,
  HardDrive,
  Camera,
  Battery,
  Wifi,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import { useAuth } from '../context/AuthContext';
import Rating from '../components/Rating';
import ProductCard from '../components/ProductCard';

const ProductDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedImage, setSelectedImage] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' | 'reviews' | 'warranty'

  // Review form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewMsg, setReviewMsg] = useState(null);

  useEffect(() => {
    const fetchProductData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(`/products/${slug}`);
        if (res.data?.success && res.data.product) {
          const prod = res.data.product;
          setProduct(prod);
          setSelectedImage(prod.images?.[0] || '');
          setSelectedColor(prod.colors?.[0]?.name || '');

          // Fetch related products & reviews in parallel
          const [relRes, revRes] = await Promise.all([
            api.get(`/products/${prod._id}/related`),
            api.get(`/reviews/product/${prod._id}`),
          ]);

          if (relRes.data?.success) setRelatedProducts(relRes.data.products);
          if (revRes.data?.success) setReviews(revRes.data.reviews);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Error loading product details');
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
        <span className="text-xs font-semibold text-brand-grey">Loading smartphone specifications...</span>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-xl mx-auto my-16 text-center p-8 bg-white rounded-3xl border border-slate-200">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-brand-navy mb-2">Smartphone Not Found</h2>
        <p className="text-sm text-brand-grey mb-6">{error || 'This device may have been moved or removed.'}</p>
        <Link to="/mobiles" className="bg-brand-blue text-white text-xs font-bold px-6 py-3 rounded-full hover:bg-brand-blue-dark">
          Return to All Mobiles
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product._id);
  const inCompare = isInCompare(product._id);
  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const originalPrice = product.discountPrice > 0 ? product.price : null;
  const discountPercent = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor);
    navigate('/checkout');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setReviewMsg({ type: 'error', text: 'Please sign in to submit a verified review' });
      return;
    }
    setReviewSubmitting(true);
    setReviewMsg(null);
    try {
      const res = await api.post('/reviews', {
        product: product._id,
        rating: reviewRating,
        title: reviewTitle,
        comment: reviewComment,
      });
      if (res.data?.success) {
        setReviewMsg({ type: 'success', text: 'Review submitted successfully!' });
        setReviews([res.data.review, ...reviews]);
        setReviewTitle('');
        setReviewComment('');
      }
    } catch (err) {
      setReviewMsg({ type: 'error', text: err.response?.data?.message || 'Failed to submit review' });
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-brand-grey">
        <Link to="/" className="hover:text-brand-blue">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/mobiles" className="hover:text-brand-blue">Mobiles</Link>
        {product.brand?.name && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to={`/mobiles?brand=${product.brand._id}`} className="hover:text-brand-blue">
              {product.brand.name}
            </Link>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-brand-navy font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm">
        {/* Left: Product Images Gallery */}
        <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4 items-center sm:items-start">
          {/* Thumbnails list */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible w-full sm:w-20 shrink-0">
            {(product.images?.length > 0 ? product.images : [selectedImage]).map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(img)}
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 p-2 bg-slate-50 transition-all shrink-0 ${
                  selectedImage === img
                    ? 'border-brand-blue shadow-md shadow-brand-blue/10 scale-105'
                    : 'border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-contain" />
              </button>
            ))}
          </div>

          {/* Main Display Image */}
          <div className="flex-1 w-full aspect-square bg-slate-50 rounded-3xl p-8 flex items-center justify-center border border-slate-100 relative group">
            <img
              src={selectedImage || 'https://via.placeholder.com/600'}
              alt={product.name}
              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-red-600 text-white font-extrabold text-xs px-3 py-1 rounded-full shadow-sm">
                Save {discountPercent}%
              </span>
            )}
          </div>
        </div>

        {/* Right: Product Details & Purchase Form */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-blue bg-blue-50 px-2.5 py-1 rounded-full">
                {product.brand?.name || 'Smartphone'}
              </span>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> PTA Approved
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mt-3">
              <Rating value={product.rating || 5} numReviews={product.numReviews} size="md" />
              <span className="text-xs text-brand-grey">SKU: {product.sku || 'RJ-SP-001'}</span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80 flex flex-wrap items-baseline gap-3">
            <div className="text-3xl sm:text-4xl font-black text-brand-navy">
              Rs. {Number(price).toLocaleString('en-PK')}
            </div>
            {originalPrice && (
              <div className="text-base text-slate-400 line-through">
                Rs. {Number(originalPrice).toLocaleString('en-PK')}
              </div>
            )}
            <span className="text-xs font-bold text-emerald-600 ml-auto">
              Inclusive of all government taxes & PTA duties
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {product.description || product.shortDescription}
          </p>

          {/* Color Selection */}
          {product.colors?.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-brand-navy flex items-center gap-2">
                <span>Color:</span>
                <span className="text-brand-blue font-semibold">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                      selectedColor === c.name
                        ? 'border-brand-blue bg-blue-50/50 text-brand-blue shadow-sm'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/10 shrink-0"
                      style={{ backgroundColor: c.hex || '#333' }}
                    ></span>
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & CTA Buttons */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-navy">Quantity:</span>
              <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 py-1.5 text-slate-600 hover:bg-slate-100 font-bold"
                >
                  -
                </button>
                <span className="px-4 py-1.5 text-xs font-bold text-brand-navy">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock || 10, quantity + 1))}
                  className="px-3.5 py-1.5 text-slate-600 hover:bg-slate-100 font-bold"
                >
                  +
                </button>
              </div>
              <span className={`text-xs font-semibold ${product.stock > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                {product.stock > 0 ? `In Stock (${product.stock} units available)` : 'Out of Stock'}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-1 bg-brand-blue hover:bg-brand-blue-dark text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-md shadow-brand-blue/20 hover:scale-[1.02] active:scale-[0.98]"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="flex-1 bg-brand-navy hover:bg-brand-charcoal text-white font-bold py-3.5 px-6 rounded-2xl transition-all shadow-md hover:scale-[1.02] active:scale-[0.98]"
              >
                Buy Now (Cash on Delivery)
              </button>
            </div>

            {/* Quick Actions (Wishlist & Compare) */}
            <div className="flex items-center gap-4 pt-2 text-xs font-semibold text-slate-600">
              <button
                onClick={() => toggleWishlist(product)}
                className={`flex items-center gap-1.5 hover:text-rose-500 transition-colors ${
                  inWishlist ? 'text-rose-500' : ''
                }`}
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-500' : ''}`} />
                {inWishlist ? 'Saved in Wishlist' : 'Add to Wishlist'}
              </button>

              <span className="text-slate-300">|</span>

              <button
                onClick={() => (inCompare ? removeFromCompare(product._id) : addToCompare(product))}
                className={`flex items-center gap-1.5 hover:text-brand-blue transition-colors ${
                  inCompare ? 'text-brand-blue font-bold' : ''
                }`}
              >
                <Scale className="w-4 h-4" />
                {inCompare ? 'In Compare List' : 'Add to Compare'}
              </button>
            </div>
          </div>

          {/* Trust Value Badges */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 text-xs text-brand-grey">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-brand-blue shrink-0" />
              <span>Free Delivery on this order</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-gold shrink-0" />
              <span>1 Year Official Warranty</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>7 Days Return / Exchange</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-brand-blue shrink-0" />
              <span>PTA Approved Guaranteed</span>
            </div>
          </div>
        </div>
      </div>

      {/* TABS: Specifications, Reviews, Warranty */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-8">
        <div className="flex border-b border-slate-200 gap-8 text-sm font-bold">
          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-3 relative transition-colors ${
              activeTab === 'specs'
                ? 'text-brand-blue border-b-2 border-brand-blue'
                : 'text-brand-grey hover:text-brand-navy'
            }`}
          >
            Technical Specifications
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 relative transition-colors ${
              activeTab === 'reviews'
                ? 'text-brand-blue border-b-2 border-brand-blue'
                : 'text-brand-grey hover:text-brand-navy'
            }`}
          >
            Customer Reviews ({reviews.length})
          </button>
          <button
            onClick={() => setActiveTab('warranty')}
            className={`pb-3 relative transition-colors ${
              activeTab === 'warranty'
                ? 'text-brand-blue border-b-2 border-brand-blue'
                : 'text-brand-grey hover:text-brand-navy'
            }`}
          >
            Warranty & PTA Policy
          </button>
        </div>

        {/* Tab 1: Specifications Matrix */}
        {activeTab === 'specs' && product.specs && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-brand-navy">Detailed Technical Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {product.specs.display && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="font-bold text-brand-navy flex items-center gap-2">
                    <Layers className="w-4 h-4 text-brand-blue" /> Display
                  </div>
                  <div className="text-slate-600">Size: {product.specs.display.size}</div>
                  <div className="text-slate-600">Type: {product.specs.display.type}</div>
                  <div className="text-slate-600">Resolution: {product.specs.display.resolution}</div>
                  <div className="text-slate-600">Refresh Rate: {product.specs.display.refreshRate}</div>
                </div>
              )}

              {product.specs.processor && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="font-bold text-brand-navy flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-brand-blue" /> Processor
                  </div>
                  <div className="text-slate-600">Chipset: {product.specs.processor.chipset}</div>
                  <div className="text-slate-600">CPU: {product.specs.processor.cpu}</div>
                  <div className="text-slate-600">GPU: {product.specs.processor.gpu}</div>
                </div>
              )}

              {product.specs.memory && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="font-bold text-brand-navy flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-brand-blue" /> Memory & Storage
                  </div>
                  <div className="text-slate-600">RAM: {product.specs.memory.ram}</div>
                  <div className="text-slate-600">Internal Storage: {product.specs.memory.storage}</div>
                  <div className="text-slate-600">Expandable: {product.specs.memory.expandable}</div>
                </div>
              )}

              {product.specs.camera && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="font-bold text-brand-navy flex items-center gap-2">
                    <Camera className="w-4 h-4 text-brand-blue" /> Camera System
                  </div>
                  <div className="text-slate-600">Main Camera: {product.specs.camera.main}</div>
                  <div className="text-slate-600">Ultrawide: {product.specs.camera.ultrawide}</div>
                  <div className="text-slate-600">Front Selfie: {product.specs.camera.front}</div>
                  <div className="text-slate-600">Video Recording: {product.specs.camera.video}</div>
                </div>
              )}

              {product.specs.battery && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="font-bold text-brand-navy flex items-center gap-2">
                    <Battery className="w-4 h-4 text-brand-blue" /> Battery & Charging
                  </div>
                  <div className="text-slate-600">Capacity: {product.specs.battery.capacity}</div>
                  <div className="text-slate-600">Charging Speed: {product.specs.battery.charging}</div>
                  <div className="text-slate-600">Wireless Charging: {product.specs.battery.wireless}</div>
                </div>
              )}

              {product.specs.connectivity && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="font-bold text-brand-navy flex items-center gap-2">
                    <Wifi className="w-4 h-4 text-brand-blue" /> Network & Connectivity
                  </div>
                  <div className="text-slate-600">Network: {product.specs.connectivity.network}</div>
                  <div className="text-slate-600">Wi-Fi: {product.specs.connectivity.wifi}</div>
                  <div className="text-slate-600">Bluetooth: {product.specs.connectivity.bluetooth}</div>
                  <div className="text-slate-600">USB: {product.specs.connectivity.usb}</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Reviews & Add Review Form */}
        {activeTab === 'reviews' && (
          <div className="space-y-8">
            {/* Review form */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80">
              <h4 className="font-bold text-sm text-brand-navy mb-4">
                Write a Verified Product Review
              </h4>

              {reviewMsg && (
                <div className={`p-3 rounded-xl text-xs font-semibold mb-4 ${
                  reviewMsg.type === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                }`}>
                  {reviewMsg.text}
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Your Rating</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setReviewRating(star)}
                        className="text-amber-400 p-1"
                      >
                        <Star className={`w-6 h-6 ${reviewRating >= star ? 'fill-amber-400' : 'text-slate-300'}`} />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-brand-navy ml-2">{reviewRating} out of 5 stars</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Review Headline</label>
                  <input
                    type="text"
                    required
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    placeholder="e.g. Excellent Battery Life and Camera!"
                    className="w-full bg-white border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Your Feedback</label>
                  <textarea
                    required
                    rows="3"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your detailed impressions with other buyers in Pakistan..."
                    className="w-full bg-white border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={reviewSubmitting}
                  className="bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs px-6 py-2.5 rounded-full shadow transition-all"
                >
                  {reviewSubmitting ? 'Submitting...' : 'Post Review'}
                </button>
              </form>
            </div>

            {/* Existing Reviews List */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm text-brand-navy">Customer Opinions ({reviews.length})</h4>
              {reviews.length === 0 ? (
                <p className="text-xs text-brand-grey italic">Be the first to review this smartphone!</p>
              ) : (
                reviews.map((r) => (
                  <div key={r._id} className="p-4 rounded-2xl border border-slate-100 bg-white space-y-2">
                    <div className="flex items-center justify-between">
                      <Rating value={r.rating} showScore={false} />
                      <span className="text-[10px] text-slate-400">
                        {new Date(r.createdAt).toLocaleDateString('en-PK')}
                      </span>
                    </div>
                    <div className="font-bold text-xs text-brand-navy">{r.title}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{r.comment}</p>
                    <div className="text-[11px] text-brand-grey font-medium">
                      By {r.user?.name || 'Verified Buyer'}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Warranty Policy */}
        {activeTab === 'warranty' && (
          <div className="space-y-4 text-xs text-slate-700 leading-relaxed max-w-3xl">
            <h3 className="text-lg font-bold text-brand-navy">PTA Approval & Warranty Policy</h3>
            <p>
              All smartphones sold through RJ MOBILE are 100% pre-approved and cleared through Pakistan Telecommunication Authority (PTA DIRBS). Every IMEI is verified and active.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="font-bold text-brand-navy">1-Year Official Warranty</div>
                <p className="text-slate-600">Claimable at all authorized regional repair centers across Lahore, Karachi, Islamabad, Peshawar, and Multan.</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="font-bold text-brand-navy">7 Days Checking Warranty</div>
                <p className="text-slate-600">If your sealed device displays any factory hardware malfunction within 7 days of unboxing, we provide immediate replacement.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Related Products Carousel */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-black text-brand-navy tracking-tight">
              Similar Smartphones You Might Like
            </h3>
            <Link to="/mobiles" className="text-xs font-bold text-brand-blue hover:text-brand-blue-dark">
              Explore More
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
