import "@/App.css";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from '@/context/AuthContext';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import AdminRoute from '@/components/common/AdminRoute';
import { CartDrawer } from "@/components/common/CartDrawer";
import { initializeConfig } from '@/config/siteConfig';

// Pages
import HomePage from "@/pages/HomePage";
import MenPage from "@/pages/MenPage";
import WomenPage from "@/pages/WomenPage";
import DesignPage from "@/pages/DesignPage";
import PairingPage from "@/pages/PairingPage";
import CartPage from "@/pages/CartPage";
import CheckoutPage from "@/pages/CheckoutPage";
import OrderSuccessPage from "@/pages/OrderSuccessPage";
import LoginPage from '@/pages/LoginPage';
import AdminDashboard from '@/pages/AdminDashboard';
import ProfilePage from '@/pages/ProfilePage';
import MyOrdersPage from '@/pages/MyOrdersPage';

function App() {
  useEffect(() => {
    // Initialize site configuration on app load
    initializeConfig();
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
      <div className="App">
        <BrowserRouter>
          {/* Global Cart Drawer */}
          <CartDrawer />
          
          <Routes>
            {/* Auth */}
            <Route path="/login" element={<LoginPage />} />

            {/* Admin */}
            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />

            {/* Homepage */}
            <Route path="/" element={<HomePage />} />
            
            {/* Men's Section */}
            <Route path="/men" element={<MenPage />} />
            <Route path="/men/:category" element={<MenPage />} />
            <Route path="/men/:category/:subcategory" element={<MenPage />} />
            
            {/* Women's Section */}
            <Route path="/women" element={<WomenPage />} />
            <Route path="/women/:category" element={<WomenPage />} />
            
            {/* Design Your Own */}
            <Route path="/design" element={<DesignPage />} />
            
            {/* Pairing */}
            <Route path="/pairing" element={<PairingPage />} />
            
            {/* Cart & Checkout */}
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/my-orders" element={<ProtectedRoute><MyOrdersPage /></ProtectedRoute>} />
            <Route path="/order-success" element={<OrderSuccessPage />} />
          </Routes>
        </BrowserRouter>
        
        {/* Toast Notifications */}
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#121A2A',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: '#EDEDED',
            },
          }}
        />
      </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
