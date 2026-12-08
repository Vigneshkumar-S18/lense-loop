import React from 'react';
import { Home, Package, Search, Store, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { LensLoopLogo } from './EyewearVisuals';

export const Footer: React.FC = () => (
  <footer className="bg-brand-950 text-slate-300 mt-16 pb-20 lg:pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <LensLoopLogo />
        <p className="mt-3 text-sm text-slate-400 leading-relaxed">
          See Better. Spend Smarter. Connecting Indian eyewear buyers with verified independent optical shops.
        </p>
      </div>
      <div>
        <h4 className="font-semibold text-white text-sm mb-3">Shop Eyewear</h4>
        <ul className="space-y-2 text-sm text-slate-400">
          <li><NavLink to="/shop?category=Eyeglasses" className="hover:text-white">Eyeglasses</NavLink></li>
          <li><NavLink to="/shop?category=Sunglasses" className="hover:text-white">Sunglasses</NavLink></li>
          <li><NavLink to="/shop?category=Blue+Light" className="hover:text-white">Blue Light Frames</NavLink></li>
          <li><NavLink to="/shop?category=Contact+Lens" className="hover:text-white">Contact Lenses</NavLink></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-white text-sm mb-3">For Optical Retailers</h4>
        <ul className="space-y-2 text-sm text-slate-400">
          <li><NavLink to="/auth?role=shop_owner" className="hover:text-white">Register Your Shop</NavLink></li>
          <li><NavLink to="/seller" className="hover:text-white">Shop Owner Dashboard</NavLink></li>
          <li><span className="text-slate-400">Starter Plan: ₹299/month</span></li>
          <li><span className="text-slate-400">0% Launch Commission</span></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-white text-sm mb-3">Marketplace Trust</h4>
        <ul className="space-y-2 text-sm text-slate-400">
          <li>GST-Verified Independent Shops</li>
          <li>Transparent Seller-Grouped Checkout</li>
          <li>Privacy-First Prescription Handling</li>
          <li><NavLink to="/admin" className="hover:text-white">Platform Admin Console</NavLink></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
      © {new Date().getFullYear()} LensLoop Marketplace • Phase 1 UI Preview (MVP E-Commerce Core)
    </div>
  </footer>
);

export const MobileBottomNav: React.FC = () => (
  <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around">
    {[
      { to: '/', label: 'Home', icon: Home },
      { to: '/shop', label: 'Shop', icon: Search },
      { to: '/shops', label: 'Stores', icon: Store },
      { to: '/orders', label: 'Orders', icon: Package },
      { to: '/account', label: 'Profile', icon: User },
    ].map(({ to, label, icon: Icon }) => (
      <NavLink
        key={to}
        to={to}
        end={to === '/'}
        className={({ isActive }) =>
          `flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-[11px] font-medium ${
            isActive ? 'text-brand-600' : 'text-slate-500'
          }`
        }
      >
        <Icon className="w-5 h-5" />
        <span>{label}</span>
      </NavLink>
    ))}
  </nav>
);
