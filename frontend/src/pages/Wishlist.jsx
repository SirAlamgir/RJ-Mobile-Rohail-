import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { wishlistItems, wishlistCount, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const formatPrice = (num) => 'Rs. ' + Number(num || 0).toLocaleString('en-PK');

  if (wishlistItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto my-16 text-center p-10 bg-white rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-brand-navy">Your Wishlist is Empty</h2>
        <p className="text-xs sm:text-sm text-brand-grey max-w-sm mx-auto leading-relaxed">
          Save your favorite flagship phones, compare prices, and keep track of discount drops.
        </p>
        <Link
          to="/mobiles"
          className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs sm:text-sm px-8 py-3.5 rounded-full shadow-md transition-all"
        >
          Explore Mobiles Catalog
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight flex items-center gap-2">
            <Heart className="w-7 h-7 text-rose-500 fill-rose-500" />
            My Saved Wishlist ({wishlistCount})
          </h1>
          <p className="text-xs sm:text-sm text-brand-grey mt-1">
            Devices you have bookmarked for future purchase
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlistItems.map((prod) => (
          <ProductCard key={prod._id || prod} product={prod} />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
