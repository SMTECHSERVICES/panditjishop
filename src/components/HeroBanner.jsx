import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, CalendarCheck } from 'lucide-react';
import heroImg from './images/pooja-thali.jpg';

export default function HeroBanner() {
  return (
    <section className="px-3 sm:px-6 pt-3 max-w-7xl mx-auto perspective-1000">
      <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#D49B27]/50 min-h-[255px] sm:min-h-[330px] flex items-center animate-reveal-3d">
        <img
          src={heroImg}
          alt="Pandit Ji Mart Pooja Thali"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#3D0B0B]/92 via-[#581212]/80 to-[#1E2952]/70" />

        {/* Lightweight GPU-only 3D golden glow orbs */}
        <div
          aria-hidden="true"
          className="hero-orb-3d absolute -top-10 -left-10 w-44 h-44 rounded-full bg-[#F6D57A]/20 blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hero-orb-3d absolute -bottom-12 right-10 w-52 h-52 rounded-full bg-[#D49B27]/25 blur-3xl pointer-events-none"
          style={{ animationDelay: '-3s' }}
        />

        <div className="relative z-10 w-full p-5 sm:p-10 flex items-center justify-between gap-4">
          <div className="max-w-lg text-white">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D49B27]/25 border border-[#F6D57A]/50 text-[#F6D57A] text-[11px] sm:text-xs font-semibold mb-3 shadow-sm">
              <Sparkles size={12} /> दिव्यता और शुद्धता एक साथ
            </span>

            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight drop-shadow-md">
              आपका अपना <span className="text-[#F6D57A]">Pandit Ji Mart</span>
            </h1>
            <p className="mt-2 text-xs sm:text-base text-[#FFF3DB]/90 leading-relaxed">
              शुद्ध पूजा सामग्री, कस्टम थाली, और अनुभवी पंडित जी की बुकिंग — अब एक क्लिक में।
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="btn-3d inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full gold-gradient text-[#1E2952] text-xs sm:text-sm font-extrabold"
              >
                सामग्री खरीदें <ArrowRight size={15} />
              </Link>
              <Link
                to="/pandit-booking"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/35 text-white text-xs sm:text-sm font-semibold backdrop-blur-sm tap-scale shadow-lg"
              >
                <CalendarCheck size={15} /> पंडित बुकिंग
              </Link>
            </div>
          </div>

          {/* 3D Floating Embossed Gold Coin Logo */}
          <div className="flex flex-col items-center shrink-0 perspective-1000">
            <div className="logo-3d-float gold-sheen w-24 h-24 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full p-1 gold-ring bg-[#FFF8EC]/10">
              <img
                src="/pandit-ji-mart-logo.png"
                alt="Pandit Ji Mart Emblem"
                className="w-full h-full object-contain rounded-full drop-shadow-[0_18px_22px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
