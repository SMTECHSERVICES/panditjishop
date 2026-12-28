import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#1E2952] text-[#FFF3DB]/85 mt-10 pb-24 md:pb-6 border-t-2 border-[#D49B27]/60">
      <div className="max-w-7xl mx-auto px-5 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {/* Brand & Logo */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img
              src="/pandit-ji-mart-logo.png"
              alt="Pandit Ji Mart"
              className="w-12 h-12 rounded-full object-contain bg-white/10 gold-ring"
            />
            <div>
              <h2 className="text-lg font-bold text-[#F6D57A]">Pandit Ji Mart</h2>
              <p className="text-[11px] text-[#FFF3DB]/80">दिव्यता और शुद्धता एक साथ</p>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-[#FFF3DB]/75">
            सभी प्रकार की पूजा सामग्री, थाली, और प्रमाणित पंडित सेवा अब एक ही ऐप में। आस्था से जुड़े हर कार्य के लिए समर्पित।
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-bold text-[#F6D57A] mb-2.5">त्वरित लिंक</h3>
          <ul className="space-y-1.5 text-xs">
            <li><Link to="/" className="hover:text-[#F6D57A]">🏠 होम</Link></li>
            <li><Link to="/products" className="hover:text-[#F6D57A]">🛍️ पूजा सामग्री</Link></li>
            <li><Link to="/track-order" className="hover:text-[#F6D57A]">📦 ऑर्डर ट्रैक करें</Link></li>
            <li><Link to="/pandit-booking" className="hover:text-[#F6D57A]">📅 पंडित बुकिंग</Link></li>
            <li><Link to="/admin" className="hover:text-[#F6D57A]">⚙️ एडमिन डैशबोर्ड</Link></li>
            <li><Link to="/contact" className="hover:text-[#F6D57A]">📞 संपर्क करें</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-sm font-bold text-[#F6D57A] mb-2.5">सेवाएं</h3>
          <ul className="space-y-1.5 text-xs">
            <li><Link to="/products?category=पूजा थाली" className="hover:text-[#F6D57A]">🎯 कस्टम पूजा थाली</Link></li>
            <li><Link to="/vidhi-chalisa" className="hover:text-[#F6D57A]">📖 पूजन विधि और चालीसा</Link></li>
            <li><Link to="/tirth-darshan" className="hover:text-[#F6D57A]">🛕 तीर्थ दर्शन जानकारी</Link></li>
            <li><Link to="/pandit-directory" className="hover:text-[#F6D57A]">🪔 पंडित निर्देशिका</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-bold text-[#F6D57A] mb-2.5">संपर्क जानकारी</h3>
          <p className="text-xs mb-1">फोन: <a href="tel:08505959159" className="text-[#F6D57A] hover:underline">08505959159</a></p>
          <p className="text-xs mb-1">ईमेल: info@panditjimart.com</p>
          <p className="text-xs">स्थान: भारत, PAN India</p>
        </div>
      </div>

      <div className="border-t border-white/10 py-3.5 px-4 text-center text-xs text-[#FFF3DB]/65 space-y-1">
        <p>© {new Date().getFullYear()} Pandit Ji Mart — सर्वाधिकार सुरक्षित</p>
        <p>
          Powered by{' '}
          <a
            href="https://smglobaltechsolutions.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#F6D57A] hover:underline"
          >
            SM GLOBAL TECH SOLUTIONS
          </a>
        </p>
      </div>
    </footer>
  );
}
