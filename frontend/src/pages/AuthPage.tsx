import React, { useState } from 'react';
import { Check, Eye, EyeOff, Lock, Mail, ShieldCheck, Store, User } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAppState } from '../app/AppStateContext';
import { LensLoopLogo } from '../components/EyewearVisuals';
import { UserRole } from '../types/domain';

export const AuthPage: React.FC = () => {
  const { switchRole, showToast } = useAppState();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialRole = (searchParams.get('role') as UserRole) || 'customer';
  const [registerRole, setRegisterRole] = useState<UserRole>(initialRole);
  const [showPass, setShowPass] = useState(false);

  const [loginEmail, setLoginEmail] = useState('vignesh.kumar@example.in');
  const [loginPass, setLoginPass] = useState('••••••••');

  const [regForm, setRegForm] = useState({
    name: '',
    email: '',
    password: '',
    shopName: '',
    gstNumber: '',
  });

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(`Signed in as ${loginEmail}`);
    navigate('/');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    switchRole(registerRole);
    if (registerRole === 'shop_owner') navigate('/seller');
    else if (registerRole === 'admin') navigate('/admin');
    else navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Brand + Welcome Back Sign In Panel matching webmodel.png */}
        <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-card border border-slate-200 grid sm:grid-cols-12 bg-white">
          <div className="sm:col-span-5 hero-gradient text-white p-6 flex flex-col justify-between">
            <div>
              <LensLoopLogo />
              <h2 className="text-2xl font-extrabold mt-6 leading-snug">
                Your Eyewear Marketplace
              </h2>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-200 mt-8">
              {[
                'Shop verified optical frames',
                'Compare prices across shops',
                'Trusted & GST-verified sellers',
              ].map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-accent-500 text-brand-950 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSignIn} className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-center space-y-4">
            <div className="text-center sm:text-left">
              <h1 className="text-xl font-extrabold text-slate-900">Welcome Back</h1>
              <p className="text-xs text-slate-500">Sign in to your LensLoop account</p>
            </div>

            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-slate-200 pl-10 pr-3 py-2.5 text-sm"
              />
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-slate-200 pl-10 pr-10 py-2.5 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-1.5 text-slate-600">
                <input type="checkbox" defaultChecked className="accent-brand-600" /> Remember me
              </label>
              <button
                type="button"
                onClick={() => showToast('Password reset link flow preview')}
                className="text-brand-600 font-semibold hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold py-2.5 text-sm transition-colors"
            >
              Sign In
            </button>
          </form>
        </div>

        {/* Right Create Your Account Panel with 3 Role Cards matching webmodel.png */}
        <form
          onSubmit={handleRegister}
          className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-card space-y-5"
        >
          <div className="text-center">
            <h2 className="text-xl font-extrabold text-slate-900">Create Your Account</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Join LensLoop as a Customer, Optical Shop, or Platform Admin
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {(
              [
                {
                  role: 'customer',
                  title: 'Customer',
                  sub: 'Shop Eyewear',
                  icon: User,
                },
                {
                  role: 'shop_owner',
                  title: 'Optical Shop',
                  sub: 'Manage Store',
                  icon: Store,
                },
                {
                  role: 'admin',
                  title: 'Admin',
                  sub: 'Platform Access',
                  icon: ShieldCheck,
                },
              ] as const
            ).map(({ role, title, sub, icon: Icon }) => (
              <button
                key={role}
                type="button"
                onClick={() => setRegisterRole(role)}
                className={`rounded-2xl border p-3 text-center transition-all ${
                  registerRole === role
                    ? 'bg-brand-600 text-white border-brand-600 shadow-md'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-brand-300'
                }`}
              >
                <Icon className="w-5 h-5 mx-auto mb-1" />
                <p className="text-xs font-bold">{title}</p>
                <p
                  className={`text-[10px] ${
                    registerRole === role ? 'text-brand-100' : 'text-slate-400'
                  }`}
                >
                  {sub}
                </p>
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <input
              required
              placeholder="Full Name"
              value={regForm.name}
              onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={regForm.email}
              onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            {registerRole === 'shop_owner' && (
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Optical Shop Name"
                  value={regForm.shopName}
                  onChange={(e) => setRegForm({ ...regForm, shopName: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
                <input
                  required
                  placeholder="GSTIN (for verification)"
                  value={regForm.gstNumber}
                  onChange={(e) => setRegForm({ ...regForm, gstNumber: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
            )}
            <input
              type="password"
              required
              placeholder="Password"
              value={regForm.password}
              onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 text-sm transition-colors"
          >
            Create {registerRole === 'shop_owner' ? 'Optical Shop' : registerRole === 'admin' ? 'Admin' : 'Customer'} Account
          </button>
        </form>
      </div>
    </div>
  );
};
