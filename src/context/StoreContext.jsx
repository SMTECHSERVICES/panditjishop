import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { catalog as initialCatalog } from '../data/catalog';
import initialPandits from '../data/pandits.json';
import initialTirths from '../data/tirths.json';

const StoreContext = createContext();

const PRODUCTS_KEY = 'pjm_products_v1';
const ORDERS_KEY = 'pjm_orders_v1';
const COUPONS_KEY = 'pjm_coupons_v1';
const PANDITS_KEY = 'pjm_pandits_v1';
const BOOKINGS_KEY = 'pjm_bookings_v1';
const JOBS_KEY = 'pjm_jobs_v1';
const JOB_APPS_KEY = 'pjm_job_apps_v1';
const VIDHIS_KEY = 'pjm_vidhis_v1';
const TIRTHS_KEY = 'pjm_tirths_v1';
const MESSAGES_KEY = 'pjm_messages_v1';
const ADMIN_AUTH_KEY = 'pjm_admin_auth_v1';

export const ORDER_STATUSES = [
  'नया ऑर्डर',
  'पुष्टि हुई',
  'पैक किया गया',
  'रास्ते में है',
  'डिलीवर हो गया',
  'रद्द',
];

export const BOOKING_STATUSES = ['नई बुकिंग', 'पुष्टि हुई', 'पूर्ण', 'रद्द'];

const SEED_COUPONS = [
  { code: 'SHUBH10', discountPercent: 10, minOrder: 0, active: true },
  { code: 'DIWALI15', discountPercent: 15, minOrder: 1500, active: true },
];

const SEED_ORDERS = [
  {
    id: 'PJM-100241',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    customerName: 'राजेश शर्मा',
    phone: '9876543210',
    address: 'मकान नं. 42, शांति नगर, जयपुर',
    pincode: '302001',
    paymentMode: 'UPI',
    status: 'रास्ते में है',
    items: [
      { id: 1, name: 'लक्ष्मी पूजा थाली', price: 3001, qty: 1, image: '/images/laxmi-thali.jpg', hasRealImage: true },
    ],
    subtotal: 3001,
    discount: 0,
    deliveryFee: 0,
    total: 3001,
    couponCode: '',
  },
  {
    id: 'PJM-100242',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    customerName: 'अनीता वर्मा',
    phone: '9811223344',
    address: 'फ्लैट 12B, गोमती नगर, लखनऊ',
    pincode: '226010',
    paymentMode: 'COD',
    status: 'नया ऑर्डर',
    items: [
      { id: 6, name: 'सत्यनारायण कथा पूजा थाली', price: 1101, qty: 1, image: '/images/satyanarayanthali.jpg', hasRealImage: true },
    ],
    subtotal: 1101,
    discount: 110,
    deliveryFee: 0,
    total: 991,
    couponCode: 'SHUBH10',
  },
];

const SEED_VIDHIS = [
  {
    id: 1,
    name: 'श्री सत्यनारायण व्रत कथा पूजन विधि आचार्य दिनेश गर्ग',
    vidhi:
      '1. एक चौकी पर वस्त्र बिछाकर उस पर कलश रखें। श्री हरि विष्णु का चित्र रखें।\n2. कमलगट्टा चढ़ाएं।\n3. श्रीसूक्त का पाठ करें।',
    chalisaText: 'ॐ विष्णवे नमः...',
    audio: '/audio/satyanaran.mp3',
    pdf: '/assets/satyanaran.pdf',
  },
  {
    id: 2,
    name: 'श्री लक्ष्मी पूजन',
    vidhi: 'शुद्धि, आचमन, कलश स्थापना, दीप पूजन, श्रीसूक्त पाठ आदि करें।',
    chalisaText: 'ॐ श्री लक्ष्मी चालीसा...',
    audio: '/audio/lakshmi_chalisa.mp3',
    pdf: '/pdfs/lakshmi_vidhi.pdf',
  },
  {
    id: 3,
    name: 'हनुमान पूजन',
    vidhi: 'शुद्धिकरण, पंचामृत स्नान, सिंदूर अर्पण, सुंदरकांड पाठ करें।',
    chalisaText: 'ॐ हनुमान चालीसा...',
    audio: '/audio/hanuman_chalisa.mp3',
    pdf: '/pdfs/hanuman_vidhi.pdf',
  },
];

const SEED_BOOKINGS = [
  {
    id: 'BKG-2001',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    customerName: 'संजय तिवारी',
    phone: '9988776655',
    panditName: 'पंडित रमेश शास्त्री',
    pujaType: 'लक्ष्मी पूजन',
    district: 'वाराणसी',
    date: new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10),
    time: '09:30',
    status: 'नई बुकिंग',
  },
];

