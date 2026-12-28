import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Star, ShoppingBag, ShieldCheck, Truck, Plus, Minus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, getProductById } = useStore();
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [qty, setQty] = useState(1);

  const product = getProductById(id);

  if (!product) {
    return (
      <div className="max-w-xl mx-auto p-8 text-center">
        <img src="/pandit-ji-mart-logo.png" alt="Logo" className="w-24 h-24 mx-auto mb-3" />
        <h1 className="text-xl font-bold text-[#1E2952]">सामग्री नहीं मिली</h1>
        <Link
          to="/products"
          className="inline-block mt-4 px-6 py-2.5 rounded-full bg-[#7C1D1D] text-[#F6D57A] text-sm font-bold"
        >
          सामग्री सूची देखें
        </Link>
      </div>
    );
  }

  const wished = isWishlisted(product.id);
  const discount = product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;
  const related = products.filter((p) => String(p.id) !== String(product.id) && p.category === product.category).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#FFF8EC] pb-24 md:pb-8">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-3">
        {/* Back Header */}
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white shadow-sm border border-[#D49B27]/30 text-xs font-bold text-[#1E2952] tap-scale"
          >
            <ArrowLeft size={15} /> वापस
          </button>
          <button
            onClick={() => toggleWishlist(product)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white shadow-sm border border-[#D49B27]/30 text-xs font-bold text-[#7C1D1D] tap-scale"
          >
            <Heart size={15} className={wished ? 'fill-[#7C1D1D]' : ''} />
            {wished ? 'पसंद में है' : 'पसंद करें'}
          </button>
        </div>

        {/* Main Card */}
        <div className="app-card rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <div className="bg-[#FFF3DB] flex items-center justify-center min-h-[260px] sm:min-h-[340px] relative">
            {discount > 0 && (
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold shadow">
                {discount}% छूट
              </span>
            )}
            <img
              src={product.image}
              alt={product.name}
              className={
                product.hasRealImage
                  ? 'w-full h-full max-h-[420px] object-cover'
                  : 'w-48 h-48 object-contain p-4'
              }
            />
          </div>

          <div className="p-5 sm:p-7 flex flex-col">
            <span className="text-xs font-bold text-[#7C1D1D] bg-[#FFF3DB] self-start px-3 py-1 rounded-full">
              {product.category}
            </span>

            <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E2952] mt-2.5 leading-snug">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-700 text-white text-xs font-bold">
                {product.rating} <Star size={11} className="fill-white" />
              </span>
              <span className="text-xs text-gray-500">{product.reviews} ग्राहकों ने पसंद किया</span>
            </div>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#7C1D1D]">
                ₹{product.price}
              </span>
              {product.mrp > product.price && (
                <span className="text-sm text-gray-400 line-through">₹{product.mrp}</span>
              )}
              <span className="text-xs font-bold text-emerald-700">इन स्टॉक</span>
            </div>

            {/* Qty Stepper */}
            <div className="mt-5 flex items-center gap-3">
              <span className="text-xs font-bold text-[#1E2952]">मात्रा:</span>
              <div className="inline-flex items-center rounded-xl border border-[#D49B27]/50 bg-[#FFF8EC]">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center text-[#7C1D1D] tap-scale"
                >
                  <Minus size={15} />
                </button>
                <span className="w-8 text-center text-sm font-bold text-[#1E2952]">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-9 h-9 flex items-center justify-center text-[#7C1D1D] tap-scale"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            {/* Desktop Add to Cart */}
            <div className="hidden md:flex gap-3 mt-5">
              <button
                onClick={() => addToCart(product, qty)}
                className="flex-1 py-3 rounded-2xl bg-[#7C1D1D] hover:bg-[#581212] text-[#F6D57A] font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg tap-scale"
              >
                <ShoppingBag size={18} /> कार्ट में जोड़ें (₹{product.price * qty})
              </button>
              <Link
                to="/cart"
                onClick={() => addToCart(product, qty)}
                className="px-6 py-3 rounded-2xl gold-gradient text-[#1E2952] font-extrabold text-sm flex items-center justify-center shadow tap-scale"
              >
                अभी खरीदें
              </Link>
            </div>

            <div className="mt-5 space-y-3 border-t border-amber-100 pt-4">
              <div>
                <h2 className="text-xs font-extrabold text-[#1E2952] uppercase">सामग्री की जानकारी</h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">{product.description}</p>
              </div>
              <div>
                <h2 className="text-xs font-extrabold text-[#1E2952] uppercase">पूजा में उपयोग</h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">{product.usage}</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 bg-[#FFF8EC] p-2.5 rounded-xl text-[11px] font-semibold text-[#1E2952]">
                <ShieldCheck size={16} className="text-[#7C1D1D] shrink-0" /> 100% शुद्ध सामग्री
              </div>
              <div className="flex items-center gap-2 bg-[#FFF8EC] p-2.5 rounded-xl text-[11px] font-semibold text-[#1E2952]">
                <Truck size={16} className="text-[#7C1D1D] shrink-0" /> तेज़ सुरक्षित डिलीवरी
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-7">
            <h2 className="text-lg font-extrabold text-[#1E2952] mb-3">
              🔸 संबंधित पूजा सामग्री
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Bottom Buy Bar */}
      <div
        className="md:hidden fixed bottom-16 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#D49B27]/35 px-3 py-2.5 flex items-center gap-2.5 shadow-lg"
      >
        <div className="min-w-0">
          <p className="text-[10px] text-gray-500">कुल राशि</p>
          <p className="text-base font-extrabold text-[#7C1D1D] leading-tight">
            ₹{product.price * qty}
          </p>
        </div>
        <button
          onClick={() => addToCart(product, qty)}
          className="flex-1 py-2.5 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-xs font-extrabold flex items-center justify-center gap-1.5 tap-scale shadow"
        >
          <ShoppingBag size={15} /> कार्ट में जोड़ें
        </button>
        <Link
          to="/cart"
          onClick={() => addToCart(product, qty)}
          className="px-4 py-2.5 rounded-xl gold-gradient text-[#1E2952] text-xs font-extrabold tap-scale shadow"
        >
          खरीदें
        </Link>
      </div>
    </div>
  );
}
