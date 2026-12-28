import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { BadgeCheck, Phone, CalendarCheck, MapPin } from 'lucide-react';

export default function PanditDirectory() {
  const { pandits } = useStore();
  const [search, setSearch] = useState('');
  const [district, setDistrict] = useState('');

  const filtered = pandits.filter(
    (p) =>
      p.verified !== false &&
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      p.district.toLowerCase().includes(district.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 min-h-[70vh]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E2952]">📚 पंडित निर्देशिका</h1>
        <Link
          to="/pandit-register"
          className="px-3.5 py-2 rounded-full bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold tap-scale"
        >
          + पंडित पंजीकरण
        </Link>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        <input
          type="text"
          placeholder="नाम से खोजें..."
          className="p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#D49B27]"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          placeholder="जिला से खोजें (जैसे: वाराणसी)..."
          className="p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#D49B27]"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
        />
      </div>

      {/* Pandit Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full app-card rounded-2xl p-6 text-center text-sm text-gray-500">
            कोई प्रमाणित पंडित नहीं मिला।
          </div>
        ) : (
          filtered.map((p) => (
            <div key={p.id} className="app-card tile-3d rounded-2xl p-4 flex flex-col gap-1.5">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-base font-extrabold text-[#1E2952]">{p.name}</h2>
                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold shrink-0">
                  <BadgeCheck size={12} /> प्रमाणित
                </span>
              </div>
              <p className="text-xs text-gray-600 flex items-center gap-1">
                <MapPin size={13} className="text-[#7C1D1D]" /> {p.district}
              </p>
              <p className="text-xs text-gray-600">🧘 अनुभव: <strong>{p.experience} वर्ष</strong></p>
              <p className="text-xs text-gray-600">
                🔱 विशेषज्ञता: {(p.expertise || []).join(', ')}
              </p>
              <p className="text-xs text-gray-600 flex items-center gap-1">
                <Phone size={12} className="text-[#7C1D1D]" /> {p.contact || '08505959159'}
              </p>
              <Link
                to="/pandit-booking"
                className="mt-2 py-2 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold flex items-center justify-center gap-1.5 tap-scale"
              >
                <CalendarCheck size={14} /> बुक करें
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
