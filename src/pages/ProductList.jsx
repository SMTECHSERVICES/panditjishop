import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Heart, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products } = useStore();
  const { wishlist } = useCart();

  const initialCat = searchParams.get('category') || 'सभी';
  const initialQ = searchParams.get('q') || '';
  const initialTab = searchParams.get('tab') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES.includes(initialCat) ? initialCat : 'सभी'
  );
  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [sortBy, setSortBy] = useState('default');
  const [showWishlistOnly, setShowWishlistOnly] = useState(initialTab === 'wishlist');

  useEffect(() => {
    const cat = searchParams.get('category');
    const q = searchParams.get('q');
    const tab = searchParams.get('tab');
    if (cat && CATEGORIES.includes(cat)) setSelectedCategory(cat);
    if (q !== null) setSearchQuery(q);
    setShowWishlistOnly(tab === 'wishlist');
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const wishIds = new Set(wishlist.map((w) => w.id));
    let list = products.filter((p) => {
      if (showWishlistOnly && !wishIds.has(p.id)) return false;
      if (!showWishlistOnly && selectedCategory !== 'सभी' && p.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => Number(b.rating) - Number(a.rating));
    }

    return list;
  }, [products, selectedCategory, searchQuery, sortBy, showWishlistOnly, wishlist]);

  const selectCategory = (cat) => {
    setShowWishlistOnly(false);
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    next.delete('tab');
    if (cat === 'सभी') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next);
  };

  return (
    <div className="min-h-screen bg-[#FFF8EC]">
      {/* Sticky Filter Bar */}
      <div className="sticky top-16 z-30 bg-[#FFF8EC]/95 backdrop-blur-md border-b border-[#D49B27]/25 px-3 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto space-y-2.5">
          {/* Search + Sort Row */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7C1D1D]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="सामग्री खोजें..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-[#D49B27]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#D49B27]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400"
                  aria-label="खोज साफ़ करें"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="relative shrink-0">
              <SlidersHorizontal
                size={14}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#1E2952] pointer-events-none"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="क्रम बदलें"
                className="pl-7 pr-2.5 py-2 rounded-xl bg-white border border-[#D49B27]/35 text-xs font-semibold text-[#1E2952] focus:outline-none focus:ring-2 focus:ring-[#D49B27]"
              >
                <option value="default">लोकप्रिय</option>
                <option value="price-asc">कीमत: कम से ज्यादा</option>
                <option value="price-desc">कीमत: ज्यादा से कम</option>
                <option value="rating">रेटिंग</option>
              </select>
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-0.5">
            {CATEGORIES.map((cat) => {
              const active = !showWishlistOnly && selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => selectCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition tap-scale border ${
                    active
                      ? 'bg-[#7C1D1D] text-[#F6D57A] border-[#7C1D1D] shadow-sm'
                      : 'bg-white text-[#1E2952] border-[#D49B27]/35 hover:bg-[#FFF3DB]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}

            <button
              onClick={() => {
                setShowWishlistOnly((prev) => !prev);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition tap-scale border flex items-center gap-1 ${
                showWishlistOnly
                  ? 'bg-[#7C1D1D] text-[#F6D57A] border-[#7C1D1D]'
                  : 'bg-white text-[#7C1D1D] border-[#D49B27]/35 hover:bg-[#FFF3DB]'
              }`}
            >
              <Heart size={12} className={showWishlistOnly ? 'fill-[#F6D57A]' : ''} />
              पसंद ({wishlist.length})
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-base sm:text-xl font-extrabold text-[#1E2952]">
            {showWishlistOnly ? '❤️ आपकी पसंद सूची' : `🛍️ ${selectedCategory === 'सभी' ? 'सभी पूजा सामग्री' : selectedCategory}`}
          </h1>
          <span className="text-xs font-semibold text-gray-500">
            {filteredProducts.length} सामग्री
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="app-card rounded-3xl p-8 text-center my-6">
            <img
              src="/pandit-ji-mart-logo.png"
              alt="Pandit Ji Mart"
              className="w-20 h-20 mx-auto mb-3 opacity-85"
            />
            <h2 className="text-base font-bold text-[#1E2952]">कोई सामग्री नहीं मिली</h2>
            <p className="text-xs text-gray-500 mt-1">
              दूसरा नाम खोजें या सभी कैटेगरी देखें।
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                selectCategory('सभी');
              }}
              className="mt-4 px-5 py-2 rounded-full bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold tap-scale"
            >
              सभी सामग्री देखें
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