const SEED_JOBS = [
  {
    id: 'JOB-101',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    title: 'यज्ञ एवं हवन विशेषज्ञ',
    description: 'वाराणसी मंदिर परिसर में दैनिक हवन व वैदिक अनुष्ठान हेतु अनुभवी पंडित।',
    location: 'वाराणसी, उत्तर प्रदेश',
    salary: '₹25,000 / माह',
    status: 'चालू',
  },
];

const SEED_MESSAGES = [
  {
    id: 'MSG-301',
    createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
    name: 'विकास गुप्ता',
    email: 'vikas@example.com',
    message: 'क्या गृह प्रवेश की कस्टम थाली दिल्ली में 2 दिन में डिलीवर हो सकती है?',
    status: 'नया',
  },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function normalizeImagePath(src) {
  if (!src) return '/pandit-ji-mart-logo.png';
  const cleaned = src.replace(/^\.\//, '/').replace(/\/+/g, '/');
  return cleaned.startsWith('/') || cleaned.startsWith('http') ? cleaned : `/${cleaned}`;
}

function hydrateProducts() {
  const saved = readStorage(PRODUCTS_KEY, null);
  if (Array.isArray(saved) && saved.length > 0) return saved;
  return initialCatalog.map((p) => ({
    ...p,
    stock: typeof p.stock === 'number' ? p.stock : 25,
    inStock: p.inStock !== false,
  }));
}

function hydratePandits() {
  const saved = readStorage(PANDITS_KEY, null);
  if (Array.isArray(saved) && saved.length > 0) return saved;
  return initialPandits.map((p) => ({
    ...p,
    contact: p.contact || '08505959159',
    caste: p.caste || 'ब्राह्मण',
    verified: true,
  }));
}

function hydrateTirths() {
  const saved = readStorage(TIRTHS_KEY, null);
  if (Array.isArray(saved) && saved.length > 0) return saved;
  return initialTirths.map((t) => ({
    ...t,
    image: normalizeImagePath(t.image),
  }));
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within a StoreProvider');
  return ctx;
};

export const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState(hydrateProducts);
  const [orders, setOrders] = useState(() => readStorage(ORDERS_KEY, SEED_ORDERS));
  const [coupons, setCoupons] = useState(() => readStorage(COUPONS_KEY, SEED_COUPONS));
  const [pandits, setPandits] = useState(hydratePandits);
  const [bookings, setBookings] = useState(() => readStorage(BOOKINGS_KEY, SEED_BOOKINGS));
  const [jobs, setJobs] = useState(() => readStorage(JOBS_KEY, SEED_JOBS));
  const [jobApplications, setJobApplications] = useState(() => readStorage(JOB_APPS_KEY, []));
  const [vidhis, setVidhis] = useState(() => readStorage(VIDHIS_KEY, SEED_VIDHIS));
  const [tirths, setTirths] = useState(hydrateTirths);
  const [messages, setMessages] = useState(() => readStorage(MESSAGES_KEY, SEED_MESSAGES));
  const [isAdmin, setIsAdmin] = useState(() => readStorage(ADMIN_AUTH_KEY, false));

  useEffect(() => writeStorage(PRODUCTS_KEY, products), [products]);
  useEffect(() => writeStorage(ORDERS_KEY, orders), [orders]);
  useEffect(() => writeStorage(COUPONS_KEY, coupons), [coupons]);
  useEffect(() => writeStorage(PANDITS_KEY, pandits), [pandits]);
  useEffect(() => writeStorage(BOOKINGS_KEY, bookings), [bookings]);
  useEffect(() => writeStorage(JOBS_KEY, jobs), [jobs]);
  useEffect(() => writeStorage(JOB_APPS_KEY, jobApplications), [jobApplications]);
  useEffect(() => writeStorage(VIDHIS_KEY, vidhis), [vidhis]);
  useEffect(() => writeStorage(TIRTHS_KEY, tirths), [tirths]);
  useEffect(() => writeStorage(MESSAGES_KEY, messages), [messages]);
  useEffect(() => writeStorage(ADMIN_AUTH_KEY, isAdmin), [isAdmin]);

  // Admin auth
  const loginAdmin = useCallback((pin) => {
    if (String(pin).trim() === '1234') {
      setIsAdmin(true);
      return true;
    }
    return false;
  }, []);
  const logoutAdmin = useCallback(() => setIsAdmin(false), []);

  // Products CRUD
  const addProduct = useCallback((data) => {
    const price = Number(data.price) || 0;
    const mrp = Number(data.mrp) || Math.round(price * 1.18);
    const img = normalizeImagePath(data.image);
    const hasRealImage = Boolean(img && img !== '/pandit-ji-mart-logo.png');
    const newProduct = {
      id: Date.now(),
      name: data.name.trim(),
      category: data.category || 'पूजा सामग्री',
      price,
      mrp,
      stock: Number(data.stock ?? 20),
      inStock: Number(data.stock ?? 20) > 0,
      image: hasRealImage ? img : '/pandit-ji-mart-logo.png',
      hasRealImage,
      isThali: (data.category || '') === 'पूजा थाली',
      rating: '4.8',
      reviews: 1,
      description:
        (data.description || '').trim() ||
        `${data.name.trim()} — Pandit Ji Mart की 100% शुद्ध एवं प्रमाणित पूजा सामग्री।`,
      usage:
        (data.usage || '').trim() ||
        'गृह पूजा, त्योहार एवं मांगलिक अवसरों पर उपयोग के लिए उत्तम।',
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  }, []);

  const updateProduct = useCallback((id, updates) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const price = updates.price !== undefined ? Number(updates.price) : p.price;
        const mrp = updates.mrp !== undefined ? Number(updates.mrp) : p.mrp;
        const stock = updates.stock !== undefined ? Number(updates.stock) : p.stock;
        const img = updates.image !== undefined ? normalizeImagePath(updates.image) : p.image;
        const hasRealImage = Boolean(img && img !== '/pandit-ji-mart-logo.png');
        return {
          ...p,
          ...updates,
          price,
          mrp,
          stock,
          inStock: updates.inStock !== undefined ? updates.inStock : stock > 0,
          image: hasRealImage ? img : '/pandit-ji-mart-logo.png',
          hasRealImage,
          isThali: (updates.category || p.category) === 'पूजा थाली',
        };
      })
    );
  }, []);

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const toggleProductStock = useCallback((id) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p)));
  }, []);

  const getProductById = useCallback(
    (id) => products.find((p) => String(p.id) === String(id)) || null,
    [products]
  );

  const resetCatalog = useCallback(() => {
    setProducts(initialCatalog.map((p) => ({ ...p, stock: 25, inStock: true })));
  }, []);

  // Orders CRUD & Tracking
  const placeOrder = useCallback((orderInput) => {
    const newOrder = {
      id: `PJM-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      status: 'नया ऑर्डर',
      ...orderInput,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setProducts((prev) =>
      prev.map((prod) => {
        const bought = orderInput.items.find((i) => String(i.id) === String(prod.id));
        if (!bought) return prod;
        const nextStock = Math.max(0, (prod.stock ?? 0) - (bought.qty || 1));
        return { ...prod, stock: nextStock, inStock: nextStock > 0 };
      })
    );
    return newOrder;
  }, []);

  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  }, []);

  const findOrders = useCallback(
    (query) => {
      const q = String(query || '').trim().toLowerCase();
      if (!q) return [];
      return orders.filter(
        (o) =>
          o.id.toLowerCase() === q ||
          o.id.toLowerCase().includes(q) ||
          String(o.phone || '').includes(q)
      );
    },
    [orders]
  );

  // Coupons CRUD
  const addCoupon = useCallback((code, discountPercent, minOrder = 0) => {
    const normalized = String(code || '').trim().toUpperCase();
    if (!normalized) return false;
    setCoupons((prev) => [
      {
        code: normalized,
        discountPercent: Math.min(90, Math.max(1, Number(discountPercent) || 10)),
        minOrder: Math.max(0, Number(minOrder) || 0),
        active: true,
      },
      ...prev.filter((c) => c.code !== normalized),
    ]);
    return true;
  }, []);
  const toggleCoupon = useCallback((code) => {
    setCoupons((prev) => prev.map((c) => (c.code === code ? { ...c, active: !c.active } : c)));
  }, []);
  const deleteCoupon = useCallback((code) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
  }, []);
  const validateCoupon = useCallback(
    (code, subtotal) => {
      const normalized = String(code || '').trim().toUpperCase();
      const found = coupons.find((c) => c.code === normalized && c.active);
      if (!found) return { valid: false, message: 'अमान्य या निष्क्रिय कूपन कोड' };
      if (subtotal < found.minOrder) {
        return { valid: false, message: `इस कूपन के लिए न्यूनतम ऑर्डर ₹${found.minOrder} है` };
      }
      return {
        valid: true,
        coupon: found,
        discount: Math.round((subtotal * found.discountPercent) / 100),
      };
    },
    [coupons]
  );

  // Pandits CRUD
  const addPandit = useCallback((data) => {
    const expertiseArr = Array.isArray(data.expertise)
      ? data.expertise
      : String(data.expertise || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
    const item = {
      id: Date.now(),
      name: data.name.trim(),
      district: (data.district || '').trim(),
      experience: Number(data.experience) || 0,
      expertise: expertiseArr.length ? expertiseArr : ['पूजन'],
      contact: (data.contact || '').trim(),
      caste: (data.caste || 'ब्राह्मण').trim(),
      subCaste: (data.subCaste || '').trim(),
      gotra: (data.gotra || '').trim(),
      verified: Boolean(data.verified),
    };
    setPandits((prev) => [item, ...prev]);
    return item;
  }, []);
  const togglePanditVerify = useCallback((id) => {
    setPandits((prev) => prev.map((p) => (p.id === id ? { ...p, verified: !p.verified } : p)));
  }, []);
  const deletePandit = useCallback((id) => {
    setPandits((prev) => prev.filter((p) => p.id !== id));
  }, []);

  // Pandit Bookings CRUD
  const addBooking = useCallback((data) => {
    const item = {
      id: `BKG-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'नई बुकिंग',
      ...data,
    };
    setBookings((prev) => [item, ...prev]);
    return item;
  }, []);
  const updateBookingStatus = useCallback((id, status) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  }, []);
  const deleteBooking = useCallback((id) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  }, []);

  // Jobs & Applications CRUD
  const addJob = useCallback((data) => {
    const item = {
      id: `JOB-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
      status: 'चालू',
      ...data,
    };
    setJobs((prev) => [item, ...prev]);
    return item;
  }, []);
  const toggleJobStatus = useCallback((id) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, status: j.status === 'चालू' ? 'बंद' : 'चालू' } : j))
    );
  }, []);
  const deleteJob = useCallback((id) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
  }, []);

  const addJobApplication = useCallback((data) => {
    const item = {
      id: `APP-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'नया',
      ...data,
    };
    setJobApplications((prev) => [item, ...prev]);
    return item;
  }, []);
  const deleteJobApplication = useCallback((id) => {
    setJobApplications((prev) => prev.filter((a) => a.id !== id));
  }, []);

  // Vidhi / Chalisa CRUD
  const addVidhi = useCallback((data) => {
    const item = {
      id: Date.now(),
      name: data.name.trim(),
      vidhi: (data.vidhi || '').trim(),
      chalisaText: (data.chalisaText || '').trim(),
      audio: (data.audio || '').trim(),
      pdf: (data.pdf || '').trim(),
    };
    setVidhis((prev) => [item, ...prev]);
    return item;
  }, []);
  const deleteVidhi = useCallback((id) => {
    setVidhis((prev) => prev.filter((v) => v.id !== id));
  }, []);

  // Tirth Darshan CRUD
  const addTirth = useCallback((data) => {
    const item = {
      id: Date.now(),
      name: data.name.trim(),
      location: (data.location || '').trim(),
      stay: (data.stay || '').trim(),
      contact: (data.contact || '').trim(),
      mapLink: (data.mapLink || '').trim(),
      image: normalizeImagePath(data.image),
    };
    setTirths((prev) => [item, ...prev]);
    return item;
  }, []);
  const deleteTirth = useCallback((id) => {
    setTirths((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Contact Messages CRUD
  const addMessage = useCallback((data) => {
    const item = {
      id: `MSG-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
      status: 'नया',
      ...data,
    };
    setMessages((prev) => [item, ...prev]);
    return item;
  }, []);
  const markMessageRead = useCallback((id) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: m.status === 'नया' ? 'हल हुआ' : 'नया' } : m))
    );
  }, []);
  const deleteMessage = useCallback((id) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  }, []);

  return (
    <StoreContext.Provider
      value={{
        products, addProduct, updateProduct, deleteProduct, toggleProductStock, getProductById, resetCatalog,
        orders, placeOrder, updateOrderStatus, findOrders,
        coupons, addCoupon, toggleCoupon, deleteCoupon, validateCoupon,
        pandits, addPandit, togglePanditVerify, deletePandit,
        bookings, addBooking, updateBookingStatus, deleteBooking,
        jobs, addJob, toggleJobStatus, deleteJob,
        jobApplications, addJobApplication, deleteJobApplication,
        vidhis, addVidhi, deleteVidhi,
        tirths, addTirth, deleteTirth,
        messages, addMessage, markMessageRead, deleteMessage,
        isAdmin, loginAdmin, logoutAdmin,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
