import { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function SearchBar() {
  const { products } = useStore();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [query, products]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) {
      navigate(`/products?q=${encodeURIComponent(q)}`);
      setFocused(false);
    } else {
      navigate('/products');
    }
  };

  return (
    <div className="px-3 sm:px-6 my-4 max-w-3xl mx-auto relative z-30">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search size={18} className="absolute left-4 text-[#7C1D1D]" />
        <input
          type="text"
          value={query}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 180)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="पूजा थाली, कलश, हवन सामग्री खोजें..."
          className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white shadow-md border border-[#D49B27]/35 focus:outline-none focus:ring-2 focus:ring-[#D49B27] text-sm sm:text-base placeholder:text-gray-400"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="खोज साफ़ करें"
            className="absolute right-3 p-1 rounded-full text-gray-400 hover:text-gray-700"
          >
            <X size={16} />
          </button>
        )}
      </form>

      {/* Instant Suggestions Dropdown */}
      {focused && matches.length > 0 && (
        <div className="absolute left-3 right-3 sm:left-6 sm:right-6 top-full mt-2 bg-white rounded-2xl shadow-2xl border border-[#D49B27]/30 overflow-hidden divide-y divide-amber-100">
          {matches.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="flex items-center gap-3 p-2.5 hover:bg-[#FFF8EC] transition"
            >
              <img
                src={item.image}
                alt={item.name}
                className={`w-10 h-10 rounded-lg object-cover shrink-0 ${
                  item.hasRealImage ? '' : 'object-contain p-1 bg-[#FFF3DB]'
                }`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#1E2952] truncate">{item.name}</p>
                <p className="text-[11px] text-gray-500">{item.category}</p>
              </div>
              <span className="text-sm font-bold text-[#7C1D1D] shrink-0">₹{item.price}</span>
            </Link>
          ))}
          <button
            type="button"
            onMouseDown={handleSubmit}
            className="w-full py-2.5 text-center text-xs font-bold text-[#7C1D1D] bg-[#FFF8EC] hover:bg-[#FFF3DB]"
          >
            सभी परिणाम देखें →
          </button>
        </div>
      )}
    </div>
  );
}
