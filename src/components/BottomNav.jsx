import { Link, useLocation } from 'react-router-dom';
import { Home, Store, CalendarCheck, BookOpen, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const tabs = [
  { label: 'होम', path: '/', icon: Home },
  { label: 'सामग्री', path: '/products', icon: Store },
  { label: 'पंडित जी', path: '/pandit-booking', icon: CalendarCheck },
  { label: 'विधि', path: '/vidhi-chalisa', icon: BookOpen },
  { label: 'कार्ट', path: '/cart', icon: ShoppingBag, isCart: true },
];

export default function BottomNav() {
  const location = useLocation();
  const { totalItems } = useCart();

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-[#D49B27]/30 shadow-[0_-4px_20px_rgba(30,41,82,0.08)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="grid grid-cols-5 h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active =
            tab.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(tab.path);

          return (
            <Link
              key={tab.path}
              to={tab.path}
              className="flex flex-col items-center justify-center gap-0.5 relative tap-scale"
            >
              <div
                className={`relative flex items-center justify-center w-11 h-7 rounded-full transition-colors ${
                  active ? 'bg-[#7C1D1D] text-[#F6D57A]' : 'text-[#5c514b]'
                }`}
              >
                <Icon size={19} strokeWidth={active ? 2.4 : 2} />
                {tab.isCart && totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#D49B27] text-[#1E2952] text-[10px] font-extrabold flex items-center justify-center shadow">
                    {totalItems}
                  </span>
                )}
              </div>
              <span
                className={`text-[11px] leading-tight ${
                  active ? 'font-bold text-[#7C1D1D]' : 'font-medium text-[#5c514b]'
                }`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
