import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import HindiInput from '../components/HindiInput';

const BRAHMIN_UPJATIS = [
  'कान्यकुब्ज',
  'सरयूपारीण',
  'गौड़',
  'सनाढ्य',
  'मैथिल',
  'सारस्वत',
  'उत्कल',
  'कात्यायन',
  'पंचद्रविड़ / दक्षिण भारतीय',
  'अन्य',
];

const BRAHMIN_GOTRAS = [
  'भारद्वाज',
  'कश्यप',
  'वशिष्ठ',
  'गौतम',
  'अत्रि',
  'जमदग्नि',
  'विश्वामित्र',
  'शांडिल्य',
  'पराशर',
  'गर्ग',
  'कौशिक',
  'अगस्त्य',
  'मुद्गल',
  'सावर्ण्य',
  'वत्स',
  'अन्य',
];

export default function JobPortal() {
  const { jobs, addJob, addJobApplication, addPandit } = useStore();
  const { showToast } = useCart();
  const [formType, setFormType] = useState('list');

  const [jobForm, setJobForm] = useState({ title: '', description: '', location: '', salary: '' });
  const [applyForm, setApplyForm] = useState({ name: '', phone: '', experience: '', skills: '' });
  const [casteForm, setCasteForm] = useState({
    name: '',
    phone: '',
    caste: 'ब्राह्मण',
    subCaste: 'सरयूपारीण',
    customSubCaste: '',
    gotra: 'भारद्वाज',
    customGotra: '',
    district: '',
  });

  const openJobs = jobs.filter((j) => j.status === 'चालू');

  const submitJob = (e) => {
    e.preventDefault();
    if (!jobForm.title.trim()) return;
    addJob(jobForm);
    setJobForm({ title: '', description: '', location: '', salary: '' });
    showToast('नौकरी पोस्ट हो गई! एडमिन पैनल में सुरक्षित है।');
    setFormType('list');
  };

  const submitApply = (e) => {
    e.preventDefault();
    if (!applyForm.name.trim() || !applyForm.phone.trim()) return;
    addJobApplication(applyForm);
    setApplyForm({ name: '', phone: '', experience: '', skills: '' });
    showToast('आपका आवेदन सफलतापूर्वक जमा हो गया! ✅');
  };

  const submitCaste = (e) => {
    e.preventDefault();
    if (!casteForm.name.trim() || !casteForm.phone.trim()) return;
    const finalSubCaste =
      casteForm.caste === 'ब्राह्मण'
        ? casteForm.subCaste === 'अन्य'
          ? casteForm.customSubCaste
          : casteForm.subCaste
        : '';
    const finalGotra =
      casteForm.caste === 'ब्राह्मण'
        ? casteForm.gotra === 'अन्य'
          ? casteForm.customGotra
          : casteForm.gotra
        : '';

    addPandit({
      name: casteForm.name,
      contact: casteForm.phone,
      caste: casteForm.caste,
      subCaste: finalSubCaste,
      gotra: finalGotra,
      district: casteForm.district,
      expertise: ['पूजन'],
      verified: false,
    });
    setCasteForm({
      name: '',
      phone: '',
      caste: 'ब्राह्मण',
      subCaste: 'सरयूपारीण',
      customSubCaste: '',
      gotra: 'भारद्वाज',
      customGotra: '',
      district: '',
    });
    showToast('रजिस्ट्रेशन एडमिन सत्यापन हेतु भेजा गया!');
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-6 min-h-[70vh]">
      <h1 className="text-2xl font-extrabold text-center text-[#1E2952] mb-5">💼 पंडित जॉब पोर्टल</h1>

      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {[
          { id: 'list', label: `उपलब्ध जॉब्स (${openJobs.length})` },
          { id: 'job', label: 'नौकरी पोस्ट करें' },
          { id: 'apply', label: 'आवेदन करें' },
          { id: 'caste', label: 'जाति रजिस्ट्रेशन' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setFormType(t.id)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition tap-scale ${
              formType === t.id
                ? 'bg-[#7C1D1D] text-[#F6D57A] shadow'
                : 'bg-white text-[#1E2952] border border-[#D49B27]/40'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Live Job Listings */}
      {formType === 'list' && (
        <div className="space-y-3">
          {openJobs.length === 0 ? (
            <div className="app-card rounded-2xl p-6 text-center text-sm text-gray-500">
              अभी कोई खुली नौकरी नहीं है।
            </div>
          ) : (
            openJobs.map((j) => (
              <div key={j.id} className="app-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-[#1E2952]">{j.title}</h2>
                  <p className="text-xs text-gray-600 mt-1">{j.description}</p>
                  <p className="text-xs text-[#7C1D1D] font-bold mt-1.5">
                    📍 {j.location} • 💰 {j.salary}
                  </p>
                </div>
                <button
                  onClick={() => setFormType('apply')}
                  className="px-4 py-2 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold shrink-0 tap-scale"
                >
                  आवेदन करें
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* Post Job Form */}
      {formType === 'job' && (
        <form onSubmit={submitJob} className="app-card rounded-2xl p-5 space-y-3">
          <h2 className="text-base font-extrabold text-[#1E2952]">🔸 नौकरी की पोस्टिंग</h2>
          <input
            required
            placeholder="पद का नाम (उदा: यज्ञ विशेषज्ञ)"
            value={jobForm.title}
            onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
          />
          <textarea
            placeholder="कार्य का विवरण"
            value={jobForm.description}
            onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              placeholder="स्थान (जिला / राज्य)"
              value={jobForm.location}
              onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
              className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            />
            <input
              placeholder="वेतन / मानदेय"
              value={jobForm.salary}
              onChange={(e) => setJobForm({ ...jobForm, salary: e.target.value })}
              className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            />
          </div>
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-sm font-bold tap-scale">
            पोस्ट करें
          </button>
        </form>
      )}

      {/* Apply Form */}
      {formType === 'apply' && (
        <form onSubmit={submitApply} className="app-card rounded-2xl p-5 space-y-3">
          <h2 className="text-base font-extrabold text-[#1E2952]">🔸 आवेदन करें</h2>
          <input
            required
            placeholder="पूरा नाम"
            value={applyForm.name}
            onChange={(e) => setApplyForm({ ...applyForm, name: e.target.value })}
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
          />
          <input
            required
            maxLength={10}
            placeholder="मोबाइल नंबर"
            value={applyForm.phone}
            onChange={(e) => setApplyForm({ ...applyForm, phone: e.target.value.replace(/\D/g, '') })}
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
          />
          <input
            placeholder="अनुभव (वर्षों में)"
            value={applyForm.experience}
            onChange={(e) => setApplyForm({ ...applyForm, experience: e.target.value })}
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
          />
          <textarea
            placeholder="कौशल (मंत्र, तंत्र, विधि आदि)"
            value={applyForm.skills}
            onChange={(e) => setApplyForm({ ...applyForm, skills: e.target.value })}
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
          />
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-sm font-bold tap-scale">
            आवेदन सबमिट करें
          </button>
        </form>
      )}

      {/* Caste Registration Form */}
      {formType === 'caste' && (
        <form onSubmit={submitCaste} className="app-card rounded-2xl p-5 space-y-3">
          <h2 className="text-base font-extrabold text-[#1E2952]">🔸 पंडित जाति रजिस्ट्रेशन</h2>
          <HindiInput
            required
            placeholder="नाम (English में लिखकर Space दबाएं)"
            value={casteForm.name}
            onChange={(e) => setCasteForm({ ...casteForm, name: e.target.value })}
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
          />
          <input
            required
            maxLength={10}
            placeholder="मोबाइल नंबर"
            value={casteForm.phone}
            onChange={(e) => setCasteForm({ ...casteForm, phone: e.target.value.replace(/\D/g, '') })}
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
          />
          <div>
            <label className="block text-xs font-bold text-[#1E2952] mb-1">जाति</label>
            <input
              type="text"
              value="ब्राह्मण"
              readOnly
              className="w-full p-2.5 rounded-xl bg-[#FFF8EC] border border-[#D49B27]/40 text-sm font-bold text-[#7C1D1D] cursor-not-allowed"
            />
          </div>

          {casteForm.caste === 'ब्राह्मण' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-2xl bg-[#FFF8EC] border border-[#D49B27]/30">
              <div>
                <label className="block text-xs font-bold text-[#7C1D1D] mb-1">उपजाति चुनें</label>
                <select
                  value={casteForm.subCaste}
                  onChange={(e) => setCasteForm({ ...casteForm, subCaste: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
                >
                  {BRAHMIN_UPJATIS.map((u) => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
                {casteForm.subCaste === 'अन्य' && (
                  <div className="mt-2">
                    <HindiInput
                      placeholder="अपनी उपजाति लिखें"
                      value={casteForm.customSubCaste}
                      onChange={(e) => setCasteForm({ ...casteForm, customSubCaste: e.target.value })}
                      className="w-full p-2 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#7C1D1D] mb-1">गोत्र चुनें</label>
                <select
                  value={casteForm.gotra}
                  onChange={(e) => setCasteForm({ ...casteForm, gotra: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
                >
                  {BRAHMIN_GOTRAS.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
                {casteForm.gotra === 'अन्य' && (
                  <div className="mt-2">
                    <HindiInput
                      placeholder="अपना गोत्र लिखें"
                      value={casteForm.customGotra}
                      onChange={(e) => setCasteForm({ ...casteForm, customGotra: e.target.value })}
                      className="w-full p-2 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          <HindiInput
            placeholder="राज्य / जिला"
            value={casteForm.district}
            onChange={(e) => setCasteForm({ ...casteForm, district: e.target.value })}
            className="w-full p-2.5 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
          />
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-sm font-bold tap-scale">
            रजिस्टर करें
          </button>
        </form>
      )}
    </div>
  );
}
