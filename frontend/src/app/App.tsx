import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppStateProvider, useAppState } from './AppStateContext';
import { Footer, MobileBottomNav } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { AccountPage } from '../pages/AccountPage';
import { AdminDashboardPage } from '../pages/AdminDashboardPage';
import { AuthPage } from '../pages/AuthPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { HomePage } from '../pages/HomePage';
import { OrdersPage } from '../pages/OrdersPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { SellerDashboardPage } from '../pages/SellerDashboardPage';
import { ShopPage } from '../pages/ShopPage';
import { ShopsDirectoryPage } from '../pages/ShopsDirectoryPage';

const AppShell: React.FC = () => {
  const { toastMessage } = useAppState();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/shops" element={<ShopsDirectoryPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/seller" element={<SellerDashboardPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
        </Routes>
      </main>
      <Footer />
      <MobileBottomNav />

      {toastMessage && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 rounded-xl bg-brand-900 text-white px-4 py-3 text-xs sm:text-sm font-semibold shadow-float border border-white/15">
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export const App: React.FC = () => (
  <BrowserRouter>
    <AppStateProvider>
      <AppShell />
    </AppStateProvider>
  </BrowserRouter>
);

export default App;
