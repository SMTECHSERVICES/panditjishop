import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Trash2,
  Plus,
  Minus,
  Tag,
  CheckCircle2,
  MessageCircle,
  ShoppingBag,
  Truck,
  MapPin,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQty, totalPrice, totalItems, clearCart, showToast } = useCart();
  const { validateCoupon, placeOrder } = useStore();

  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [orderDone, setOrderDone] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);

  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    address: '',
    pincode: '',
    paymentMode: 'COD',
  });

  const deliveryFee = totalPrice >= 999 || totalPrice === 0 ? 0 : 49;
  const discountAmount = appliedCoupon
    ? Math.round((totalPrice * appliedCoupon.discountPercent) / 100)
    : 0;
  const grandTotal = Math.max(0, totalPrice - discountAmount + deliveryFee);

  const applyCoupon = (e) => {
    e.preventDefault();
    const res = validateCoupon(coupon, totalPrice);
    if (res.valid) {
      setAppliedCoupon(res.coupon);
      showToast(`${res.coupon.code} लागू! ${res.coupon.discountPercent}% छूट मिली`);
    } else {
      setAppliedCoupon(null);
      showToast(res.message, 'info');
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!form.customerName.trim() || !form.phone.trim() || !form.address.trim()) {
      showToast('कृपया नाम, मोबाइल नंबर और पता भरें', 'info');
      return;
    }

    const savedOrder = placeOrder({
      customerName: form.customerName.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      pincode: form.pincode.trim(),
      paymentMode: form.paymentMode,
      items: cartItems,
      subtotal: totalPrice,
      discount: discountAmount,
      deliveryFee,
      total: grandTotal,
      couponCode: appliedCoupon?.code || '',
    });

    const text = encodeURIComponent(
      `🙏 नमस्ते Pandit Ji Mart!\nऑर्डर ID: ${savedOrder.id}\nनाम: ${savedOrder.customerName}\nमोबाइल: ${savedOrder.phone}\nपता: ${savedOrder.address} ${savedOrder.pincode}\nभुगतान: ${savedOrder.paymentMode}\n\n` +
        cartItems.map((i) => `• ${i.name} x ${i.qty} = ₹${i.price * i.qty}`).join('\n') +
        `\n\nकुल राशि: ₹${grandTotal}`
    );

    setOrderDone({
      ...savedOrder,
      whatsappUrl: `https://wa.me/918505959159?text=${text}`,
    });
    clearCart();
    setShowCheckout(false);
    showToast('ऑर्डर सफलतापूर्वक दर्ज हो गया! 🙏');
  };

  if (orderDone) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-10">
        <div className="app-card rounded-3xl p-6 sm:p-8 max-w-md w-full text-center animate-slide-up">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 size={36} />
          </div>
          <h2 className="text-xl font-extrabold text-[#1E2952]">ऑर्डर सफल! 🙏</h2>
          <p className="text-xs text-gray-500 mt-1">
            ऑर्डर ID: <span className="font-bold text-[#7C1D1D] select-all">{orderDone.id}</span>
          </p>
          <p className="text-sm font-bold text-[#1E2952] mt-2">
            कुल राशि: ₹{orderDone.total} ({orderDone.paymentMode})
          </p>
          <p className="text-xs text-gray-600 mt-2">
            आप अपना ऑर्डर कभी भी <strong>ट्रैक ऑर्डर</strong> पेज से लाइव देख सकते हैं।
          </p>

          <Link
            to={`/track-order?id=${encodeURIComponent(orderDone.id)}`}
            className="mt-5 w-full py-3 rounded-2xl bg-[#1E2952] text-[#F6D57A] font-bold text-sm flex items-center justify-center gap-2 tap-scale"
          >
            <Truck size={18} /> ऑर्डर ट्रैक करें
          </Link>

          <a
            href={orderDone.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2.5 w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 tap-scale"
          >
            <MessageCircle size={18} /> WhatsApp पर पुष्टि भेजें
          </a>

          <Link
            to="/products"
            className="mt-2.5 block w-full py-2.5 rounded-2xl bg-[#FFF3DB] text-[#7C1D1D] font-bold text-sm tap-scale"
          >
            और सामग्री देखें
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-5 min-h-[70vh]">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E2952]">
          🛒 आपका कार्ट ({totalItems})
        </h1>
        <div className="flex items-center gap-3">
          <Link
            to="/track-order"
            className="text-xs font-bold text-[#1E2952] bg-[#FFF3DB] px-3 py-1.5 rounded-full flex items-center gap-1"
          >
            <Truck size={13} /> ऑर्डर ट्रैक
          </Link>
          {cartItems.length > 0 && (
            <button onClick={clearCart} className="text-xs font-bold text-red-600 hover:underline">
              सभी हटाएं
            </button>
          )}
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="app-card rounded-3xl p-8 text-center">
          <img
            src="/pandit-ji-mart-logo.png"
            alt="Pandit Ji Mart"
            className="w-24 h-24 mx-auto mb-3 opacity-90"
          />
          <h2 className="text-lg font-bold text-[#1E2952]">आपका कार्ट खाली है</h2>
          <p className="text-xs text-gray-500 mt-1">
            शुद्ध पूजा सामग्री और कस्टम थालियाँ जोड़ने के लिए नीचे क्लिक करें।
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 mt-5">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7C1D1D] text-[#F6D57A] text-sm font-bold shadow tap-scale"
            >
              <ShoppingBag size={16} /> पूजा सामग्री देखें
            </Link>
            <Link
              to="/track-order"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFF3DB] text-[#1E2952] border border-[#D49B27]/40 text-sm font-bold tap-scale"
            >
              <Truck size={16} /> ऑर्डर ट्रैक करें
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Column: Items or Quick Checkout Form */}
          <div className="lg:col-span-2 space-y-3">
            {showCheckout ? (
              <form onSubmit={handlePlaceOrder} className="app-card rounded-2xl p-4 sm:p-5 space-y-3 animate-slide-up">
                <div className="flex items-center justify-between border-b border-amber-100 pb-2">
                  <h2 className="text-base font-extrabold text-[#1E2952] flex items-center gap-1.5">
                    <MapPin size={17} className="text-[#7C1D1D]" /> डिलीवरी विवरण
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowCheckout(false)}
                    className="text-xs font-bold text-[#7C1D1D] hover:underline"
                  >
                    ← कार्ट देखें
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#1E2952] mb-1">पूरा नाम *</label>
                    <input
                      type="text"
                      required
                      value={form.customerName}
                      onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                      placeholder="जैसे: रमेश कुमार"
                      className="w-full px-3 py-2 rounded-xl border border-[#D49B27]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#D49B27]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1E2952] mb-1">मोबाइल नंबर *</label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })}
                      placeholder="10 अंकों का नंबर"
                      className="w-full px-3 py-2 rounded-xl border border-[#D49B27]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#D49B27]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E2952] mb-1">पूरा पता *</label>
                  <textarea
                    required
                    rows={2}
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="मकान नं., गली, मोहल्ला, शहर"
                    className="w-full px-3 py-2 rounded-xl border border-[#D49B27]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#D49B27]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#1E2952] mb-1">पिनकोड</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={form.pincode}
                      onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, '') })}
                      placeholder="जैसे: 302001"
                      className="w-full px-3 py-2 rounded-xl border border-[#D49B27]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#D49B27]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1E2952] mb-1">भुगतान तरीका</label>
                    <select
                      value={form.paymentMode}
                      onChange={(e) => setForm({ ...form, paymentMode: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#D49B27]/40 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#D49B27]"
                    >
                      <option value="COD">कैश ऑन डिलीवरी (COD)</option>
                      <option value="UPI">UPI / ऑनलाइन पेमेंट</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-[#7C1D1D] hover:bg-[#581212] text-[#F6D57A] font-extrabold text-sm shadow-lg tap-scale"
                >
                  ✅ ऑर्डर पक्का करें • ₹{grandTotal}
                </button>
              </form>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="app-card rounded-2xl p-3 flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`w-20 h-20 rounded-xl shrink-0 ${
                      item.hasRealImage ? 'object-cover' : 'object-contain bg-[#FFF3DB] p-2'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.id}`}
                      className="text-sm font-bold text-[#1E2952] line-clamp-2 hover:text-[#7C1D1D]"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm font-extrabold text-[#7C1D1D] mt-1">
                      ₹{item.price * (item.qty || 1)}
                      <span className="text-[11px] font-normal text-gray-400 ml-1.5">
                        (₹{item.price} / नग)
                      </span>
                    </p>

                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center rounded-lg border border-[#D49B27]/50 bg-[#FFF8EC]">
                        <button
                          onClick={() => updateQty(item.id, (item.qty || 1) - 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#7C1D1D] tap-scale"
                          aria-label="घटाएं"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-[#1E2952]">
                          {item.qty || 1}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, (item.qty || 1) + 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#7C1D1D] tap-scale"
                          aria-label="बढ़ाएं"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 tap-scale"
                        aria-label="हटाएं"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Right Column: Coupon & Bill Summary */}
          <div className="space-y-3">
            <form onSubmit={applyCoupon} className="app-card rounded-2xl p-3">
              <label className="text-xs font-bold text-[#1E2952] flex items-center gap-1.5 mb-2">
                <Tag size={14} className="text-[#7C1D1D]" /> कूपन कोड (SHUBH10)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="SHUBH10"
                  className="flex-1 px-3 py-1.5 rounded-xl border border-[#D49B27]/40 text-xs uppercase focus:outline-none focus:ring-2 focus:ring-[#D49B27]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-xl bg-[#1E2952] text-[#F6D57A] text-xs font-bold tap-scale"
                >
                  लागू
                </button>
              </div>
              {appliedCoupon && (
                <p className="text-[11px] text-emerald-700 font-semibold mt-1.5">
                  ✅ {appliedCoupon.code} लागू ({appliedCoupon.discountPercent}% छूट)
                </p>
              )}
            </form>

            <div className="app-card rounded-2xl p-4 space-y-2.5 text-sm">
              <h2 className="font-extrabold text-[#1E2952] border-b border-amber-100 pb-2">
                बिल विवरण
              </h2>
              <div className="flex justify-between text-xs text-gray-600">
                <span>सामग्री राशि</span>
                <span>₹{totalPrice}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-xs text-emerald-700 font-semibold">
                  <span>कूपन छूट ({appliedCoupon.discountPercent}%)</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-xs text-gray-600">
                <span>डिलीवरी शुल्क</span>
                <span className={deliveryFee === 0 ? 'text-emerald-700 font-bold' : ''}>
                  {deliveryFee === 0 ? 'मुफ़्त' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="border-t border-amber-100 pt-2.5 flex justify-between font-extrabold text-base text-[#7C1D1D]">
                <span>कुल देय राशि</span>
                <span>₹{grandTotal}</span>
              </div>

              {deliveryFee > 0 && (
                <p className="text-[11px] text-emerald-700 bg-emerald-50 p-2 rounded-lg text-center">
                  ₹{999 - totalPrice} और जोड़ें — डिलीवरी बिल्कुल मुफ़्त!
                </p>
              )}

              {!showCheckout && (
                <button
                  onClick={() => setShowCheckout(true)}
                  className="w-full py-3 rounded-2xl bg-[#7C1D1D] hover:bg-[#581212] text-[#F6D57A] font-extrabold text-sm shadow-lg tap-scale mt-2"
                >
                  आगे बढ़ें • ₹{grandTotal}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
