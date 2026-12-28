import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  CalendarCheck,
  BookOpen,
  Compass,
  Flame,
  Briefcase,
  ShieldCheck,
  Truck,
  Sparkles,
  Sun,
  Award,
} from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import SearchBar from '../components/SearchBar';
import CategorySlider from '../components/CategorySlider';
import ProductCard from '../components/ProductCard';
import InstallAppBanner from '../components/InstallAppBanner';
import { useStore } from '../context/StoreContext';

const quickServices = [
  { label: 'पूजा थाली', to: '/products?category=पूजा थाली', icon: ShoppingBag, color: 'bg-amber-100 text-amber-800' },
  { label: 'पंडित बुकिंग', to: '/pandit-booking', icon: CalendarCheck, color: 'bg-rose-100 text-rose-800' },
  { label: 'पूजन विधि', to: '/vidhi-chalisa', icon: BookOpen, color: 'bg-indigo-100 text-indigo-800' },
  { label: 'तीर्थ दर्शन', to: '/tirth-darshan', icon: Compass, color: 'bg-emerald-100 text-emerald-800' },
  { label: 'हवन सामग्री', to: '/products?category=हवन सामग्री', icon: Flame, color: 'bg-orange-100 text-orange-800' },
  { label: 'जॉब पोर्टल', to: '/job-portal', icon: Briefcase, color: 'bg-purple-100 text-purple-800' },
];

const trustItems = [
  { icon: ShieldCheck, title: '100% शुद्ध सामग्री', sub: 'वैदिक मानक' },
  { icon: Award, title: 'प्रमाणित पंडित जी', sub: 'अनुभवी आचार्य' },
  { icon: Truck, title: 'तेज़ डिलीवरी', sub: 'पूरे भारत में' },
  { icon: Sparkles, title: 'आसान ऑर्डर', sub: 'WhatsApp सपोर्ट' },
];

export default function Home() {
  const { products } = useStore();
  const featuredThalis = products.filter((p) => p.isThali);
  const todayStr = new Date().toLocaleDateString('hi-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-[#FFF8EC]">
      <InstallAppBanner />
      <HeroBanner />
      <SearchBar />

      {/* Quick Services Grid — Mobile Super-App Feel */}
      <section className="px-3 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3">
          {quickServices.map((svc) => {
            const Icon = svc.icon;
            return (
              <Link
                key={svc.label}
                to={svc.to}
                className="app-card tile-3d rounded-2xl p-3 flex flex-col items-center justify-center gap-1.5 text-center hover:border-[#D49B27]/70"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${svc.color}`}>
                  <Icon size={20} />
                </div>
                <span className="text-[11px] sm:text-xs font-bold text-[#1E2952] leading-tight">
                  {svc.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <CategorySlider />

      {/* Daily Shubh Muhurat Card */}
      <section className="px-3 sm:px-6 my-3 max-w-7xl mx-auto">
        <div className="gold-sheen rounded-2xl maroon-gradient text-white p-4 sm:p-5 shadow-xl border border-[#D49B27]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D49B27]/25 border border-[#F6D57A]/50 flex items-center justify-center shrink-0">
              <Sun size={22} className="text-[#F6D57A]" />
            </div>
            <div>
              <p className="text-[11px] text-[#F6D57A] font-semibold">
                आज का शुभ विचार • {todayStr}
              </p>
              <h3 className="text-sm sm:text-base font-bold mt-0.5">
                ॐ श्री गणेशाय नमः — शुभ कार्यों की शुरुआत श्रद्धा और शुद्धता से करें।
              </h3>
              <p className="text-[11px] text-[#FFF3DB]/80 mt-1">
                अभिजीत मुहूर्त: प्रातः 11:54 – दोपहर 12:42 (सामान्य संदर्भ)
              </p>
            </div>
          </div>
          <Link
            to="/vidhi-chalisa"
            className="self-start sm:self-center px-4 py-2 rounded-full bg-[#F6D57A] text-[#581212] text-xs font-extrabold shrink-0 tap-scale"
          >
            चालीसा पढ़ें →
          </Link>
        </div>
      </section>

      {/* Featured Pooja Thalis */}
      <section className="px-3 sm:px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#1E2952]">
              ✨ लोकप्रिय पूजा थालियाँ
            </h2>
            <p className="text-[11px] text-gray-500">सम्पूर्ण पूजा सामग्री एक साथ</p>
          </div>
          <Link
            to="/products?category=पूजा थाली"
            className="text-xs font-bold text-[#7C1D1D] hover:underline"
          >
            सभी देखें →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {featuredThalis.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust Strip */}
      <section className="px-3 sm:px-6 py-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="app-card tile-3d rounded-2xl p-3 flex items-center gap-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-[#FFF3DB] text-[#7C1D1D] flex items-center justify-center shrink-0">
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#1E2952] truncate">{item.title}</p>
                  <p className="text-[10px] text-gray-500 truncate">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
