import React, { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { SettingsModal } from "@/components/common/SettingsModal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BusinessSettingsProvider } from "@/context/BusinessSettingsContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { OrderProvider } from "@/context/OrderContext";
import { ToastProvider } from "@/context/ToastContext";
import { Contact } from "@/pages/Contact";
import { Home } from "@/pages/Home";
import { HowToOrder } from "@/pages/HowToOrder";
import { Products } from "@/pages/Products";

const ScrollToTopOnRouteChange: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, hash]);

  return null;
};

export function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <BusinessSettingsProvider>
          <OrderProvider>
            <BrowserRouter>
              <ScrollToTopOnRouteChange />
              <div className="flex min-h-screen flex-col bg-surface text-ink">
                <Navbar />
                <main className="flex-1">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/how-to-order" element={<HowToOrder />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </main>
                <Footer />
                <SettingsModal />
              </div>
            </BrowserRouter>
          </OrderProvider>
        </BusinessSettingsProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}

export default App;
