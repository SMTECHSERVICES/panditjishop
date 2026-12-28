import { useState } from 'react';
import { CalendarCheck, CheckCircle2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';

export default function PanditBooking() {
  const { pandits, addBooking } = useStore();
  const { showToast } = useCart();

  const [pujaType, setPujaType] = useState('');
  const [district, setDistrict] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [selectedPandit, setSelectedPandit] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [bookedId, setBookedId] = useState(null);

  const filteredPandits = pandits.filter(
    (p) =>
      p.verified !== false &&
      (!district || p.district.toLowerCase().includes(district.toLowerCase())) &&
      (!pujaType || (p.expertise || []).includes(pujaType))
  );

  const confirmBooking = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      showToast('कृपया नाम और मोबाइल नंबर भरें', 'info');
      return;
    }
    const created = addBooking({
      customerName: customerName.trim(),
      phone: phone.trim(),
      panditName: selectedPandit.name,
      pujaType: pujaType || (selectedPandit.expertise?.[0] ?? 'सामान्य पूजन'),
      district: selectedPandit.district,
      date: date || new Date().toISOString().slice(0, 10),
      time: time || '09:00',
    });
    setBookedId(created.id);
    setSelectedPandit(null);
    setCustomerName('');
    setPhone('');
    showToast(`बुकिंग कन्फर्म! ID: ${created.id}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-5 min-h-[70vh]">
      <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E2952] mb-4">🧘 पंडित बुकिंग</h1>

      {bookedId && (
        <div className="mb-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-800 text-xs sm:text-sm font-bold">
          <CheckCircle2 size={22} className="shrink-0" />
          <span>आपकी पंडित बुकिंग दर्ज हो गई है! बुकिंग ID: <strong>{bookedId}</strong></span>
        </div>
      )}

      {/* Filter Form */}
      <div className="app-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        <div>
          <label className="block text-xs font-bold text-[#1E2952] mb-1">पूजा प्रकार चुनें</label>
          <select
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            value={pujaType}
            onChange={(e) => setPujaType(e.target.value)}
          >
            <option value="">सभी पूजा</option>
            <option value="लक्ष्मी पूजन">लक्ष्मी पूजन</option>
            <option value="विवाह पूजन">विवाह पूजन</option>
            <option value="हवन">हवन</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1E2952] mb-1">जिला चुनें</label>
          <input
            type="text"
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            placeholder="जैसे: वाराणसी"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1E2952] mb-1">तारीख</label>
          <input
            type="date"
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1E2952] mb-1">समय</label>
          <input
            type="time"
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>
      </div>

      {/* Pandit List */}
      <h2 className="text-base font-extrabold text-[#1E2952] mb-3">
        📜 उपलब्ध प्रमाणित पंडित ({filteredPandits.length})
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filteredPandits.length === 0 ? (
          <p className="text-sm text-gray-500">कोई पंडित नहीं मिला।</p>
        ) : (
          filteredPandits.map((p) => (
            <div key={p.id} className="app-card tile-3d rounded-2xl p-4 space-y-1">
              <h3 className="text-base font-extrabold text-[#1E2952]">{p.name}</h3>
              <p className="text-xs text-gray-600">📍 स्थान: {p.district}</p>
              <p className="text-xs text-gray-600">🧘 अनुभव: {p.experience} वर्ष</p>
              <p className="text-xs text-gray-600">🔱 विशेषज्ञता: {(p.expertise || []).join(', ')}</p>
              <button
                onClick={() => setSelectedPandit(p)}
                className="mt-2 w-full py-2 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold flex items-center justify-center gap-1.5 tap-scale"
              >
                <CalendarCheck size={14} /> अभी बुक करें
              </button>
            </div>
          ))
        )}
      </div>

      {/* Quick Booking Confirmation Modal */}
      {selectedPandit && (
        <div className="fixed inset-0 z-[90] bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-3">
          <form
            onSubmit={confirmBooking}
            className="bg-[#FFF8EC] rounded-3xl p-5 max-w-sm w-full shadow-2xl space-y-3 border border-[#D49B27]/50 animate-slide-up"
          >
            <div className="flex items-center justify-between border-b border-amber-200 pb-2">
              <h3 className="font-extrabold text-[#1E2952] text-sm">बुकिंग कन्फर्म करें</h3>
              <button type="button" onClick={() => setSelectedPandit(null)}><X size={18} /></button>
            </div>
            <p className="text-xs text-[#7C1D1D] font-bold">
              {selectedPandit.name} • {selectedPandit.district}
            </p>
            <input
              type="text"
              required
              placeholder="आपका पूरा नाम *"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            />
            <input
              type="tel"
              required
              maxLength={10}
              placeholder="मोबाइल नंबर *"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-sm font-extrabold tap-scale"
            >
              ✅ बुकिंग पक्की करें
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
