import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  Heart,
  RefreshCw,
  Ruler,
  ShieldCheck,
  ShoppingCart,
  Star,
  Store,
  Truck,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppState } from '../app/AppStateContext';
import { EyewearIllustration } from '../components/EyewearVisuals';
import { discountPercent, formatINR } from '../utils/format';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, shops, wishlistIds, toggleWishlist, addToCart } = useAppState();

  const product = products.find((p) => p.id === id) ?? products[0];
  const shop = shops.find((s) => s.id === product.shopId);

  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const isSaved = wishlistIds.includes(product.id);
  const discount = discountPercent(selectedVariant.price, selectedVariant.mrp);

  const handleBuyNow = () => {
    addToCart(product.id, selectedVariant.id, product.shopId, 1);
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Link
        to="/shop"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-brand-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Catalogue
      </Link>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-3xl bg-white border border-slate-200/80 p-8 sm:p-12 shadow-card relative">
            <div className="flex items-center justify-between absolute top-5 inset-x-5">
              <div className="flex gap-2">
                {product.badge && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-accent-500 text-white">
                    {product.badge}
                  </span>
                )}
                {product.isSponsored && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
                    Sponsored
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="p-2 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200"
                aria-label="Toggle wishlist"
              >
                <Heart
                  className={`w-5 h-5 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-500'}`}
                />
              </button>
            </div>

            <EyewearIllustration
              styleKey={product.frameStyleKey}
              colorHex={selectedVariant.colorHex}
              isSunglass={product.category === 'Sunglasses'}
              className="w-full h-56 sm:h-72 mt-6"
            />
          </div>

          {/* 3-Badge Authenticity Strip matching phonemodel.png */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: ShieldCheck, title: 'Original Brand', sub: '100% Authentic' },
              { icon: CheckCircle2, title: product.warrantyText, sub: 'Shop-backed' },
              { icon: RefreshCw, title: product.returnPolicyText, sub: 'Hassle-free' },
            ].map(({ icon: Icon, title, sub }) => (
              <div
                key={title}
                className="rounded-2xl bg-white border border-slate-200/80 p-3 text-center shadow-sm"
              >
                <Icon className="w-5 h-5 text-brand-600 mx-auto mb-1" />
                <p className="text-xs font-bold text-slate-800">{title}</p>
                <p className="text-[11px] text-slate-500">{sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Specs & Checkout Actions */}
        <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-card space-y-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                {product.brand} • {product.category}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              {product.name}
            </h1>
            <p className="text-sm text-slate-500 mt-1">{product.subtitle}</p>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 pb-4 border-b border-slate-100">
            <span className="text-3xl font-extrabold text-slate-900">
              {formatINR(selectedVariant.price)}
            </span>
            {discount > 0 && (
              <>
                <span className="text-base text-slate-400 line-through">
                  {formatINR(selectedVariant.mrp)}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                  Save {discount}%
                </span>
              </>
            )}
            <span className="ml-auto text-xs font-semibold text-emerald-700">
              {selectedVariant.stock > 0
                ? `In Stock (${selectedVariant.stock} left)`
                : 'Out of Stock'}
            </span>
          </div>

          {/* Variant Color & Frame Size Selector */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Colour &amp; Variant — <span className="text-brand-700">{selectedVariant.colorName}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all ${
                      v.id === selectedVariant.id
                        ? 'border-brand-600 bg-brand-50 text-brand-800 ring-2 ring-brand-500/20'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-slate-300"
                      style={{ backgroundColor: v.colorHex }}
                    />
                    <span>{v.colorName}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Frame Dimensions */}
            <div>
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Ruler className="w-3.5 h-3.5 text-brand-600" />
                Frame Dimensions (Lens / Bridge / Temple)
              </p>
              <div className="flex flex-wrap gap-2">
                {([48, 50, 52, 54] as const).map((size) => {
                  const matchingVariant = product.variants.find((v) => v.frameSizeMm === size);
                  const active = selectedVariant.frameSizeMm === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={!matchingVariant}
                      onClick={() => matchingVariant && setSelectedVariantId(matchingVariant.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                        active
                          ? 'bg-brand-600 text-white border-brand-600'
                          : matchingVariant
                          ? 'bg-white text-slate-700 border-slate-200 hover:border-brand-400'
                          : 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'
                      }`}
                    >
                      {size} mm
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Selected SKU: <code className="font-mono text-slate-700">{selectedVariant.sku}</code> •
                Bridge {selectedVariant.bridgeMm}mm • Temple {selectedVariant.templeMm}mm
              </p>
            </div>
          </div>

          {/* Product Specifications */}
          <div className="grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-4 text-xs">
            <div>
              <span className="text-slate-500">Frame Shape</span>
              <p className="font-bold text-slate-900 mt-0.5">{product.shape}</p>
            </div>
            <div>
              <span className="text-slate-500">Material</span>
              <p className="font-bold text-slate-900 mt-0.5">{product.material}</p>
            </div>
            <div className="col-span-2">
              <span className="text-slate-500">Lens Compatibility</span>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {product.lensCompatibility.map((lc) => (
                  <span
                    key={lc}
                    className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700 font-medium"
                  >
                    {lc}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Seller & Delivery Box */}
          {shop && (
            <div className="rounded-2xl border border-slate-200 p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-900 text-sm">{shop.name}</span>
                    <BadgeCheck className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-brand-600" />
                    Est. delivery: {product.deliveryEstimate} • {shop.city}
                  </p>
                </div>
              </div>
              <Link
                to={`/shop?shopId=${shop.id}`}
                className="text-xs font-semibold text-brand-600 hover:underline shrink-0"
              >
                Visit Shop
              </Link>
            </div>
          )}

          {/* Action Buttons matching phonemodel.png */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              disabled={selectedVariant.stock === 0}
              onClick={() => addToCart(product.id, selectedVariant.id, product.shopId, 1)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-brand-700 text-brand-700 hover:bg-brand-50 font-bold py-3.5 text-sm transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
            <button
              type="button"
              disabled={selectedVariant.stock === 0}
              onClick={handleBuyNow}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-accent-500 hover:bg-accent-600 text-brand-950 font-extrabold py-3.5 text-sm shadow-md transition-colors"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
