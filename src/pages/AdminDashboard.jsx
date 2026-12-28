import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Tag,
  Users,
  CalendarCheck,
  Briefcase,
  BookOpen,
  Compass,
  MessageSquare,
  BadgeCheck,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Lock,
  Search,
  Download,
  MessageCircle,
  RotateCcw,
  CheckCircle2,
  IndianRupee,
  X,
} from 'lucide-react';
import { useStore, ORDER_STATUSES, BOOKING_STATUSES } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../data/catalog';
import HindiInput from '../components/HindiInput';

const IMAGE_PRESETS = [
  { label: 'लक्ष्मी थाली', url: '/images/laxmi-thali.jpg' },
  { label: 'गणेश थाली', url: '/images/ganeshpoojathali.jpg' },
  { label: 'हवन थाली', url: '/images/hawansamgrithali.jpg' },
  { label: 'विवाह थाली', url: '/images/vivahthali.jpg' },
  { label: 'सत्यनारायण थाली', url: '/images/satyanarayanthali.jpg' },
  { label: 'अगरबत्ती', url: '/images/agarbatti.jpg' },
  { label: 'सिंदूर', url: '/images/sindoor.jpg' },
  { label: 'लोगो (डिफ़ॉल्ट)', url: '/pandit-ji-mart-logo.png' },
];

const EMPTY_PRODUCT = {
  name: '',
  category: 'पूजा थाली',
  price: '',
  mrp: '',
  stock: '20',
  image: '/images/laxmi-thali.jpg',
  description: '',
  usage: '',
};

