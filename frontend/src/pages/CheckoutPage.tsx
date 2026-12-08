import React, { useState } from 'react';
import { CheckCircle2, CreditCard, MapPin, Plus, ShieldCheck, Store } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppState } from '../app/AppStateContext';
import { Order } from '../types/domain';
import { formatINR } from '../utils/format';

export const CheckoutPage: React.FC = () => {
  const { cart, products, shops, addresses, addAddress, placeOrdersFromCart } = useAppState();
  const navigate = useNavigate();

  const [selectedAddressId, setSelectedAddressId] = useState(addresses[0]?.id ?? '');
  const [paymentMethod, setPaymentMethod] = useState<Order['paymentMethod']>('UPI');
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: 'Home',
    recipientName: '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [confirmedOrders, setConfirmedOrders] = useState<Order[] | null>(null);

  const enriched = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      const shop = shops.find((s) => s.id === item.shopId);
      if (!product || !variant || !shop) return null;
      return { item, product, variant, shop };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = enriched.reduce((sum, e) => sum + e.variant.price * e.item.quantity, 0);
  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) ?? addresses[0];

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.recipientName || !newAddr.line1 || !newAddr.pincode) return;
    addAddress({ ...newAddr, isDefault: false });
    setShowNewAddress(false);
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress || enriched.length === 0) return;
    const created = placeOrdersFromCart(selectedAddress, paymentMethod);
    setConfirmedOrders(created);
  };

  if (confirmedOrders) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center shadow-card">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-4">
            Order Placed &amp; Payment Verified!
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Created {confirmedOrders.length} seller-grouped fulfilment order(s) with immutable price snapshots.
          </p>

          <div className="mt-6 space-y-3 text-left">
            {confirmedOrders.map((ord) => (
              <div key={ord.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-sm">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{ord.orderNumber}</span>
                  <span>{formatINR(ord.totalAmount)}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Shop: {ord.shopName} • Status: {ord.status} • Paid via {ord.paymentMethod}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/orders"
              className="px-6 py-2.5 rounded-xl bg-brand-700 text-white font-semibold text-sm"
            >
              Track My Orders
            </Link>
            <Link
              to="/shop"
              className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (enriched.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-slate-900">No items in cart for checkout</h1>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="mt-4 px-5 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-semibold"
        >
          Browse Eyewear
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">Checkout</h1>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Delivery Address */}
          <section className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-600" /> Delivery Address
              </h2>
              <button
                type="button"
                onClick={() => setShowNewAddress(!showNewAddress)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline"
              >
                <Plus className="w-4 h-4" /> Add Address
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {addresses.map((addr) => (
                <label
                  key={addr.id}
                  className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                    selectedAddress?.id === addr.id
                      ? 'border-brand-600 bg-brand-50/50 ring-2 ring-brand-500/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-brand-700">{addr.label}</span>
                    <input
                      type="radio"
                      name="address"
                      checked={selectedAddress?.id === addr.id}
                      onChange={() => setSelectedAddressId(addr.id)}
                      className="accent-brand-600"
                    />
                  </div>
                  <p className="font-bold text-slate-900 text-sm mt-1">{addr.recipientName}</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {addr.line1}, {addr.city}, {addr.state} — {addr.pincode}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{addr.phone}</p>
                </label>
              ))}
            </div>

            {showNewAddress && (
              <form onSubmit={handleSaveAddress} className="mt-4 pt-4 border-t border-slate-100 grid sm:grid-cols-2 gap-3 text-sm">
                <input
                  placeholder="Label (Home / Office)"
                  value={newAddr.label}
                  onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2"
                />
                <input
                  placeholder="Recipient Full Name *"
                  required
                  value={newAddr.recipientName}
                  onChange={(e) => setNewAddr({ ...newAddr, recipientName: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2"
                />
                <input
                  placeholder="Phone (+91 ...)"
                  value={newAddr.phone}
                  onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2"
                />
                <input
                  placeholder="Pincode *"
                  required
                  value={newAddr.pincode}
                  onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2"
                />
                <input
                  placeholder="Address Line *"
                  required
                  value={newAddr.line1}
                  onChange={(e) => setNewAddr({ ...newAddr, line1: e.target.value })}
                  className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2"
                />
                <input
                  placeholder="City"
                  value={newAddr.city}
                  onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2"
                />
                <input
                  placeholder="State"
                  value={newAddr.state}
                  onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 rounded-xl bg-brand-600 text-white font-semibold py-2.5"
                >
                  Save Address
                </button>
              </form>
            )}
          </section>

          {/* Payment Method */}
          <section className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-card">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-brand-600" /> Payment Method
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {(['UPI', 'Card', 'NetBanking'] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`rounded-xl border py-3 px-4 text-sm font-bold transition-all ${
                    paymentMethod === method
                      ? 'border-brand-600 bg-brand-50 text-brand-800'
                      : 'border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              In production, payments are confirmed exclusively via server-verified Razorpay/Cashfree webhooks.
            </p>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-4 rounded-2xl bg-white border border-slate-200/80 p-6 shadow-card space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900">Checkout Summary</h2>
          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {enriched.map(({ item, product, variant, shop }) => (
              <div key={item.id} className="text-xs border-b border-slate-100 pb-2.5">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>
                    {product.name} × {item.quantity}
                  </span>
                  <span>{formatINR(variant.price * item.quantity)}</span>
                </div>
                <p className="text-slate-500 flex items-center gap-1 mt-0.5">
                  <Store className="w-3 h-3 text-brand-600" /> {shop.name} • {variant.colorName}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 pt-3 flex justify-between text-base font-extrabold text-slate-900">
            <span>Total</span>
            <span>{formatINR(subtotal)}</span>
          </div>

          <button
            type="button"
            onClick={handlePlaceOrder}
            className="w-full rounded-xl bg-accent-500 hover:bg-accent-600 text-brand-950 font-extrabold py-3.5 text-sm shadow-md transition-colors"
          >
            Pay {formatINR(subtotal)} &amp; Confirm Order
          </button>
        </aside>
      </div>
    </div>
  );
};
