import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Booking from './pages/Booking';
import VidhiChalisa from './pages/VidhiChalisa';
import TirthDarshan from './pages/TirthDarshan';
import PanditDirectory from './pages/PanditDirectory';
import JobPortal from './pages/JobPortal';
import Contact from './pages/Contact';
import PanditBooking from './pages/PanditBooking';
import { CartProvider } from './context/CartContext';
import { StoreProvider } from './context/StoreContext';
import PoojanVidhi from './pages/PoojanVidhi';
import PostJob from './pages/PostJob';
import PanditRegistration from './pages/PanditRegistration';
import AdminDashboard from './pages/AdminDashboard';
import OrderTracking from './pages/OrderTracking';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <CartProvider>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#FFF8EC]">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<ProductList />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/track-order" element={<OrderTracking />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/booking" element={<Booking />} />
                <Route path="/vidhi-chalisa" element={<VidhiChalisa />} />
                <Route path="/tirth-darshan" element={<TirthDarshan />} />
                <Route path="/pandit-directory" element={<PanditDirectory />} />
                <Route path="/job-portal" element={<JobPortal />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/pandit-booking" element={<PanditBooking />} />
                <Route path="/poojan-vidhi" element={<PoojanVidhi />} />
                <Route path="/post-job" element={<PostJob />} />
                <Route path="/pandit-register" element={<PanditRegistration />} />
              </Routes>
            </main>
            <Footer />
            <BottomNav />
          </div>
        </CartProvider>
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