export default function AdminDashboard() {
  const {
    products, addProduct, updateProduct, deleteProduct, toggleProductStock, resetCatalog,
    orders, updateOrderStatus,
    coupons, addCoupon, toggleCoupon, deleteCoupon,
    pandits, addPandit, togglePanditVerify, deletePandit,
    bookings, updateBookingStatus, deleteBooking,
    jobs, addJob, toggleJobStatus, deleteJob,
    jobApplications, deleteJobApplication,
    vidhis, addVidhi, deleteVidhi,
    tirths, addTirth, deleteTirth,
    messages, markMessageRead, deleteMessage,
    isAdmin, loginAdmin, logoutAdmin,
  } = useStore();
  const { showToast } = useCart();

  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  // Product modal / search state
  const [prodSearch, setProdSearch] = useState('');
  const [showProdModal, setShowProdModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [prodForm, setProdForm] = useState(EMPTY_PRODUCT);

  // Order filter state
  const [orderFilter, setOrderFilter] = useState('सभी');

  // Coupon form
  const [couponCode, setCouponCode] = useState('');
  const [couponPercent, setCouponPercent] = useState('10');
  const [couponMin, setCouponMin] = useState('500');

  // Pandit form
  const [panditForm, setPanditForm] = useState({ name: '', district: '', experience: '', expertise: '', contact: '', caste: 'ब्राह्मण' });

  // Job form
  const [jobForm, setJobForm] = useState({ title: '', description: '', location: '', salary: '' });

  // Vidhi form
  const [vidhiForm, setVidhiForm] = useState({ name: '', vidhi: '', chalisaText: '', audio: '', pdf: '' });

  // Tirth form
  const [tirthForm, setTirthForm] = useState({ name: '', location: '', stay: '', contact: '', mapLink: '', image: '/images/kashi.jpg' });

  const stats = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status !== 'रद्द');
    const revenue = activeOrders.reduce((s, o) => s + (Number(o.total) || 0), 0);
    const pendingOrders = orders.filter((o) => o.status === 'नया ऑर्डर' || o.status === 'पुष्टि हुई').length;
    const pendingBookings = bookings.filter((b) => b.status === 'नई बुकिंग').length;
    const pendingPandits = pandits.filter((p) => p.verified === false).length;
    const unreadMessages = messages.filter((m) => m.status === 'नया').length;
    return {
      revenue,
      totalOrders: orders.length,
      pendingOrders,
      totalProducts: products.length,
      pendingBookings,
      pendingPandits,
      unreadMessages,
    };
  }, [orders, products, bookings, pandits, messages]);

  const customers = useMemo(() => {
    const map = new Map();
    for (const o of orders) {
      const key = o.phone || o.customerName;
      const existing = map.get(key) || { name: o.customerName, phone: o.phone, ordersCount: 0, totalSpent: 0 };
      existing.ordersCount += 1;
      if (o.status !== 'रद्द') existing.totalSpent += Number(o.total) || 0;
      map.set(key, existing);
    }
    return Array.from(map.values()).sort((a, b) => b.totalSpent - a.totalSpent);
  }, [orders]);

  const filteredProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }, [products, prodSearch]);

  const filteredOrders = useMemo(() => {
    if (orderFilter === 'सभी') return orders;
    return orders.filter((o) => o.status === orderFilter);
  }, [orders, orderFilter]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginAdmin(pin)) {
      setPinError('');
      showToast('एडमिन पैनल में स्वागत है! 🙏');
    } else {
      setPinError('गलत PIN! डेमो PIN: 1234');
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setProdForm(EMPTY_PRODUCT);
    setShowProdModal(true);
  };

  const openEditModal = (product) => {
    setEditingId(product.id);
    setProdForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      mrp: String(product.mrp || ''),
      stock: String(product.stock ?? 20),
      image: product.image || '/pandit-ji-mart-logo.png',
      description: product.description || '',
      usage: product.usage || '',
    });
    setShowProdModal(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!prodForm.name.trim() || !prodForm.price) return;
    if (editingId) {
      updateProduct(editingId, prodForm);
      showToast('प्रोडक्ट अपडेट किया गया ✅');
    } else {
      addProduct(prodForm);
      showToast('नया प्रोडक्ट जोड़ा गया 🎉');
    }
    setShowProdModal(false);
  };

  const exportOrdersCSV = () => {
    const header = ['Order ID', 'Date', 'Customer', 'Phone', 'Status', 'Payment', 'Total'];
    const rows = orders.map((o) => [
      o.id,
      new Date(o.createdAt).toLocaleDateString('en-IN'),
      `"${o.customerName}"`,
      o.phone,
      o.status,
      o.paymentMode,
      o.total,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `panditjimart-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('CSV रिपोर्ट डाउनलोड हो गई');
  };

  if (!isAdmin) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-10">
        <form onSubmit={handleLogin} className="app-card rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center space-y-4">
          <img src="/pandit-ji-mart-logo.png" alt="Pandit Ji Mart" className="w-20 h-20 mx-auto rounded-full gold-ring" />
          <div>
            <h1 className="text-xl font-extrabold text-[#1E2952] flex items-center justify-center gap-1.5">
              <Lock size={18} className="text-[#7C1D1D]" /> एडमिन लॉगिन
            </h1>
            <p className="text-xs text-gray-500 mt-1">डेमो टेस्टिंग PIN: <strong className="text-[#7C1D1D]">1234</strong></p>
          </div>
          <input
            type="password"
            inputMode="numeric"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="PIN दर्ज करें (1234)"
            className="w-full px-4 py-3 rounded-xl border border-[#D49B27]/50 text-center text-lg tracking-widest font-bold"
          />
          {pinError && <p className="text-xs text-red-600 font-semibold">{pinError}</p>}
          <button type="submit" className="w-full py-3 rounded-xl bg-[#7C1D1D] text-[#F6D57A] font-extrabold text-sm shadow tap-scale">
            डैशबोर्ड खोलें
          </button>
        </form>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'डैशबोर्ड', icon: LayoutDashboard },
    { id: 'products', label: 'प्रोडक्ट्स', icon: Package },
    { id: 'orders', label: 'ऑर्डर्स', icon: ShoppingBag, badge: stats.pendingOrders },
    { id: 'bookings', label: 'बुकिंग', icon: CalendarCheck, badge: stats.pendingBookings },
    { id: 'pandits', label: 'पंडित जी', icon: BadgeCheck, badge: stats.pendingPandits },
    { id: 'jobs', label: 'जॉब्स', icon: Briefcase, badge: jobApplications.length },
    { id: 'vidhi', label: 'विधि/चालीसा', icon: BookOpen },
    { id: 'tirth', label: 'तीर्थ दर्शन', icon: Compass },
    { id: 'coupons', label: 'कूपन', icon: Tag },
    { id: 'messages', label: 'संदेश', icon: MessageSquare, badge: stats.unreadMessages },
    { id: 'customers', label: 'ग्राहक', icon: Users },
  ];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 min-h-screen">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E2952]">⚙️ एडमिन डैशबोर्ड</h1>
          <p className="text-xs text-gray-500">Pandit Ji Mart — पूरा पोर्टल एक जगह से मैनेज करें</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={openAddModal} className="px-3.5 py-2 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold flex items-center gap-1.5 shadow tap-scale">
            <Plus size={15} /> नया प्रोडक्ट
          </button>
          <button onClick={logoutAdmin} className="px-3 py-2 rounded-xl bg-white border border-gray-200 text-gray-600 text-xs font-bold flex items-center gap-1 tap-scale">
            <LogOut size={14} /> लॉगआउट
          </button>
        </div>
      </div>

      {/* Scrollable Tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-4">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition tap-scale ${
                active ? 'bg-[#1E2952] text-[#F6D57A] shadow-md' : 'bg-white text-[#1E2952] border border-[#D49B27]/30'
              }`}
            >
              <Icon size={14} /> {t.label}
              {t.badge > 0 && (
                <span className="ml-0.5 px-1.5 rounded-full bg-[#D49B27] text-[#1E2952] text-[10px]">
                  {t.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="app-card rounded-2xl p-4">
              <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-bold"><IndianRupee size={14} /> कुल बिक्री</div>
              <p className="text-2xl font-extrabold text-[#1E2952] mt-1">₹{stats.revenue}</p>
            </div>
            <div onClick={() => setActiveTab('orders')} className="app-card rounded-2xl p-4 cursor-pointer">
              <div className="flex items-center gap-1.5 text-[#7C1D1D] text-xs font-bold"><ShoppingBag size={14} /> ऑर्डर</div>
              <p className="text-2xl font-extrabold text-[#1E2952] mt-1">{stats.totalOrders}</p>
              <p className="text-[11px] text-amber-700 font-semibold">{stats.pendingOrders} लंबित</p>
            </div>
            <div onClick={() => setActiveTab('bookings')} className="app-card rounded-2xl p-4 cursor-pointer">
              <div className="flex items-center gap-1.5 text-indigo-700 text-xs font-bold"><CalendarCheck size={14} /> पंडित बुकिंग</div>
              <p className="text-2xl font-extrabold text-[#1E2952] mt-1">{bookings.length}</p>
              <p className="text-[11px] text-amber-700 font-semibold">{stats.pendingBookings} नई</p>
            </div>
            <div onClick={() => setActiveTab('messages')} className="app-card rounded-2xl p-4 cursor-pointer">
              <div className="flex items-center gap-1.5 text-purple-700 text-xs font-bold"><MessageSquare size={14} /> नए संदेश</div>
              <p className="text-2xl font-extrabold text-[#1E2952] mt-1">{stats.unreadMessages}</p>
              <p className="text-[11px] text-gray-500">पंडित पेंडिंग: {stats.pendingPandits}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'प्रोडक्ट्स', count: products.length, tab: 'products', color: 'bg-amber-50' },
              { label: 'पंडित डायरेक्टरी', count: pandits.length, tab: 'pandits', color: 'bg-rose-50' },
              { label: 'जॉब्स / आवेदन', count: `${jobs.length} / ${jobApplications.length}`, tab: 'jobs', color: 'bg-indigo-50' },
              { label: 'तीर्थ / विधि', count: `${tirths.length} / ${vidhis.length}`, tab: 'tirth', color: 'bg-emerald-50' },
            ].map((c) => (
              <button key={c.label} onClick={() => setActiveTab(c.tab)} className={`${c.color} rounded-2xl p-3 text-left border border-[#D49B27]/25 tap-scale`}>
                <p className="text-[11px] text-gray-600 font-bold">{c.label}</p>
                <p className="text-lg font-extrabold text-[#1E2952] mt-0.5">{c.count}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* PRODUCTS */}
      {activeTab === 'products' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7C1D1D]" />
              <input value={prodSearch} onChange={(e) => setProdSearch(e.target.value)} placeholder="प्रोडक्ट खोजें..." className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-[#D49B27]/35 text-sm" />
            </div>
            <button onClick={() => { resetCatalog(); showToast('कैटलॉग रीसेट हो गया'); }} className="px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-600 flex items-center gap-1">
              <RotateCcw size={13} /> रीसेट
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredProducts.map((p) => (
              <div key={p.id} className="app-card rounded-2xl p-3 flex gap-3 items-start">
                <img src={p.image} alt={p.name} className={`w-16 h-16 rounded-xl shrink-0 ${p.hasRealImage ? 'object-cover' : 'object-contain bg-[#FFF3DB] p-1'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold text-[#7C1D1D]">{p.category}</p>
                  <h3 className="text-xs sm:text-sm font-bold text-[#1E2952] line-clamp-1">{p.name}</h3>
                  <p className="text-xs font-extrabold text-[#7C1D1D]">₹{p.price} <span className="text-[10px] text-gray-500 font-normal">• स्टॉक: {p.stock ?? 20}</span></p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <button onClick={() => toggleProductStock(p.id)} className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${p.inStock ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                      {p.inStock ? 'इन स्टॉक' : 'आउट ऑफ स्टॉक'}
                    </button>
                    <button onClick={() => openEditModal(p)} className="p-1 rounded-lg bg-[#FFF3DB] text-[#1E2952]"><Pencil size={13} /></button>
                    <button onClick={() => { deleteProduct(p.id); showToast('प्रोडक्ट हटाया गया', 'info'); }} className="p-1 rounded-lg bg-red-50 text-red-600"><Trash2 size={13} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
              {['सभी', ...ORDER_STATUSES].map((st) => (
                <button key={st} onClick={() => setOrderFilter(st)} className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap ${orderFilter === st ? 'bg-[#7C1D1D] text-[#F6D57A]' : 'bg-white text-[#1E2952] border border-[#D49B27]/30'}`}>{st}</button>
              ))}
            </div>
            <button onClick={exportOrdersCSV} className="px-3 py-1.5 rounded-xl bg-[#1E2952] text-[#F6D57A] text-xs font-bold flex items-center gap-1"><Download size={13} /> CSV</button>
          </div>
          {filteredOrders.map((o) => (
            <div key={o.id} className="app-card rounded-2xl p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 pb-2">
                <Link to={`/track-order?id=${encodeURIComponent(o.id)}`} className="text-sm font-extrabold text-[#7C1D1D] hover:underline">{o.id}</Link>
                <select value={o.status} onChange={(e) => { updateOrderStatus(o.id, e.target.value); showToast(`${o.id}: ${e.target.value}`); }} className="px-2.5 py-1.5 rounded-xl border border-[#D49B27]/50 bg-[#FFF8EC] text-xs font-bold">
                  {ORDER_STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
                </select>
              </div>
              <p className="text-xs"><strong>ग्राहक:</strong> {o.customerName} ({o.phone}) • {o.address} {o.pincode}</p>
              <p className="text-xs"><strong>सामान:</strong> {o.items.map((i) => `${i.name} (${i.qty})`).join(', ')}</p>
              <div className="flex justify-between items-center pt-1">
                <span className="text-sm font-extrabold">₹{o.total} ({o.paymentMode})</span>
                <a href={`https://wa.me/91${String(o.phone || '').replace(/\D/g, '')}?text=${encodeURIComponent(`नमस्ते ${o.customerName} जी! ऑर्डर ${o.id} का स्टेटस: ${o.status}`)}`} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center gap-1"><MessageCircle size={13} /> WhatsApp</a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* BOOKINGS */}
      {activeTab === 'bookings' && (
        <div className="space-y-3">
          {bookings.length === 0 ? <p className="text-sm text-gray-500">कोई बुकिंग नहीं है।</p> : bookings.map((b) => (
            <div key={b.id} className="app-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs space-y-1">
                <p className="text-sm font-extrabold text-[#7C1D1D]">{b.id} • {b.pujaType}</p>
                <p><strong>ग्राहक:</strong> {b.customerName} ({b.phone})</p>
                <p><strong>पंडित:</strong> {b.panditName} • 📍 {b.district}</p>
                <p><strong>तारीख/समय:</strong> {b.date} | {b.time}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select value={b.status} onChange={(e) => { updateBookingStatus(b.id, e.target.value); showToast(`${b.id}: ${e.target.value}`); }} className="px-2.5 py-1.5 rounded-xl border border-[#D49B27]/50 bg-[#FFF8EC] text-xs font-bold">
                  {BOOKING_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <a href={`https://wa.me/91${String(b.phone || '').replace(/\D/g, '')}?text=${encodeURIComponent(`नमस्ते ${b.customerName} जी! आपकी पंडित बुकिंग (${b.id}) का स्टेटस: ${b.status}`)}`} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"><MessageCircle size={13} /></a>
                <button onClick={() => deleteBooking(b.id)} className="p-1.5 rounded-lg bg-red-50 text-red-600"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PANDITS */}
      {activeTab === 'pandits' && (
        <div className="space-y-4">
          <form onSubmit={(e) => { e.preventDefault(); if (!panditForm.name) return; addPandit({ ...panditForm, verified: true }); setPanditForm({ name: '', district: '', experience: '', expertise: '', contact: '', caste: 'ब्राह्मण' }); showToast('नए पंडित जी जोड़े गए ✅'); }} className="app-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <HindiInput required placeholder="पंडित का नाम *" value={panditForm.name} onChange={(e) => setPanditForm({ ...panditForm, name: e.target.value })} className="w-full p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <HindiInput required placeholder="जिला *" value={panditForm.district} onChange={(e) => setPanditForm({ ...panditForm, district: e.target.value })} className="w-full p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <input placeholder="मोबाइल नंबर" value={panditForm.contact} onChange={(e) => setPanditForm({ ...panditForm, contact: e.target.value })} className="p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <input type="number" placeholder="अनुभव (वर्ष)" value={panditForm.experience} onChange={(e) => setPanditForm({ ...panditForm, experience: e.target.value })} className="p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <HindiInput placeholder="विशेषज्ञता (हवन, विवाह...)" value={panditForm.expertise} onChange={(e) => setPanditForm({ ...panditForm, expertise: e.target.value })} className="w-full p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <button type="submit" className="py-2 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold">+ पंडित जोड़ें</button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {pandits.map((p) => (
              <div key={p.id} className="app-card rounded-2xl p-4 space-y-1.5">
                <h3 className="text-sm font-extrabold text-[#1E2952]">{p.name}</h3>
                <p className="text-xs text-gray-600">📍 {p.district} • {p.experience} वर्ष • {p.contact}</p>
                <p className="text-xs text-[#7C1D1D] font-semibold">
                  जाति: {p.caste || 'ब्राह्मण'}
                  {p.subCaste ? ` • उपजाति: ${p.subCaste}` : ''}
                  {p.gotra ? ` • गोत्र: ${p.gotra}` : ''}
                </p>
                <p className="text-xs text-gray-600">🔱 {(p.expertise || []).join(', ')}</p>
                <div className="flex items-center gap-2 pt-1">
                  <button onClick={() => togglePanditVerify(p.id)} className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${p.verified !== false ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
                    {p.verified !== false ? '✅ प्रमाणित' : '⏳ सत्यापन करें'}
                  </button>
                  <button onClick={() => deletePandit(p.id)} className="p-1.5 rounded-lg bg-red-50 text-red-600"><Trash2 size={13} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* JOBS */}
      {activeTab === 'jobs' && (
        <div className="space-y-4">
          <form onSubmit={(e) => { e.preventDefault(); if (!jobForm.title) return; addJob(jobForm); setJobForm({ title: '', description: '', location: '', salary: '' }); showToast('नई जॉब पोस्ट हुई'); }} className="app-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <HindiInput required placeholder="पद का नाम *" value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })} className="w-full p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <HindiInput placeholder="स्थान" value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })} className="w-full p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <input placeholder="वेतन / मानदेय" value={jobForm.salary} onChange={(e) => setJobForm({ ...jobForm, salary: e.target.value })} className="p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <HindiInput placeholder="संक्षिप्त विवरण" value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })} className="w-full p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <button type="submit" className="sm:col-span-2 py-2 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold">+ नौकरी पोस्ट करें</button>
          </form>

          <h3 className="text-sm font-extrabold text-[#1E2952]">पोस्ट की गई नौकरियां ({jobs.length})</h3>
          <div className="space-y-2">
            {jobs.map((j) => (
              <div key={j.id} className="app-card rounded-2xl p-3 flex items-center justify-between gap-2 text-xs">
                <div><strong>{j.title}</strong> • {j.location} • {j.salary}</div>
                <div className="flex items-center gap-2">
                  <button onClick={() => toggleJobStatus(j.id)} className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${j.status === 'चालू' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-200 text-gray-600'}`}>{j.status}</button>
                  <button onClick={() => deleteJob(j.id)} className="p-1 text-red-600"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-sm font-extrabold text-[#1E2952] pt-2">आवेदन ({jobApplications.length})</h3>
          <div className="space-y-2">
            {jobApplications.length === 0 ? <p className="text-xs text-gray-500">अभी कोई आवेदन नहीं आया।</p> : jobApplications.map((a) => (
              <div key={a.id} className="app-card rounded-2xl p-3 flex justify-between items-center text-xs">
                <div><strong>{a.name}</strong> ({a.phone}) • अनुभव: {a.experience} वर्ष • {a.skills}</div>
                <button onClick={() => deleteJobApplication(a.id)} className="p-1 text-red-600"><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIDHI / CHALISA */}
      {activeTab === 'vidhi' && (
        <div className="space-y-4">
          <form onSubmit={(e) => { e.preventDefault(); if (!vidhiForm.name) return; addVidhi(vidhiForm); setVidhiForm({ name: '', vidhi: '', chalisaText: '', audio: '', pdf: '' }); showToast('नई पूजन विधि जोड़ी गई'); }} className="app-card rounded-2xl p-4 space-y-2.5">
            <HindiInput required placeholder="पूजन / चालीसा का नाम *" value={vidhiForm.name} onChange={(e) => setVidhiForm({ ...vidhiForm, name: e.target.value })} className="w-full p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <HindiInput as="textarea" rows={2} placeholder="पूजन विधि लिखें..." value={vidhiForm.vidhi} onChange={(e) => setVidhiForm({ ...vidhiForm, vidhi: e.target.value })} className="w-full p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <HindiInput as="textarea" rows={2} placeholder="चालीसा / मंत्र पाठ..." value={vidhiForm.chalisaText} onChange={(e) => setVidhiForm({ ...vidhiForm, chalisaText: e.target.value })} className="w-full p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <div className="grid grid-cols-2 gap-2">
              <input placeholder="Audio URL (जैसे: /audio/...)" value={vidhiForm.audio} onChange={(e) => setVidhiForm({ ...vidhiForm, audio: e.target.value })} className="p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
              <input placeholder="PDF URL" value={vidhiForm.pdf} onChange={(e) => setVidhiForm({ ...vidhiForm, pdf: e.target.value })} className="p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            </div>
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold">+ विधि / चालीसा जोड़ें</button>
          </form>

          <div className="space-y-2">
            {vidhis.map((v) => (
              <div key={v.id} className="app-card rounded-2xl p-3 flex justify-between items-start gap-2">
                <div className="text-xs"><strong className="text-sm text-[#1E2952]">{v.name}</strong><p className="text-gray-600 line-clamp-2 mt-0.5">{v.vidhi}</p></div>
                <button onClick={() => deleteVidhi(v.id)} className="p-1.5 text-red-600"><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TIRTH DARSHAN */}
      {activeTab === 'tirth' && (
        <div className="space-y-4">
          <form onSubmit={(e) => { e.preventDefault(); if (!tirthForm.name) return; addTirth(tirthForm); setTirthForm({ name: '', location: '', stay: '', contact: '', mapLink: '', image: '/images/kashi.jpg' }); showToast('नया तीर्थ स्थल जोड़ा गया'); }} className="app-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <HindiInput required placeholder="तीर्थ स्थल का नाम *" value={tirthForm.name} onChange={(e) => setTirthForm({ ...tirthForm, name: e.target.value })} className="w-full p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <HindiInput placeholder="स्थान (शहर, राज्य)" value={tirthForm.location} onChange={(e) => setTirthForm({ ...tirthForm, location: e.target.value })} className="w-full p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <HindiInput placeholder="रहने की सुविधा" value={tirthForm.stay} onChange={(e) => setTirthForm({ ...tirthForm, stay: e.target.value })} className="w-full p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <input placeholder="संपर्क नंबर" value={tirthForm.contact} onChange={(e) => setTirthForm({ ...tirthForm, contact: e.target.value })} className="p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <input placeholder="Google Maps लिंक" value={tirthForm.mapLink} onChange={(e) => setTirthForm({ ...tirthForm, mapLink: e.target.value })} className="p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <input placeholder="Image URL" value={tirthForm.image} onChange={(e) => setTirthForm({ ...tirthForm, image: e.target.value })} className="p-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <button type="submit" className="sm:col-span-2 py-2 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold">+ तीर्थ स्थल जोड़ें</button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {tirths.map((t) => (
              <div key={t.id} className="app-card rounded-2xl p-3 flex gap-3 items-center">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0 text-xs">
                  <strong className="text-[#1E2952] block truncate">{t.name}</strong>
                  <span className="text-gray-500 block truncate">{t.location}</span>
                </div>
                <button onClick={() => deleteTirth(t.id)} className="p-1.5 text-red-600"><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* COUPONS */}
      {activeTab === 'coupons' && (
        <div className="space-y-4 max-w-2xl">
          <form onSubmit={(e) => { e.preventDefault(); if (addCoupon(couponCode, couponPercent, couponMin)) { showToast(`कूपन ${couponCode.toUpperCase()} बना`); setCouponCode(''); } }} className="app-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <input required value={couponCode} onChange={(e) => setCouponCode(e.target.value.toUpperCase())} placeholder="कोड (PUJA20)" className="px-3 py-2 rounded-xl border border-[#D49B27]/40 text-xs uppercase font-bold bg-white" />
            <input type="number" min="1" max="90" value={couponPercent} onChange={(e) => setCouponPercent(e.target.value)} placeholder="% छूट" className="px-3 py-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <input type="number" min="0" value={couponMin} onChange={(e) => setCouponMin(e.target.value)} placeholder="न्यूनतम ₹" className="px-3 py-2 rounded-xl border border-[#D49B27]/40 text-xs bg-white" />
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#7C1D1D] text-[#F6D57A] text-xs font-bold">+ कूपन</button>
          </form>
          {coupons.map((c) => (
            <div key={c.code} className="app-card rounded-2xl p-3 flex items-center justify-between">
              <div><p className="text-sm font-extrabold text-[#1E2952]">{c.code}</p><p className="text-xs text-gray-500">{c.discountPercent}% छूट • न्यूनतम ₹{c.minOrder}</p></div>
              <div className="flex gap-2">
                <button onClick={() => toggleCoupon(c.code)} className={`px-3 py-1 rounded-full text-[11px] font-bold ${c.active ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-200 text-gray-600'}`}>{c.active ? 'चालू' : 'बंद'}</button>
                <button onClick={() => deleteCoupon(c.code)} className="p-1.5 text-red-600"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MESSAGES */}
      {activeTab === 'messages' && (
        <div className="space-y-3">
          {messages.length === 0 ? <p className="text-sm text-gray-500">कोई संदेश नहीं है।</p> : messages.map((m) => (
            <div key={m.id} className="app-card rounded-2xl p-4 space-y-1.5">
              <div className="flex justify-between items-center">
                <strong className="text-sm text-[#1E2952]">{m.name} <span className="text-xs font-normal text-gray-500">({m.email})</span></strong>
                <div className="flex items-center gap-2">
                  <button onClick={() => markMessageRead(m.id)} className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${m.status === 'हल हुआ' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>{m.status}</button>
                  <button onClick={() => deleteMessage(m.id)} className="p-1 text-red-600"><Trash2 size={14} /></button>
                </div>
              </div>
              <p className="text-xs text-gray-700">{m.message}</p>
            </div>
          ))}
        </div>
      )}

      {/* CUSTOMERS */}
      {activeTab === 'customers' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button onClick={exportOrdersCSV} className="px-3.5 py-2 rounded-xl bg-[#1E2952] text-[#F6D57A] text-xs font-bold flex items-center gap-1.5"><Download size={14} /> रिपोर्ट (CSV)</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {customers.map((c) => (
              <div key={c.phone || c.name} className="app-card rounded-2xl p-4 space-y-1">
                <h3 className="text-sm font-extrabold text-[#1E2952]">{c.name}</h3>
                <p className="text-xs text-[#7C1D1D] font-bold">{c.phone}</p>
                <div className="flex justify-between text-xs text-gray-600 pt-2 border-t border-amber-100">
                  <span>ऑर्डर: <strong>{c.ordersCount}</strong></span>
                  <span>खर्च: <strong>₹{c.totalSpent}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ADD / EDIT PRODUCT MODAL */}
      {showProdModal && (
        <div className="fixed inset-0 z-[90] bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-3">
          <form onSubmit={handleSaveProduct} className="bg-[#FFF8EC] rounded-3xl shadow-2xl max-w-lg w-full p-5 space-y-3 max-h-[90vh] overflow-y-auto animate-slide-up border border-[#D49B27]/50">
            <div className="flex items-center justify-between border-b border-amber-200 pb-2">
              <h2 className="text-base font-extrabold text-[#1E2952]">{editingId ? 'प्रोडक्ट अपडेट करें' : 'नया प्रोडक्ट जोड़ें'}</h2>
              <button type="button" onClick={() => setShowProdModal(false)} className="p-1 text-gray-500"><X size={20} /></button>
            </div>
            <p className="text-[11px] bg-amber-100/80 text-[#7C1D1D] px-3 py-1.5 rounded-xl font-semibold">
              ✨ हिंदी टाइपिंग चालू: English में लिखकर <strong>Space</strong> दबाएं (जैसे: <code>ganesh puja</code> → <strong>गणेश पूजा</strong>)।
            </p>
            <HindiInput
              label="प्रोडक्ट का नाम *"
              required
              value={prodForm.name}
              onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
              placeholder="जैसे: ganesh puja thali..."
              className="w-full px-3 py-2 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select value={prodForm.category} onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-white border border-[#D49B27]/40 text-sm">
                {CATEGORIES.filter((c) => c !== 'सभी').map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <input type="number" min="0" value={prodForm.stock} onChange={(e) => setProdForm({ ...prodForm, stock: e.target.value })} placeholder="स्टॉक" className="w-full px-3 py-2 rounded-xl bg-white border border-[#D49B27]/40 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input type="number" required min="1" value={prodForm.price} onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })} placeholder="कीमत (₹) *" className="w-full px-3 py-2 rounded-xl bg-white border border-[#D49B27]/40 text-sm" />
              <input type="number" min="1" value={prodForm.mrp} onChange={(e) => setProdForm({ ...prodForm, mrp: e.target.value })} placeholder="MRP (₹)" className="w-full px-3 py-2 rounded-xl bg-white border border-[#D49B27]/40 text-sm" />
            </div>
            <input type="text" value={prodForm.image} onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })} placeholder="Image URL" className="w-full px-3 py-2 rounded-xl bg-white border border-[#D49B27]/40 text-xs" />
            <div className="flex flex-wrap gap-1.5">
              {IMAGE_PRESETS.map((preset) => (
                <button key={preset.url} type="button" onClick={() => setProdForm({ ...prodForm, image: preset.url })} className={`px-2 py-1 rounded-lg text-[10px] font-bold border ${prodForm.image === preset.url ? 'bg-[#7C1D1D] text-[#F6D57A]' : 'bg-white text-[#1E2952]'}`}>{preset.label}</button>
              ))}
            </div>
            <HindiInput
              as="textarea"
              rows={2}
              label="विवरण"
              value={prodForm.description}
              onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
              placeholder="English में लिखें → Space दबाएं..."
              className="w-full px-3 py-2 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            />
            <HindiInput
              as="textarea"
              rows={2}
              label="पूजा में उपयोग"
              value={prodForm.usage}
              onChange={(e) => setProdForm({ ...prodForm, usage: e.target.value })}
              placeholder="जैसे: diwali pujan mein upyogi..."
              className="w-full px-3 py-2 rounded-xl bg-white border border-[#D49B27]/40 text-sm"
            />
            <button type="submit" className="w-full py-3 rounded-2xl bg-[#7C1D1D] text-[#F6D57A] font-extrabold text-sm flex items-center justify-center gap-1.5">
              <CheckCircle2 size={16} /> {editingId ? 'बदलाव सेव करें' : 'प्रोडक्ट जोड़ें'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
