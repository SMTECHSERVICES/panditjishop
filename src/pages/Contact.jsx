import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';

export default function Contact() {
  const { addMessage } = useStore();
  const { showToast } = useCart();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    addMessage(form);
    setForm({ name: '', email: '', message: '' });
    setSent(true);
    showToast('संदेश भेजा गया! हम जल्द संपर्क करेंगे। 🙏');
  };

  return (
    <div className="max-w-xl mx-auto px-3 sm:px-6 py-6 min-h-[70vh]">
      <div className="app-card rounded-3xl p-5 sm:p-6">
        <h1 className="text-2xl font-extrabold text-[#1E2952] mb-1">📞 संपर्क करें</h1>
        <p className="text-xs text-gray-500 mb-4">
          किसी भी प्रश्न या कस्टम पूजा थाली के लिए संदेश भेजें।
        </p>

        {sent && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-emerald-800 text-xs font-bold">
            <CheckCircle2 size={18} /> आपका संदेश एडमिन टीम को मिल गया है!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="आपका नाम *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            required
          />
          <input
            type="email"
            placeholder="ईमेल / मोबाइल *"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            required
          />
          <textarea
            placeholder="आपका संदेश *"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            rows="4"
            required
          />
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#7C1D1D] text-[#F6D57A] font-extrabold text-sm shadow tap-scale"
          >
            संदेश भेजें
          </button>
        </form>
      </div>
    </div>
  );
}
