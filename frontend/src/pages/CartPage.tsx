import React from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Store, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppState } from '../app/AppStateContext';
import { EyewearIllustration } from '../components/EyewearVisuals';
import { formatINR } from '../utils/format';

export const CartPage: React.FC = () => {
  const { cart, products, shops, updateCartQty, removeFromCart } = useAppState();
  const navigate = useNavigate();

  const enriched = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      const shop = shops.find((s) => s.id === item.shopId);
      if (!product || !variant || !shop) return null;
      return { item, product, variant, shop };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  // Group by seller per Blueprint §10 multi-shop fulfilment rule
  const groupedByShop = enriched.reduce<Record<string, typeof enriched>>((acc, entry) => {
    acc[entry.shop.id] = acc[entry.shop.id] ?? [];
    acc[entry.shop.id].push(entry);
    return acc;
  }, {});

  const subtotal = enriched.reduce((sum, e) => sum + e.variant.price * e.item.quantity, 0);

  if (enriched.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Your Cart is Empty</h1>
        <p className="text-sm text-slate-500 mt-1">
          Discover eyeglasses, sunglasses, and lenses from verified local optical shops.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-700 text-white font-semibold text-sm"
        >
          Browse Eyewear <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">Shopping Cart</h1>
      <p className="text-sm text-slate-500 mb-6">
        Items are grouped by independent optical shop for clear seller-level fulfilment.
      </p>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          {Object.entries(groupedByShop).map(([shopId, entries]) => {
            const shop = entries[0].shop;
            const shopSubtotal = entries.reduce(
              (s, e) => s + e.variant.price * e.item.quantity,
              0
            );
            return (
              <div
                key={shopId}
                className="rounded-2xl bg-white border border-slate-200/80 shadow-card overflow-hidden"
              >
                <div className="bg-slate-50 border-b border-slate-200/80 px-5 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    <Store className="w-4 h-4 text-brand-600" />
                    <span>Fulfilled by {shop.name}</span>
                    <span className="text-xs font-normal text-slate-500">({shop.city})</span>
                  </div>
                  <span className="text-xs font-semibold text-brand-700">
                    Group total: {formatINR(shopSubtotal)}
                  </span>
                </div>

                <div className="divide-y divide-slate-100">
                  {entries.map(({ item, product, variant }) => (
                    <div key={item.id} className="p-5 flex flex-col sm:flex-row items-center gap-4">
                      <Link
                        to={`/product/${product.id}`}
                        className="w-28 h-20 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 p-2"
                      >
                        <EyewearIllustration
                          styleKey={product.frameStyleKey}
                          colorHex={variant.colorHex}
                          isSunglass={product.category === 'Sunglasses'}
                          className="w-full h-16"
                        />
                      </Link>

                      <div className="flex-1 text-center sm:text-left">
                        <Link
                          to={`/product/${product.id}`}
                          className="font-bold text-slate-900 hover:text-brand-700"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {variant.colorName} • {variant.frameSizeMm}mm • SKU: {variant.sku}
                        </p>
                        <p className="text-sm font-extrabold text-slate-900 mt-1.5">
                          {formatINR(variant.price)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, -1)}
                            className="p-2 hover:text-brand-700"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-sm font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, 1)}
                            className="p-2 hover:text-brand-700"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4 rounded-2xl bg-white border border-slate-200/80 p-6 shadow-card space-y-4 sticky top-28">
          <h2 className="text-lg font-extrabold text-slate-900">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Seller Fulfilment Groups</span>
              <span className="font-semibold text-slate-900">{Object.keys(groupedByShop).length}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Items Subtotal</span>
              <span className="font-semibold text-slate-900">{formatINR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Delivery Fee</span>
              <span className="font-semibold text-emerald-600">Free</span>
            </div>
            <div className="border-t border-slate-100 pt-3 flex justify-between text-base font-extrabold text-slate-900">
              <span>Total Payable</span>
              <span>{formatINR(subtotal)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 hover:bg-accent-600 text-brand-950 font-extrabold py-3.5 text-sm shadow-md transition-colors"
          >
            Proceed to Checkout <ArrowRight className="w-4 h-4" />
          </button>
        </aside>
      </div>
    </div>
  );
};
