import React, { useState } from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Eye,
  ShieldCheck,
  Store,
  XCircle,
} from 'lucide-react';
import { useAppState } from '../app/AppStateContext';
import { formatINR } from '../utils/format';

export const AdminDashboardPage: React.FC = () => {
  const {
    shops,
    products,
    plans,
    payments,
    complaints,
    auditLogs,
    verifyShop,
    moderateProduct,
    resolveComplaint,
  } = useAppState();

  const [tab, setTab] = useState<'verification' | 'moderation' | 'billing' | 'governance'>(
    'verification'
  );

  const verifiedCount = shops.filter((s) => s.verificationStatus === 'verified').length;
  const pendingCount = shops.filter((s) => s.verificationStatus === 'pending').length;
  const activeListings = products.filter((p) => p.status === 'published').length;
  const openComplaints = complaints.filter((c) => c.status !== 'resolved').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Admin Header */}
      <div className="rounded-3xl hero-gradient text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-card">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            <ShieldCheck className="w-4 h-4" /> Platform Operations &amp; Quality Governance
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">LensLoop Admin Console</h1>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          {[
            { label: 'Verified Shops', value: verifiedCount },
            { label: 'Pending Review', value: pendingCount },
            { label: 'Active Listings', value: activeListings },
            { label: 'Open Disputes', value: openComplaints },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5">
              <p className="text-xl font-extrabold text-accent-500">{stat.value}</p>
              <p className="text-[11px] text-slate-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'verification', label: `Shop Verification (${shops.length})`, icon: Store },
          { key: 'moderation', label: `Product Moderation (${products.length})`, icon: Eye },
          { key: 'billing', label: 'Plans & Payments', icon: CreditCard },
          { key: 'governance', label: 'Complaints & Audit Logs', icon: ClipboardList },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key as typeof tab)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
              tab === key
                ? 'bg-brand-600 text-white border-brand-600'
                : 'bg-white text-slate-700 border-slate-200 hover:border-brand-300'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Shop Verification Queue */}
      {tab === 'verification' && (
        <div className="space-y-4">
          {shops.map((shop) => (
            <div
              key={shop.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-extrabold text-slate-900">{shop.name}</h2>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                      shop.verificationStatus === 'verified'
                        ? 'bg-emerald-50 text-emerald-700'
                        : shop.verificationStatus === 'rejected'
                        ? 'bg-rose-50 text-rose-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {shop.verificationStatus}
                  </span>
                  {shop.hasFeaturedAddon && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-50 text-brand-700">
                      Featured Add-on
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {shop.area}, {shop.city} — {shop.pincode} • GSTIN: {shop.gstNumber} • Subscription:{' '}
                  <strong className="text-slate-700">{shop.subscriptionStatus}</strong>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => verifyShop(shop.id, 'verified')}
                  disabled={shop.verificationStatus === 'verified'}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold"
                >
                  <BadgeCheck className="w-4 h-4" /> Approve Shop
                </button>
                <button
                  type="button"
                  onClick={() => verifyShop(shop.id, 'rejected')}
                  disabled={shop.verificationStatus === 'rejected'}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 disabled:opacity-40 text-xs font-bold"
                >
                  <XCircle className="w-4 h-4" /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Product Moderation */}
      {tab === 'moderation' && (
        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-card overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-500">
                <th className="pb-3">Listing</th>
                <th className="pb-3">Shop</th>
                <th className="pb-3">Price</th>
                <th className="pb-3">Promoted</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((prod) => {
                const shop = shops.find((s) => s.id === prod.shopId);
                return (
                  <tr key={prod.id}>
                    <td className="py-3.5">
                      <p className="font-bold text-slate-900">{prod.name}</p>
                      <p className="text-xs text-slate-500">
                        {prod.brand} • {prod.category}
                      </p>
                    </td>
                    <td className="py-3.5 text-xs text-slate-600">{shop?.name}</td>
                    <td className="py-3.5 font-bold">{formatINR(prod.variants[0].price)}</td>
                    <td className="py-3.5 text-xs">
                      {prod.isSponsored ? (
                        <span className="px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 font-semibold">
                          Sponsored
                        </span>
                      ) : (
                        <span className="text-slate-400">Organic</span>
                      )}
                    </td>
                    <td className="py-3.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                          prod.status === 'published'
                            ? 'bg-emerald-50 text-emerald-700'
                            : prod.status === 'flagged'
                            ? 'bg-rose-50 text-rose-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {prod.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => moderateProduct(prod.id, 'published')}
                        className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold hover:bg-emerald-100"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => moderateProduct(prod.id, 'flagged')}
                        className="px-3 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100"
                      >
                        Flag
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Plans & Payments */}
      {tab === 'billing' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-6 shadow-card space-y-3">
            <h2 className="font-bold text-slate-900">Configured DB Plans</h2>
            {plans.map((p) => (
              <div key={p.id} className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm">
                <p className="font-extrabold text-brand-700">{p.name}</p>
                <p className="text-xs text-slate-600 mt-1">
                  Monthly: <strong>{formatINR(p.monthlyPrice)}</strong> • Active Cap:{' '}
                  <strong>{p.activeProductLimit}</strong> • Featured Add-on:{' '}
                  <strong>+{formatINR(p.featuredAddonPrice)}</strong>
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-8 rounded-2xl bg-white border border-slate-200 p-6 shadow-card overflow-x-auto">
            <h2 className="font-bold text-slate-900 mb-3">Verified Payment Ledger</h2>
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-500">
                  <th className="pb-2">Reference</th>
                  <th className="pb-2">Type</th>
                  <th className="pb-2">Entity</th>
                  <th className="pb-2">Amount</th>
                  <th className="pb-2">Webhook</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {payments.map((pay) => (
                  <tr key={pay.id}>
                    <td className="py-3 font-mono text-xs text-slate-700">{pay.referenceId}</td>
                    <td className="py-3 capitalize text-xs font-semibold">{pay.type}</td>
                    <td className="py-3 text-xs text-slate-700">{pay.entityName}</td>
                    <td className="py-3 font-bold">{formatINR(pay.amount)}</td>
                    <td className="py-3">
                      {pay.webhookVerified ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                        </span>
                      ) : (
                        <span className="text-xs text-amber-600 font-semibold">Pending</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Complaints & Audit Logs */}
      {tab === 'governance' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-card space-y-3">
            <h2 className="font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" /> Order Complaints &amp; Disputes
            </h2>
            {complaints.map((c) => (
              <div key={c.id} className="rounded-xl border border-slate-200 p-4 text-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">
                    {c.orderNumber} • {c.shopName}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                      c.status === 'resolved'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{c.subject}</p>
                {c.status !== 'resolved' && (
                  <button
                    type="button"
                    onClick={() => resolveComplaint(c.id)}
                    className="px-3 py-1.5 rounded-lg bg-brand-600 text-white text-xs font-semibold"
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-card space-y-3">
            <h2 className="font-bold text-slate-900">Immutable Audit Logs</h2>
            <div className="space-y-2.5 max-h-96 overflow-y-auto">
              {auditLogs.map((log) => (
                <div key={log.id} className="rounded-xl bg-slate-50 border border-slate-100 p-3 text-xs">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>{log.action}</span>
                    <span className="text-slate-400 font-normal">{log.timestamp}</span>
                  </div>
                  <p className="text-slate-600 mt-0.5">
                    {log.actor} ({log.actorRole}) → {log.target}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
