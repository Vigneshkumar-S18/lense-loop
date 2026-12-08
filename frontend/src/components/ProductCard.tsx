import React from 'react';
import { Heart, ShoppingCart, Star, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppState } from '../app/AppStateContext';
import { Product } from '../types/domain';
import { discountPercent, formatINR } from '../utils/format';
import { EyewearIllustration } from './EyewearVisuals';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { shops, wishlistIds, toggleWishlist, addToCart } = useAppState();
  const primaryVariant = product.variants[0];
  const shop = shops.find((s) => s.id === product.shopId);
  const isSaved = wishlistIds.includes(product.id);
  const discount = discountPercent(primaryVariant.price, primaryVariant.mrp);

  return (
    <div className="group relative flex flex-col rounded-2xl bg-white border border-slate-200/80 shadow-card hover:shadow-float hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
      {/* Top badges */}
      <div className="flex items-center justify-between px-3.5 pt-3.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          {product.badge && (
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                product.badge === 'Bestseller'
                  ? 'bg-accent-500 text-white'
                  : product.badge === 'New'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-brand-600 text-white'
              }`}
            >
              {product.badge}
            </span>
          )}
          {product.isSponsored && (
            <span
              className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200"
              title="Promoted by optical shop"
            >
              Sponsored
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
          className="p-1.5 rounded-full hover:bg-slate-100 transition-colors"
        >
          <Heart
            className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`}
          />
        </button>
      </div>

      {/* Eyewear Preview */}
      <Link to={`/product/${product.id}`} className="px-4 py-3 flex items-center justify-center">
        <div className="w-full rounded-xl bg-slate-50/80 py-3 px-2 group-hover:bg-brand-50/60 transition-colors">
          <EyewearIllustration
            styleKey={product.frameStyleKey}
            colorHex={primaryVariant.colorHex}
            isSunglass={product.category === 'Sunglasses'}
            className="w-full h-24"
          />
        </div>
      </Link>

      {/* Details */}
      <div className="px-4 pb-4 flex flex-col flex-1">
        <Link to={`/product/${product.id}`} className="hover:text-brand-600 transition-colors">
          <h3 className="font-bold text-slate-900 text-sm sm:text-[15px] line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
          {product.shape} • {product.material} • {primaryVariant.frameSizeMm}mm
        </p>

        {/* Price + Rating */}
        <div className="mt-2.5 flex items-baseline gap-2">
          <span className="text-base sm:text-lg font-extrabold text-slate-900">
            {formatINR(primaryVariant.price)}
          </span>
          {discount > 0 && (
            <>
              <span className="text-xs text-slate-400 line-through">
                {formatINR(primaryVariant.mrp)}
              </span>
              <span className="text-[11px] font-semibold text-emerald-600">{discount}% off</span>
            </>
          )}
        </div>

        <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 font-medium text-slate-700">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
            <span className="text-slate-400">({product.reviewCount})</span>
          </span>
          {shop && (
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 truncate max-w-[120px]">
              <Store className="w-3 h-3 text-brand-600 shrink-0" />
              {shop.name}
            </span>
          )}
        </div>

        {/* Color swatches preview */}
        <div className="mt-2.5 flex items-center gap-1.5">
          {product.variants.map((v) => (
            <span
              key={v.id}
              title={v.colorName}
              className="w-3.5 h-3.5 rounded-full border border-slate-300"
              style={{ backgroundColor: v.colorHex }}
            />
          ))}
          <span className="text-[11px] text-slate-400 ml-1">
            {product.variants.length} {product.variants.length === 1 ? 'option' : 'options'}
          </span>
        </div>

        {/* Add to cart */}
        <button
          type="button"
          onClick={() => addToCart(product.id, primaryVariant.id, product.shopId, 1)}
          disabled={primaryVariant.stock === 0}
          className="mt-3.5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 hover:bg-brand-600 disabled:bg-slate-300 text-white text-xs sm:text-sm font-semibold py-2.5 px-3 transition-colors"
        >
          <ShoppingCart className="w-4 h-4" />
          {primaryVariant.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};
