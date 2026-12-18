import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    itemsCount,
    subtotal,
    shippingCost,
    total,
    freeShippingThreshold,
    freeShippingProgress,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const formatPrice = (num) => 'Rs. ' + Number(num).toLocaleString('en-PK');
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto my-16 text-center p-10 bg-white rounded-3xl border border-slate-200/80 shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-brand-blue flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-brand-navy mb-2">Your Shopping Cart is Empty</h2>
        <p className="text-xs sm:text-sm text-brand-grey mb-6 leading-relaxed">
          Looks like you haven't added any smartphones or accessories to your cart yet.
        </p>
        <Link
          to="/mobiles"
          className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs sm:text-sm px-8 py-3.5 rounded-full shadow-md transition-all"
        >
          Explore Smartphones Catalog
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-2">
        <h1 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
          Shopping Cart ({itemsCount} {itemsCount === 1 ? 'item' : 'items'})
        </h1>
        <button
          onClick={clearCart}
          className="text-xs text-rose-600 hover:text-rose-700 font-semibold self-start sm:self-auto"
        >
          Clear All Items
        </button>
      </div>

      {/* Free Shipping Progress Alert */}
      <div className="bg-blue-50 border border-blue-200/70 p-4 rounded-2xl flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-brand-blue flex items-center gap-1.5">
            <Truck className="w-4 h-4" />
            {remainingForFreeShipping > 0
              ? `Add ${formatPrice(remainingForFreeShipping)} more to qualify for FREE TCS Express Shipping!`
              : '🎉 You have unlocked FREE Express Delivery on this order!'}
          </span>
          <span className="text-slate-600">{Math.round(freeShippingProgress)}%</span>
        </div>
        <div className="w-full bg-blue-200/60 h-2 rounded-full overflow-hidden">
          <div
            className="bg-brand-blue h-full rounded-full transition-all duration-500"
            style={{ width: `${freeShippingProgress}%` }}
          ></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Cart Items List */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm divide-y divide-slate-100">
          {cartItems.map((item) => (
            <div key={`${item.product}-${item.color}`} className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              {/* Product Info */}
              <div className="flex items-center gap-4">
                <Link to={`/product/${item.slug}`} className="w-20 h-20 bg-slate-50 rounded-2xl p-2 shrink-0 border border-slate-100 flex items-center justify-center">
                  <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                </Link>
                <div className="space-y-1">
                  <Link to={`/product/${item.slug}`} className="font-bold text-sm sm:text-base text-brand-navy hover:text-brand-blue line-clamp-1">
                    {item.name}
                  </Link>
                  {item.color && (
                    <div className="text-xs text-brand-grey font-medium">
                      Color: <span className="text-brand-navy font-semibold">{item.color}</span>
                    </div>
                  )}
                  <div className="text-xs sm:text-sm font-black text-brand-blue sm:hidden">
                    {formatPrice(item.price)}
                  </div>
                </div>
              </div>

              {/* Price, Quantity, Subtotal, Delete */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-0 border-slate-50">
                <div className="hidden sm:block text-right">
                  <div className="text-sm font-black text-brand-navy">
                    {formatPrice(item.price)}
                  </div>
                  {item.originalPrice > item.price && (
                    <div className="text-xs text-slate-400 line-through">
                      {formatPrice(item.originalPrice)}
                    </div>
                  )}
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                  <button
                    onClick={() => updateQuantity(item.product, item.color, item.quantity - 1)}
                    className="px-2.5 py-1 text-slate-600 hover:bg-slate-200 font-bold text-xs"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 text-xs font-bold text-brand-navy">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product, item.color, item.quantity + 1)}
                    className="px-2.5 py-1 text-slate-600 hover:bg-slate-200 font-bold text-xs"
                  >
                    +
                  </button>
                </div>

                <div className="text-right min-w-[90px]">
                  <div className="text-sm font-black text-brand-navy">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.product, item.color)}
                  className="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 transition-colors"
                  title="Remove from cart"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-5 sticky top-28">
          <h3 className="font-extrabold text-base text-brand-navy">Order Summary</h3>

          <div className="space-y-3 text-xs text-slate-600">
            <div className="flex items-center justify-between">
              <span>Items Subtotal</span>
              <span className="font-bold text-brand-navy">{formatPrice(subtotal)}</span>
            </div>

            <div className="flex items-center justify-between">
              <span>TCS Express Shipping</span>
              <span className={`font-bold ${shippingCost === 0 ? 'text-emerald-600' : 'text-brand-navy'}`}>
                {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span>Sales Tax & PTA Duty</span>
              <span className="font-bold text-emerald-600">Included</span>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-base font-black text-brand-navy">
              <span>Estimated Total</span>
              <span className="text-xl font-black text-brand-blue">{formatPrice(total)}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full bg-brand-blue hover:bg-brand-blue-dark text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-md shadow-brand-blue/20 hover:scale-[1.02] active:scale-[0.98]"
          >
            Proceed to Checkout
            <ArrowRight className="w-4 h-4" />
          </button>

          <Link
            to="/mobiles"
            className="block text-center text-xs font-bold text-brand-grey hover:text-brand-navy transition-colors pt-1"
          >
            ← Continue Shopping
          </Link>

          {/* Value Badges */}
          <div className="pt-4 border-t border-slate-100 space-y-2 text-[11px] text-brand-grey">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <span>100% PTA Approved Genuine Stock</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-3.5 h-3.5 text-brand-blue shrink-0" />
              <span>Cash on Delivery Available Nationwide</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
