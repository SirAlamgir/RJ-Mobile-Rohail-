import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Scale, ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import Rating from './Rating';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();

  const inWishlist = isInWishlist(product._id);
  const inCompare = isInCompare(product._id);

  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const originalPrice = product.discountPrice > 0 ? product.price : null;
  const discountPercent = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const formatPrice = (num) => {
    return 'Rs. ' + Number(num).toLocaleString('en-PK');
  };

  const handleCompareClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCompare) {
      removeFromCompare(product._id);
    } else {
      addToCompare(product);
    }
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 hover:border-brand-blue/30 overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col relative">
      {/* Badges container */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
        {discountPercent > 0 && (
          <span className="bg-gradient-to-r from-rose-500 to-red-600 text-white font-bold text-[11px] px-2.5 py-0.5 rounded-full shadow-sm">
            Save {discountPercent}%
          </span>
        )}
        {product.isFeatured && (
          <span className="bg-brand-navy text-brand-gold font-semibold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-brand-gold/20">
            Featured
          </span>
        )}
        {product.isBestseller && !product.isFeatured && (
          <span className="bg-brand-blue text-white font-semibold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full">
            Bestseller
          </span>
        )}
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
        <button
          onClick={handleWishlistClick}
          aria-label="Wishlist"
          className={`p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${
            inWishlist
              ? 'bg-rose-50 text-rose-500 hover:bg-rose-100'
              : 'bg-white/90 text-brand-charcoal hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-500' : ''}`} />
        </button>

        <button
          onClick={handleCompareClick}
          aria-label="Compare"
          title={inCompare ? 'Remove from compare' : 'Add to compare'}
          className={`p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${
            inCompare
              ? 'bg-brand-blue text-white'
              : 'bg-white/90 text-brand-charcoal hover:text-brand-blue hover:bg-white'
          }`}
        >
          <Scale className="w-4 h-4" />
        </button>
      </div>

      {/* Product Image */}
      <Link to={`/product/${product.slug}`} className="block relative pt-[85%] overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <img
          src={product.images && product.images[0] ? product.images[0] : 'https://via.placeholder.com/400?text=RJ+Mobile'}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </Link>

      {/* Product Information */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow">
        {/* Brand & Stock Status */}
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="font-semibold text-brand-blue uppercase tracking-wider text-[11px]">
            {product.brand?.name || 'Smartphone'}
          </span>
          <span className={`text-[11px] font-medium flex items-center gap-1 ${product.stock > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
            {product.stock > 5 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left` : 'Out of Stock'}
          </span>
        </div>

        {/* Title */}
        <Link to={`/product/${product.slug}`} className="font-bold text-brand-navy hover:text-brand-blue text-sm sm:text-base line-clamp-2 mb-2 transition-colors">
          {product.name}
        </Link>

        {/* Key specs highlight */}
        {product.specs?.memory && (
          <div className="flex items-center gap-2 text-xs text-brand-grey mb-2.5">
            <span className="bg-slate-100 px-2 py-0.5 rounded text-[11px] font-medium text-slate-700">
              {product.specs.memory.ram} RAM
            </span>
            <span className="bg-slate-100 px-2 py-0.5 rounded text-[11px] font-medium text-slate-700">
              {product.specs.memory.storage} ROM
            </span>
            {product.specs.display?.refreshRate && (
              <span className="bg-slate-100 px-2 py-0.5 rounded text-[11px] font-medium text-slate-700 hidden sm:inline">
                {product.specs.display.refreshRate}
              </span>
            )}
          </div>
        )}

        {/* Rating */}
        <div className="mb-3">
          <Rating value={product.rating || 4.5} numReviews={product.numReviews} />
        </div>

        {/* Price & Action */}
        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="font-extrabold text-brand-navy text-lg sm:text-xl leading-tight">
              {formatPrice(price)}
            </div>
            {originalPrice && (
              <div className="text-xs text-slate-400 line-through">
                {formatPrice(originalPrice)}
              </div>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className={`p-2.5 rounded-xl font-medium flex items-center justify-center transition-all duration-200 ${
              product.stock <= 0
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-brand-blue hover:bg-brand-blue-dark text-white shadow-md shadow-brand-blue/20 hover:scale-105 active:scale-95'
            }`}
            title={product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
