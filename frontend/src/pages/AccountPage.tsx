import React, { useState } from 'react';
import { Eye, Heart, Lock, MapPin, Plus, ShieldCheck, User } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useAppState } from '../app/AppStateContext';
import { ProductCard } from '../components/ProductCard';

export const AccountPage: React.FC = () => {
  const { currentUser, addresses, prescriptions, addPrescription, publicProducts, wishlistIds } =
    useAppState();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'wishlist' ? 'wishlist' : 'profile';
  const [activeTab, setActiveTab] = useState<'profile' | 'prescriptions' | 'wishlist' | 'addresses'>(
    initialTab
  );

  const [rxForm, setRxForm] = useState({
    label: '',
    rightSph: '-1.00',
    rightCyl: '0.00',
    leftSph: '-1.00',
    leftCyl: '0.00',
    pdMm: '62',
  });

  const savedProducts = publicProducts.filter((p) => wishlistIds.includes(p.id));

  const handleSaveRx = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rxForm.label.trim()) return;
    addPrescription(rxForm);
    setRxForm({ ...rxForm, label: '' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Profile Banner matching phonemodel.png */}
      <div className="rounded-3xl hero-gradient text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-5 shadow-card mb-8">
        <div className="w-16 h-16 rounded-full bg-accent-500 text-brand-950 font-extrabold text-xl flex items-center justify-center shrink-0">
          {currentUser.avatarInitials}
        </div>
        <div className="text-center sm:text-left">
          <h1 className="text-2xl font-extrabold">{currentUser.name}</h1>
          <p className="text-sm text-slate-300">
            {currentUser.email} • {currentUser.city} ({currentUser.pincode})
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { key: 'profile', label: 'My Profile', icon: User },
          { key: 'prescriptions', label: 'My Prescriptions', icon: Eye },
          { key: 'wishlist', label: `Saved Items (${savedProducts.length})`, icon: Heart },
          { key: 'addresses', label: `Addresses (${addresses.length})`, icon: MapPin },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTab(key as typeof activeTab)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
              activeTab === key
                ? 'bg-brand-600 text-white border-brand-600'
                : 'bg-white text-slate-700 border-slate-200 hover:border-brand-300'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-card grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-xs text-slate-500">Full Name</span>
            <p className="font-bold text-slate-900 mt-0.5">{currentUser.name}</p>
          </div>
          <div>
            <span className="text-xs text-slate-500">Email Address</span>
            <p className="font-bold text-slate-900 mt-0.5">{currentUser.email}</p>
          </div>
          <div>
            <span className="text-xs text-slate-500">Phone</span>
            <p className="font-bold text-slate-900 mt-0.5">{currentUser.phone}</p>
          </div>
          <div>
            <span className="text-xs text-slate-500">Role</span>
            <p className="font-bold text-brand-700 capitalize mt-0.5">
              {currentUser.role.replace('_', ' ')}
            </p>
          </div>
        </div>
      )}

      {activeTab === 'prescriptions' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            {prescriptions.map((rx) => (
              <div key={rx.id} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-card">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-slate-900">{rx.label}</h3>
                  <span className="text-xs text-slate-500">Updated {rx.updatedAt}</span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-xs bg-slate-50 rounded-xl p-3">
                  <div>
                    <span className="text-slate-500">Right Eye (OD)</span>
                    <p className="font-bold text-slate-900 mt-0.5">
                      SPH {rx.rightSph} / CYL {rx.rightCyl}
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-500">Left Eye (OS)</span>
                    <p className="font-bold text-slate-900 mt-0.5">
                      SPH {rx.leftSph} / CYL {rx.leftCyl}
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-500">PD</span>
                    <p className="font-bold text-slate-900 mt-0.5">{rx.pdMm} mm</p>
                  </div>
                </div>
              </div>
            ))}

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-center gap-3 text-xs text-amber-900">
              <Lock className="w-5 h-5 text-amber-700 shrink-0" />
              <span>
                Your prescription data is treated as sensitive health information — encrypted at rest,
                restricted to order fulfilment only, and never shared publicly.
              </span>
            </div>
          </div>

          <form
            onSubmit={handleSaveRx}
            className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-card space-y-3 text-sm"
          >
            <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-brand-600" /> Enter Prescription Manually
            </h3>
            <input
              required
              placeholder="Label (e.g. Reading Rx)"
              value={rxForm.label}
              onChange={(e) => setRxForm({ ...rxForm, label: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Right SPH"
                value={rxForm.rightSph}
                onChange={(e) => setRxForm({ ...rxForm, rightSph: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2"
              />
              <input
                placeholder="Right CYL"
                value={rxForm.rightCyl}
                onChange={(e) => setRxForm({ ...rxForm, rightCyl: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2"
              />
              <input
                placeholder="Left SPH"
                value={rxForm.leftSph}
                onChange={(e) => setRxForm({ ...rxForm, leftSph: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2"
              />
              <input
                placeholder="Left CYL"
                value={rxForm.leftCyl}
                onChange={(e) => setRxForm({ ...rxForm, leftCyl: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <input
              placeholder="Pupillary Distance (mm)"
              value={rxForm.pdMm}
              onChange={(e) => setRxForm({ ...rxForm, pdMm: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold py-2.5"
            >
              Save Prescription
            </button>
          </form>
        </div>
      )}

      {activeTab === 'wishlist' && (
        <div>
          {savedProducts.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
              No saved eyewear yet. Tap the heart icon on any frame to save it here.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {savedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'addresses' && (
        <div className="grid sm:grid-cols-2 gap-4">
          {addresses.map((a) => (
            <div key={a.id} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-brand-700">{a.label}</span>
                {a.isDefault && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <ShieldCheck className="w-3 h-3" /> Default
                  </span>
                )}
              </div>
              <p className="font-bold text-slate-900 mt-1">{a.recipientName}</p>
              <p className="text-xs text-slate-600 mt-0.5">
                {a.line1}, {a.city}, {a.state} — {a.pincode}
              </p>
              <p className="text-xs text-slate-500 mt-1">{a.phone}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
