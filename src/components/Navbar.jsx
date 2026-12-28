import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Heart, Phone, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

const navLinks = [
  { name: 'होम', href: '/', emoji: '🏠' },
  { name: 'पूजा सामग्री', href: '/products', emoji: '🛍️' },
  { name: 'ऑर्डर ट्रैक करें', href: '/track-order', emoji: '📦' },
  { name: 'पंडित बुकिंग', href: '/pandit-booking', emoji: '🙏' },
  { name: 'पूजन विधि / चालीसा', href: '/vidhi-chalisa', emoji: '📖' },
  { name: 'तीर्थ दर्शन', href: '/tirth-darshan', emoji: '🛕' },
  { name: 'पंडित निर्देशिका', href: '/pandit-directory', emoji: '🪔' },
  { name: 'पंडित जॉब पोर्टल', href: '/job-portal', emoji: '💼' },
  { name: 'पंडित रजिस्ट्रेशन', href: '/pandit-register', emoji: '📝' },
  { name: 'एडमिन डैशबोर्ड', href: '/admin', emoji: '⚙️' },
  { name: 'संपर्क करें', href: '/contact', emoji: '📞' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { totalItems, wishlist } = useCart();
  const location = useLocation();

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#7C1D1D] text-white shadow-lg border-b border-[#D49B27]/50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Brand + New Circular Gold Logo */}
            <Link to="/" className="flex items-center gap-2.5 tap-scale min-w-0">
              <div className="w-11 h-11 rounded-full bg-white/10 p-0.5 gold-ring shrink-0 overflow-hidden">
                <img
                  src="/pandit-ji-mart-logo.png"
                  alt="Pandit Ji Mart Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="leading-tight truncate">
                <span className="block text-base sm:text-lg font-bold tracking-wide text-[#F6D57A] truncate">
                  Pandit Ji Mart
                </span>
                <span className="block text-[10px] sm:text-xs text-[#FFF3DB]/90 truncate">
                  दिव्यता और शुद्धता एक साथ
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.slice(0, 6).map((link) => {
                const active = location.pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
                      active
                        ? 'bg-[#D49B27] text-[#1E2952] font-semibold'
                        : 'text-[#FFF8EC] hover:bg-white/10'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Action Icons */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <Link
                to="/products?tab=wishlist"
                aria-label="पसंद सूची"
                className="relative p-2 rounded-full hover:bg-white/10 tap-scale"
              >
                <Heart size={20} className="text-[#F6D57A]" />
                {wishlist.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#F6D57A] text-[#581212] text-[10px] font-bold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                aria-label="कार्ट"
                className="relative p-2 rounded-full hover:bg-white/10 tap-scale"
              >
                <ShoppingBag size={20} className="text-[#FFF8EC]" />
                {totalItems > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[17px] h-4 px-1 rounded-full bg-[#D49B27] text-[#1E2952] text-[10px] font-extrabold flex items-center justify-center shadow">
                    {totalItems}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setDrawerOpen(true)}
                aria-label="मेन्यू खोलें"
                className="p-2 rounded-full hover:bg-white/10 tap-scale lg:hidden"
              >
                <Menu size={22} className="text-[#FFF8EC]" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-over App Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[80] flex">
          <div
            className="flex-1 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="w-[82%] max-w-xs bg-[#FFF8EC] h-full shadow-2xl flex flex-col animate-slide-up overflow-y-auto">
            {/* Drawer Header */}
            <div className="maroon-gradient p-5 text-white relative">
              <button
                onClick={() => setDrawerOpen(false)}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-white/15 hover:bg-white/25"
                aria-label="बंद करें"
              >
                <X size={20} />
              </button>
              <div className="flex items-center gap-3 mt-1">
                <img
                  src="/pandit-ji-mart-logo.png"
                  alt="Pandit Ji Mart"
                  className="w-16 h-16 rounded-full gold-ring bg-white/10 object-contain"
                />
                <div>
                  <h2 className="text-lg font-bold text-[#F6D57A]">Pandit Ji Mart</h2>
                  <p className="text-xs text-[#FFF3DB]/90">दिव्यता और शुद्धता एक साथ</p>
                  <span className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full bg-[#D49B27]/25 border border-[#F6D57A]/40 text-[10px] text-[#F6D57A]">
                    <Sparkles size={10} /> 100% शुद्ध सामग्री
                  </span>
                </div>
              </div>
            </div>

            {/* Drawer Links */}
            <div className="p-3 space-y-1 flex-1">
              {navLinks.map((link) => {
                const active = location.pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition tap-scale ${
                      active
                        ? 'bg-[#7C1D1D] text-[#F6D57A] shadow-sm'
                        : 'text-[#1E2952] hover:bg-[#FFF3DB]'
                    }`}
                  >
                    <span className="text-base">{link.emoji}</span>
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-[#D49B27]/25 bg-[#FFF3DB]/60">
              <a
                href="tel:08505959159"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#1E2952] text-white text-sm font-semibold tap-scale"
              >
                <Phone size={16} /> कॉल करें: 08505959159
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
