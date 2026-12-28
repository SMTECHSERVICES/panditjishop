import { Link } from 'react-router-dom';
import { Heart, Plus, Minus, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Tilt3DCard from './Tilt3DCard';

export default function ProductCard({ product }) {
  const { cartItems, addToCart, updateQty, toggleWishlist, isWishlisted } = useCart();
  const cartItem = cartItems.find((i) => i.id === product.id);
  const wished = isWishlisted(product.id);
  const discount = product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;

  return (
    <Tilt3DCard className="h-full" maxTilt={6}>
      <div className="app-card rounded-2xl overflow-hidden flex flex-col h-full relative group transition hover:shadow-xl">
      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          toggleWishlist(product);
        }}
        aria-label="पसंद सूची में जोड़ें"
        className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-white/90 shadow flex items-center justify-center tap-scale"
      >
        <Heart
          size={16}
          className={wished ? 'fill-[#7C1D1D] text-[#7C1D1D]' : 'text-gray-500'}
        />
      </button>

      {/* Discount Badge */}
      {discount > 0 && (
        <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full bg-[#7C1D1D] text-[#F6D57A] text-[10px] font-bold shadow">
          {discount}% छूट
        </span>
      )}

      {/* Image + Title Link */}
      <Link to={`/product/${product.id}`} className="flex flex-col flex-1">
        <div className="w-full h-36 sm:h-44 bg-[#FFF3DB] overflow-hidden flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = '/pandit-ji-mart-logo.png';
              e.currentTarget.className = 'w-24 h-24 object-contain opacity-90';
            }}
            className={
              product.hasRealImage
                ? 'w-full h-full object-cover group-hover:scale-105 transition duration-300'
                : 'w-24 h-24 object-contain opacity-90'
            }
          />
        </div>

        <div className="p-2.5 sm:p-3 flex flex-col flex-1">
          <span className="text-[10px] font-semibold text-[#7C1D1D]/80 uppercase tracking-wide">
            {product.category}
          </span>
          <h3 className="text-xs sm:text-sm font-bold text-[#1E2952] mt-0.5 line-clamp-2 leading-snug">
            {product.name}
          </h3>

          <div className="flex items-center gap-1 mt-1.5">
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-bold">
              {product.rating} <Star size={9} className="fill-white" />
            </span>
            <span className="text-[10px] text-gray-500">({product.reviews})</span>
          </div>

          <div className="mt-auto pt-2 flex items-baseline gap-1.5">
            <span className="text-sm sm:text-base font-extrabold text-[#7C1D1D]">
              ₹{product.price}
            </span>
            {product.mrp > product.price && (
              <span className="text-[11px] text-gray-400 line-through">
                ₹{product.mrp}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Instant Add / Stepper Button */}
      <div className="px-2.5 pb-2.5 sm:px-3 sm:pb-3">
        {product.inStock === false ? (
          <div className="w-full h-9 rounded-xl bg-gray-100 text-gray-500 border border-gray-200 text-xs font-bold flex items-center justify-center">
            स्टॉक समाप्त
          </div>
        ) : cartItem ? (
          <div className="flex items-center justify-between rounded-xl bg-[#7C1D1D] text-white h-9 px-1 shadow-sm">
            <button
              onClick={() => updateQty(product.id, cartItem.qty - 1)}
              className="w-7 h-7 rounded-lg hover:bg-white/15 flex items-center justify-center tap-scale"
              aria-label="घटाएं"
            >
              <Minus size={14} />
            </button>
            <span className="text-sm font-bold text-[#F6D57A]">{cartItem.qty}</span>
            <button
              onClick={() => updateQty(product.id, cartItem.qty + 1)}
              className="w-7 h-7 rounded-lg hover:bg-white/15 flex items-center justify-center tap-scale"
              aria-label="बढ़ाएं"
            >
              <Plus size={14} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => addToCart(product)}
            className="w-full h-9 rounded-xl bg-[#FFF3DB] hover:bg-[#D49B27] text-[#7C1D1D] hover:text-[#1E2952] border border-[#D49B27]/50 text-xs sm:text-sm font-bold transition flex items-center justify-center gap-1 tap-scale"
          >
            <Plus size={15} /> कार्ट में जोड़ें
          </button>
        )}
      </div>
      </div>
    </Tilt3DCard>
  );
}
