import React, { useMemo, useState } from 'react';
import {
  Archive,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  CreditCard,
  Eye,
  Package,
  Plus,
  Sparkles,
  Store,
  X,
} from 'lucide-react';
import { useAppState } from '../app/AppStateContext';
import { EyewearIllustration } from '../components/EyewearVisuals';
import {
  FrameCategory,
  FrameMaterial,
  FrameShape,
  GenderAudience,
  OrderStatus,
  Product,
} from '../types/domain';
import { formatINR } from '../utils/format';

export const SellerDashboardPage: React.FC = () => {
  const {
    currentShop,
    plans,
    products,
    orders,
    upsertSellerProduct,
    toggleProductStatus,
    toggleShopFeaturedAddon,
    showToast,
    updateOrderStatus,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'subscription'>('overview');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const [formState, setFormState] = useState({
    name: '',
    brand: '',
    subtitle: '',
    category: 'Eyeglasses' as FrameCategory,
    audience: 'Unisex' as GenderAudience,
    shape: 'Wayfarer' as FrameShape,
    material: 'Acetate' as FrameMaterial,
    colorName: 'Matte Black',
    colorHex: '#1E293B',
    frameSizeMm: 50 as 48 | 50 | 52 | 54,
    sku: '',
    price: 2499,
    mrp: 3299,
    stock: 15,
    status: 'published' as 'published' | 'draft',
  });

  const activePlan = plans.find((p) => p.id === currentShop.planId) ?? plans[0];

  const shopProducts = useMemo(
    () => products.filter((p) => p.shopId === currentShop.id),
    [products, currentShop.id]
  );

  const publishedCount = shopProducts.filter((p) => p.status === 'published').length;
  const shopOrders = useMemo(
    () => orders.filter((o) => o.shopId === currentShop.id),
    [orders, currentShop.id]
  );
  const totalSales = shopOrders.reduce((s, o) => s + o.totalAmount, 0);

  const openCreateModal = () => {
    setEditingId(null);
    setFormError(null);
    setFormState({
      name: '',
      brand: '',
      subtitle: '',
      category: 'Eyeglasses',
      audience: 'Unisex',
      shape: 'Wayfarer',
      material: 'Acetate',
      colorName: 'Matte Black',
      colorHex: '#1E293B',
      frameSizeMm: 50,
      sku: `LL-${Math.floor(1000 + Math.random() * 8999)}`,
      price: 2499,
      mrp: 3299,
      stock: 12,
      status: 'published',
    });
    setModalOpen(true);
  };

  const openEditModal = (prod: Product) => {
    const v = prod.variants[0];
    setEditingId(prod.id);
    setFormError(null);
    setFormState({
      name: prod.name,
      brand: prod.brand,
      subtitle: prod.subtitle,
      category: prod.category,
      audience: prod.audience,
      shape: prod.shape,
      material: prod.material,
      colorName: v.colorName,
      colorHex: v.colorHex,
      frameSizeMm: v.frameSizeMm,
      sku: v.sku,
      price: v.price,
      mrp: v.mrp,
      stock: v.stock,
      status: prod.status === 'published' ? 'published' : 'draft',
    });
    setModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = editingId ? shopProducts.find((p) => p.id === editingId) : undefined;
    const styleMap: Record<FrameShape, Product['frameStyleKey']> = {
      Wayfarer: 'wayfarer',
      Round: 'round',
      Aviator: 'aviator',
      'Cat-Eye': 'cateye',
      Rectangle: 'rectangle',
      Rimless: 'rimless',
    };

    const payload: Product = {
      id: existing?.id ?? `prod-${Date.now()}`,
      shopId: currentShop.id,
      name: formState.name,
      brand: formState.brand,
      subtitle: formState.subtitle || `${formState.shape} ${formState.material} Frame`,
      category: formState.category,
      audience: formState.audience,
      shape: formState.shape,
      material: formState.material,
      lensCompatibility: ['Single Vision', 'Blue-Cut', 'Progressive'],
      warrantyText: '1 Year Shop Warranty',
      returnPolicyText: '7-Day Easy Exchange',
      deliveryEstimate: '2–4 business days',
      rating: existing?.rating ?? 4.7,
      reviewCount: existing?.reviewCount ?? 1,
      badge: existing?.badge ?? 'New',
      isSponsored: currentShop.hasFeaturedAddon,
      status: formState.status,
      frameStyleKey: formState.category === 'Contact Lens' ? 'contact' : styleMap[formState.shape],
      views: existing?.views ?? 0,
      createdAt: existing?.createdAt ?? new Date().toISOString().slice(0, 10),
      variants: [
        {
          id: existing?.variants[0]?.id ?? `var-${Date.now()}`,
          sku: formState.sku,
          colorName: formState.colorName,
          colorHex: formState.colorHex,
          frameSizeMm: formState.frameSizeMm,
          bridgeMm: 19,
          templeMm: 142,
          price: Number(formState.price),
          mrp: Number(formState.mrp),
          stock: Number(formState.stock),
        },
        ...(existing?.variants.slice(1) ?? []),
      ],
    };

    const res = upsertSellerProduct(payload);
    if (!res.ok) {
      setFormError(res.error ?? 'Could not save listing');
      return;
    }
    setModalOpen(false);
  };

  const handleStatusToggle = (prod: Product, next: 'published' | 'archived') => {
    const res = toggleProductStatus(prod.id, next);
    if (!res.ok && res.error) showToast(res.error);
  };

  const nextOrderAction = (status: OrderStatus): { label: string; next: OrderStatus } | null => {
    if (status === 'pending') return { label: 'Confirm Order', next: 'confirmed' };
    if (status === 'confirmed') return { label: 'Mark Processing', next: 'processing' };
    if (status === 'processing') return { label: 'Mark Shipped', next: 'shipped' };
    if (status === 'shipped') return { label: 'Mark Delivered', next: 'delivered' };
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Shop Header */}
      <div className="rounded-3xl hero-gradient text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-card">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-bold">
              <BadgeCheck className="w-3.5 h-3.5" />
              {currentShop.verificationStatus === 'verified' ? 'Verified Optical Shop' : 'Verification Pending'}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold">
              {activePlan.name} ({formatINR(activePlan.monthlyPrice)}/mo)
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-2.5">
            <Store className="w-7 h-7 text-accent-500" />
            {currentShop.name}
          </h1>
          <p className="text-sm text-slate-300">
            {currentShop.area}, {currentShop.city} • GSTIN: {currentShop.gstNumber}
          </p>
        </div>

        {/* Active Listing Quota Meter */}
        <div className="rounded-2xl bg-white/10 border border-white/15 p-4 min-w-[260px]">
          <div className="flex justify-between text-xs font-semibold text-slate-200 mb-1.5">
            <span>Active Published Listings</span>
            <span className="text-accent-500">
              {publishedCount} / {activePlan.activeProductLimit}
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full bg-accent-500 rounded-full transition-all"
              style={{
                width: `${Math.min(100, (publishedCount / activePlan.activeProductLimit) * 100)}%`,
              }}
            />
          </div>
          <p className="text-[11px] text-slate-300 mt-1.5">
            Draft &amp; archived frames do not consume plan slots.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'overview', label: 'Overview & Analytics', icon: BarChart3 },
            { key: 'products', label: `Products (${shopProducts.length})`, icon: Eye },
            { key: 'orders', label: `Orders (${shopOrders.length})`, icon: Package },
            { key: 'subscription', label: 'Subscription & Profile', icon: CreditCard },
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

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent-500 hover:bg-accent-600 text-brand-950 font-bold text-sm shadow-sm"
        >
          <Plus className="w-4 h-4" /> Add New Product
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { label: 'Active Listings', value: `${publishedCount} / ${activePlan.activeProductLimit}` },
              { label: 'Product Views', value: currentShop.totalViews.toLocaleString('en-IN') },
              { label: 'Customer Enquiries', value: currentShop.totalEnquiries.toString() },
              { label: 'Shop Orders', value: shopOrders.length.toString() },
              { label: 'Gross Sales', value: formatINR(totalSales) },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-card">
                <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                <p className="text-2xl font-extrabold text-slate-900 mt-1">{kpi.value}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-card">
            <h2 className="font-bold text-slate-900 mb-4">Top Performing Listings</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-xs text-slate-500">
                    <th className="pb-2">Product</th>
                    <th className="pb-2">Status</th>
                    <th className="pb-2">Views</th>
                    <th className="pb-2">Starting Price</th>
                    <th className="pb-2">Total Stock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {shopProducts.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 font-semibold text-slate-900">{p.name}</td>
                      <td className="py-3 capitalize">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3 text-slate-600">{p.views.toLocaleString('en-IN')}</td>
                      <td className="py-3 font-bold text-slate-900">{formatINR(p.variants[0].price)}</td>
                      <td className="py-3 text-slate-600">
                        {p.variants.reduce((sum, v) => sum + v.stock, 0)} units
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Products CRUD Tab */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {shopProducts.map((prod) => {
            const v = prod.variants[0];
            const totalStock = prod.variants.reduce((sum, item) => sum + item.stock, 0);
            return (
              <div
                key={prod.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                        prod.status === 'published'
                          ? 'bg-emerald-50 text-emerald-700'
                          : prod.status === 'archived'
                          ? 'bg-slate-100 text-slate-600'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {prod.status}
                    </span>
                    <span className="text-xs text-slate-500">{prod.variants.length} variant(s)</span>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3 mb-3">
                    <EyewearIllustration
                      styleKey={prod.frameStyleKey}
                      colorHex={v.colorHex}
                      isSunglass={prod.category === 'Sunglasses'}
                      className="w-full h-20"
                    />
                  </div>

                  <h3 className="font-bold text-slate-900">{prod.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {prod.brand} • {prod.shape} • {prod.material}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="font-extrabold text-slate-900">{formatINR(v.price)}</span>
                    <span className="text-xs font-medium text-slate-600">Stock: {totalStock}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(prod)}
                    className="flex-1 rounded-xl border border-slate-200 hover:bg-slate-50 py-2 text-xs font-semibold text-slate-700"
                  >
                    Edit Details
                  </button>
                  {prod.status === 'published' ? (
                    <button
                      type="button"
                      onClick={() => handleStatusToggle(prod, 'archived')}
                      className="inline-flex items-center gap-1 rounded-xl bg-slate-100 hover:bg-slate-200 px-3 py-2 text-xs font-semibold text-slate-700"
                    >
                      <Archive className="w-3.5 h-3.5" /> Archive
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleStatusToggle(prod, 'published')}
                      className="inline-flex items-center gap-1 rounded-xl bg-brand-600 hover:bg-brand-700 px-3 py-2 text-xs font-semibold text-white"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Publish
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Seller Orders Tab */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {shopOrders.map((ord) => {
            const action = nextOrderAction(ord.status);
            return (
              <div
                key={ord.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900">{ord.orderNumber}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 text-brand-700 capitalize">
                      {ord.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Customer: {ord.customerName} • {ord.items.map((i) => `${i.productName} (${i.sku})`).join(', ')}
                  </p>
                  <p className="text-sm font-bold text-slate-900 mt-1">{formatINR(ord.totalAmount)}</p>
                </div>

                {action && (
                  <button
                    type="button"
                    onClick={() => updateOrderStatus(ord.id, action.next)}
                    className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shrink-0"
                  >
                    {action.label}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Subscription & Billing Tab */}
      {activeTab === 'subscription' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">{activePlan.name}</h2>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold capitalize">
                {currentShop.subscriptionStatus}
              </span>
            </div>
            <p className="text-3xl font-extrabold text-brand-700">
              {formatINR(activePlan.monthlyPrice)}
              <span className="text-sm font-normal text-slate-500"> / month</span>
            </p>
            <ul className="space-y-2 text-sm text-slate-600">
              {activePlan.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
              Next renewal date: <strong className="text-slate-800">{currentShop.renewalDate}</strong>
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-600" />
                <h2 className="text-lg font-bold text-slate-900">Featured Visibility Add-on</h2>
              </div>
              <span className="font-extrabold text-brand-700">
                +{formatINR(activePlan.featuredAddonPrice)}/mo
              </span>
            </div>
            <p className="text-sm text-slate-600">
              Boost your optical shop and eligible frames in discovery feeds. Per marketplace trust
              guidelines, promoted items are clearly labelled as <strong>Sponsored</strong>.
            </p>

            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 border border-slate-200">
              <div>
                <p className="font-bold text-sm text-slate-900">
                  {currentShop.hasFeaturedAddon ? 'Featured Add-on Active' : 'Featured Add-on Inactive'}
                </p>
                <p className="text-xs text-slate-500">
                  Total monthly bill:{' '}
                  {formatINR(
                    activePlan.monthlyPrice +
                      (currentShop.hasFeaturedAddon ? activePlan.featuredAddonPrice : 0)
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleShopFeaturedAddon(currentShop.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  currentShop.hasFeaturedAddon
                    ? 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                    : 'bg-brand-600 text-white hover:bg-brand-700'
                }`}
              >
                {currentShop.hasFeaturedAddon ? 'Disable Add-on' : 'Enable Add-on'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create/Edit Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-float">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-slate-900">
                {editingId ? 'Edit Eyewear Listing' : 'Create Eyewear Listing'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleSaveProduct} className="space-y-3 text-sm">
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Product Name *"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2"
                />
                <input
                  required
                  placeholder="Brand *"
                  value={formState.brand}
                  onChange={(e) => setFormState({ ...formState, brand: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <input
                placeholder="Short subtitle (e.g. Classic Acetate Wayfarer)"
                value={formState.subtitle}
                onChange={(e) => setFormState({ ...formState, subtitle: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <select
                  value={formState.category}
                  onChange={(e) =>
                    setFormState({ ...formState, category: e.target.value as FrameCategory })
                  }
                  className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs"
                >
                  {['Eyeglasses', 'Sunglasses', 'Blue Light', 'Contact Lens'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <select
                  value={formState.audience}
                  onChange={(e) =>
                    setFormState({ ...formState, audience: e.target.value as GenderAudience })
                  }
                  className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs"
                >
                  {['Unisex', 'Men', 'Women', 'Kids'].map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
                <select
                  value={formState.shape}
                  onChange={(e) =>
                    setFormState({ ...formState, shape: e.target.value as FrameShape })
                  }
                  className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs"
                >
                  {['Wayfarer', 'Round', 'Rectangle', 'Aviator', 'Cat-Eye', 'Rimless'].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <select
                  value={formState.material}
                  onChange={(e) =>
                    setFormState({ ...formState, material: e.target.value as FrameMaterial })
                  }
                  className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs"
                >
                  {['Acetate', 'Titanium', 'TR90', 'Stainless Steel', 'Polycarbonate'].map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <input
                  required
                  placeholder="Variant SKU"
                  value={formState.sku}
                  onChange={(e) => setFormState({ ...formState, sku: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  required
                  placeholder="Colour Name"
                  value={formState.colorName}
                  onChange={(e) => setFormState({ ...formState, colorName: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <select
                  value={formState.frameSizeMm}
                  onChange={(e) =>
                    setFormState({ ...formState, frameSizeMm: Number(e.target.value) as 48 | 50 | 52 | 54 })
                  }
                  className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs"
                >
                  {[48, 50, 52, 54].map((sz) => (
                    <option key={sz} value={sz}>{sz} mm</option>
                  ))}
                </select>
                <input
                  type="color"
                  value={formState.colorHex}
                  onChange={(e) => setFormState({ ...formState, colorHex: e.target.value })}
                  className="w-full h-9 rounded-xl border border-slate-200 p-1"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">Selling Price (₹)</label>
                  <input
                    type="number"
                    min={100}
                    required
                    value={formState.price}
                    onChange={(e) => setFormState({ ...formState, price: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">MRP (₹)</label>
                  <input
                    type="number"
                    min={100}
                    required
                    value={formState.mrp}
                    onChange={(e) => setFormState({ ...formState, mrp: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">Stock Qty</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={formState.stock}
                    onChange={(e) => setFormState({ ...formState, stock: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <select
                  value={formState.status}
                  onChange={(e) =>
                    setFormState({ ...formState, status: e.target.value as 'published' | 'draft' })
                  }
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
                >
                  <option value="published">Publish Immediately</option>
                  <option value="draft">Save as Draft</option>
                </select>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm"
                >
                  Save Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
