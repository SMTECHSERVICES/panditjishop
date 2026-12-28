import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';

export default function PanditRegistration() {
  const { addPandit } = useStore();
  const { showToast } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    caste: 'ब्राह्मण',
    subCaste: '',
    gotra: '',
    district: '',
    experience: '',
    expertise: '',
    contact: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.district.trim() || !form.contact.trim()) {
      showToast('कृपया नाम, जिला और मोबाइल नंबर भरें', 'info');
      return;
    }
    addPandit({ ...form, verified: false }); // Goes to Admin for verification!
    setSubmitted(true);
    showToast('पंजीकरण सफलतापूर्वक सबमिट हुआ! ✅');
    setForm({ name: '', caste: 'ब्राह्मण', subCaste: '', gotra: '', district: '', experience: '', expertise: '', contact: '' });
  };

  return (
    <div className="max-w-xl mx-auto px-3 sm:px-6 py-6 min-h-[70vh]">
      <div className="app-card rounded-3xl p-5 sm:p-6">
        <h1 className="text-xl font-extrabold text-[#1E2952] mb-1">🧘 पंडित पंजीकरण फॉर्म</h1>
        <p className="text-xs text-gray-500 mb-4">
          पंजीकरण के बाद एडमिन सत्यापन होते ही आपका प्रोफ़ाइल पंडित निर्देशिका में दिखाई देगा।
        </p>

        {submitted && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            ✅ आपका पंजीकरण एडमिन पैनल में प्राप्त हो गया है। सत्यापन के बाद आपको निर्देशिका में जोड़ा जाएगा।
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="name"
            required
            placeholder="पूरा नाम *"
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            value={form.name}
            onChange={handleChange}
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              name="caste"
              readOnly
              className="w-full p-2.5 rounded-xl bg-[#FFF8EC] border border-[#D49B27]/40 text-sm font-bold text-[#7C1D1D] cursor-not-allowed"
              value="ब्राह्मण"
            />
            <input
              name="experience"
              type="number"
              min="0"
              placeholder="अनुभव (वर्ष)"
              className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
              value={form.experience}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input
              name="subCaste"
              placeholder="उपजाति (उदा: सरयूपारीण, कान्यकुब्ज)"
              className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
              value={form.subCaste}
              onChange={handleChange}
            />
            <input
              name="gotra"
              placeholder="गोत्र (उदा: भारद्वाज, कश्यप)"
              className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
              value={form.gotra}
              onChange={handleChange}
            />
          </div>
          <input
            name="district"
            required
            placeholder="जिला / शहर *"
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            value={form.district}
            onChange={handleChange}
          />
          <input
            name="expertise"
            placeholder="विशेषज्ञता (कॉमा से लिखें: हवन, विवाह, लक्ष्मी पूजन)"
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            value={form.expertise}
            onChange={handleChange}
          />
          <input
            name="contact"
            required
            maxLength={10}
            placeholder="मोबाइल नंबर *"
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value.replace(/\D/g, '') })}
          />
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#7C1D1D] text-[#F6D57A] font-extrabold text-sm shadow tap-scale"
          >
            ✅ रजिस्टर करें
          </button>
        </form>
      </div>
    </div>
  );
}
