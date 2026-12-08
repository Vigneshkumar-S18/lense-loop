import React, { useState } from 'react';
import {
  Heart,
  LayoutDashboard,
  Menu,
  Search,
  ShieldCheck,
  ShoppingCart,
  Store,
  User as UserIcon,
  X,
} from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAppState } from '../app/AppStateContext';
import { UserRole } from '../types/domain';
import { LensLoopLogo } from './EyewearVisuals';

export const Navbar: React.FC = () => {
  const { currentUser, switchRole, cart, wishlistIds } = useAppState();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/shop${searchQuery.trim() ? `?q=${encodeURIComponent(searchQuery.trim())}` : ''}`);
    setMobileMenuOpen(false);
  };

  const handleRoleSwitch = (role: UserRole) => {
    switchRole(role);
    if (role === 'shop_owner') navigate('/seller');
    else if (role === 'admin') navigate('/admin');
    else navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-brand-900 text-white shadow-md">
      {/* Phase 1 UI Preview Role Switcher Strip */}
      <div className="bg-brand-950/90 border-b border-white/10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
            <span>Phase 1 UI Checkpoint • Switch interface view:</span>
          </div>
          <div className="flex items-center gap-1.5">
            {(
              [
                { role: 'customer', label: 'Customer Website', icon: UserIcon },
                { role: 'shop_owner', label: 'Shop Owner Dashboard', icon: Store },
                { role: 'admin', label: 'Admin Dashboard', icon: ShieldCheck },
              ] as const
            ).map(({ role, label, icon: Icon }) => (
              <button
                key={role}
                type="button"
                onClick={() => handleRoleSwitch(role)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors ${
                  currentUser.role === role
                    ? 'bg-accent-500 text-brand-950'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">{role === 'shop_owner' ? 'Shop' : role}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="shrink-0">
            <LensLoopLogo />
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop Eyewear' },
              { to: '/shops', label: 'Verified Shops' },
              { to: '/orders', label: 'My Orders' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'border-accent-500 text-white font-semibold'
                      : 'border-transparent text-slate-300 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Search bar (Desktop) */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search frames, brands, lenses..."
            className="w-full rounded-full bg-white text-slate-900 placeholder:text-slate-400 text-sm pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
          />
        </form>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {currentUser.role === 'shop_owner' && (
            <Link
              to="/seller"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-xs font-semibold"
            >
              <LayoutDashboard className="w-4 h-4" /> Seller Panel
            </Link>
          )}
          {currentUser.role === 'admin' && (
            <Link
              to="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-xs font-semibold"
            >
              <ShieldCheck className="w-4 h-4" /> Admin Panel
            </Link>
          )}

          <Link
            to="/account?tab=wishlist"
            className="relative p-2 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5 text-slate-200" />
            {wishlistIds.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold flex items-center justify-center">
                {wishlistIds.length}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className="relative p-2 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Shopping Cart"
          >
            <ShoppingCart className="w-5 h-5 text-slate-200" />
            {totalCartItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-accent-500 text-brand-950 text-[10px] font-extrabold flex items-center justify-center">
                {totalCartItems}
              </span>
            )}
          </Link>

          <Link
            to="/account"
            className="hidden sm:flex items-center gap-2 pl-2 pr-3 py-1 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <span className="w-7 h-7 rounded-full bg-accent-500 text-brand-950 text-xs font-bold flex items-center justify-center">
              {currentUser.avatarInitials}
            </span>
            <span className="text-xs font-medium max-w-[90px] truncate">{currentUser.name}</span>
          </Link>

          <Link
            to="/auth"
            className="hidden sm:inline-flex px-3 py-1.5 rounded-lg border border-white/20 hover:bg-white/10 text-xs font-semibold"
          >
            Sign In
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/10"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-brand-900 px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search frames, brands, lenses..."
              className="w-full rounded-full bg-white text-slate-900 text-sm pl-10 pr-4 py-2"
            />
          </form>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop Eyewear' },
              { to: '/shops', label: 'Verified Shops' },
              { to: '/orders', label: 'My Orders' },
              { to: '/account', label: 'Account & Rx' },
              { to: '/auth', label: 'Sign In / Register' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
