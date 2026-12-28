import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Truck, PackageCheck, CheckCircle2, Box, MapPin, MessageCircle, XCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const TRACK_STEPS = [
  { key: 'नया ऑर्डर', label: 'ऑर्डर मिला', icon: CheckCircle2 },
  { key: 'पुष्टि हुई', label: 'पुष्टि हुई', icon: PackageCheck },
  { key: 'पैक किया गया', label: 'पैक हुआ', icon: Box },
  { key: 'रास्ते में है', label: 'रास्ते में', icon: Truck },
  { key: 'डिलीवर हो गया', label: 'डिलीवर', icon: MapPin },
];

export default function OrderTracking() {
  const [searchParams] = useSearchParams();
  const { findOrders, orders } = useStore();
  const [query, setQuery] = useState(searchParams.get('id') || '');
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const idFromUrl = searchParams.get('id');
    if (idFromUrl) {
      setQuery(idFromUrl);
      setResults(findOrders(idFromUrl));
      setSearched(true);
    }
  }, [searchParams, findOrders]);

  const handleSearch = (e) => {
    e.preventDefault();
    setResults(findOrders(query));
    setSearched(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-6 py-6 min-h-[70vh]">
      <div className="text-center mb-5">
        <h1 className="text-2xl font-extrabold text-[#1E2952]">📦 ऑर्डर ट्रैक करें</h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          अपना <strong>ऑर्डर ID</strong> (जैसे: PJM-100241) या <strong>मोबाइल नंबर</strong> डालें।
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="app-card rounded-2xl p-2 flex items-center gap-2 mb-5">
        <Search size={18} className="text-[#7C1D1D] ml-2 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ऑर्डर ID या मोबाइल नंबर लिखें..."
          className="flex-1 py-2 text-sm focus:outline-none bg-transparent"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold tap-scale shrink-0"
        >
          ट्रैक करें
        </button>
      </form>

      {/* Quick Demo IDs */}
      {!searched && orders.length > 0 && (
        <div className="mb-5 text-center">
          <p className="text-[11px] text-gray-500 mb-2">उदाहरण ऑर्डर ID (क्लिक करके देखें):</p>
          <div className="flex flex-wrap justify-center gap-2">
            {orders.slice(0, 3).map((o) => (
              <button
                key={o.id}
                onClick={() => {
                  setQuery(o.id);
                  setResults([o]);
                  setSearched(true);
                }}
                className="px-3 py-1 rounded-full bg-white border border-[#D49B27]/40 text-xs font-bold text-[#1E2952] hover:bg-[#FFF3DB] tap-scale"
              >
                {o.id}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {searched && results.length === 0 && (
        <div className="app-card rounded-2xl p-6 text-center">
          <p className="text-sm font-bold text-[#1E2952]">कोई ऑर्डर नहीं मिला</p>
          <p className="text-xs text-gray-500 mt-1">
            कृपया सही ऑर्डर ID या मोबाइल नंबर जांचें।
          </p>
        </div>
      )}

      <div className="space-y-4">
        {results.map((order) => {
          const isCancelled = order.status === 'रद्द';
          const currentIdx = TRACK_STEPS.findIndex((s) => s.key === order.status);

          return (
            <div key={order.id} className="app-card rounded-3xl p-4 sm:p-6 space-y-4 animate-slide-up">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 pb-3">
                <div>
                  <p className="text-xs text-gray-500">ऑर्डर ID</p>
                  <p className="text-base font-extrabold text-[#7C1D1D]">{order.id}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    isCancelled
                      ? 'bg-red-100 text-red-700'
                      : order.status === 'डिलीवर हो गया'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {order.status}
                </span>
              </div>

              {/* 5-step Visual Progress Bar */}
              {isCancelled ? (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold">
                  <XCircle size={18} /> यह ऑर्डर रद्द कर दिया गया है।
                </div>
              ) : (
                <div className="grid grid-cols-5 gap-1 pt-1">
                  {TRACK_STEPS.map((step, idx) => {
                    const Icon = step.icon;
                    const done = idx <= currentIdx;
                    return (
                      <div key={step.key} className="flex flex-col items-center text-center">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                            done
                              ? 'bg-[#7C1D1D] text-[#F6D57A] shadow-md'
                              : 'bg-gray-100 text-gray-400'
                          }`}
                        >
                          <Icon size={17} />
                        </div>
                        <span
                          className={`mt-1.5 text-[10px] sm:text-xs font-semibold leading-tight ${
                            done ? 'text-[#1E2952]' : 'text-gray-400'
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Order Details */}
              <div className="bg-[#FFF8EC] rounded-2xl p-3 text-xs space-y-1.5">
                <p><strong>ग्राहक:</strong> {order.customerName} ({order.phone})</p>
                <p><strong>पता:</strong> {order.address} {order.pincode}</p>
                <p><strong>भुगतान:</strong> {order.paymentMode} • <strong>कुल:</strong> ₹{order.total}</p>
                <p className="text-gray-500">
                  <strong>तारीख:</strong> {new Date(order.createdAt).toLocaleString('hi-IN')}
                </p>
              </div>

              <div className="space-y-2">
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-[#1E2952]">
                      {item.name} × {item.qty}
                    </span>
                    <span className="font-bold text-[#7C1D1D]">₹{item.price * item.qty}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-amber-100">
                <a
                  href={`https://wa.me/918505959159?text=${encodeURIComponent(
                    `नमस्ते! मुझे अपने ऑर्डर ${order.id} के बारे में जानकारी चाहिए।`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 tap-scale"
                >
                  <MessageCircle size={15} /> सहायता (WhatsApp)
                </a>
                <Link
                  to="/products"
                  className="flex-1 py-2.5 rounded-xl bg-[#FFF3DB] text-[#7C1D1D] text-xs font-bold flex items-center justify-center tap-scale"
                >
                  और खरीदारी करें
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
