import React from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Eye,
  Glasses,
  MapPin,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Sun,
  Tag,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppState } from '../app/AppStateContext';
import { EyewearIllustration } from '../components/EyewearVisuals';
import { ProductCard } from '../components/ProductCard';

export const HomePage: React.FC = () => {
  const { publicProducts, shops } = useAppState();

  const trending = publicProducts.slice(0, 4);
  const valuePicks = publicProducts.filter((p) => p.variants[0].price <= 3500).slice(0, 4);
  const verifiedShops = shops.filter(
    (s) => s.verificationStatus === 'verified' && s.subscriptionStatus === 'active'
  );

  const categories = [
    { label: 'Men', to: '/shop?audience=Men', icon: Glasses, tint: 'text-brand-600 bg-brand-50' },
    { label: 'Women', to: '/shop?audience=Women', icon: Glasses, tint: 'text-rose-600 bg-rose-50' },
    { label: 'Kids', to: '/shop?audience=Kids', icon: Glasses, tint: 'text-sky-600 bg-sky-50' },
    { label: 'Sunglasses', to: '/shop?category=Sunglasses', icon: Sun, tint: 'text-slate-800 bg-slate-100' },
    { label: 'Blue Light', to: '/shop?category=Blue+Light', icon: ShieldCheck, tint: 'text-blue-600 bg-blue-50' },
    { label: 'Contact Lens', to: '/shop?category=Contact+Lens', icon: Eye, tint: 'text-indigo-600 bg-indigo-50' },
    { label: 'Value Picks', to: '/shop?maxPrice=2500', icon: Tag, tint: 'text-emerald-600 bg-emerald-50' },
    { label: 'Local Shops', to: '/shops', icon: Store, tint: 'text-amber-600 bg-amber-50' },
  ];

  return (
    <div>
      {/* Hero Banner matching webmodel.png */}
      <section className="hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-16 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-wider uppercase text-amber-300">
              The Eyewear Marketplace • India
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
              Buy, Compare &amp; Discover{' '}
              <span className="text-accent-500">Quality Eyewear</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
              Explore new spectacles, sunglasses, and contact lenses directly from verified independent
              optical shops — transparent pricing, clear fit specs, and zero guesswork.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-500 hover:bg-accent-600 text-brand-950 font-bold text-sm sm:text-base shadow-lg transition-colors"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/auth?role=shop_owner"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base transition-colors"
              >
                <Store className="w-4 h-4 text-accent-500" />
                List Your Optical Shop
              </Link>
            </div>
          </div>

          {/* Right Hero Visual + Floating Comparison Card */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="w-full max-w-md rounded-3xl bg-white/10 border border-white/15 backdrop-blur-md p-6 sm:p-8 shadow-float">
              <EyewearIllustration
                styleKey="wayfarer"
                colorHex="#F8FAFC"
                className="w-full h-36 sm:h-44 drop-shadow-2xl"
              />
              <div className="mt-4 flex items-center justify-between text-xs text-slate-200 border-t border-white/15 pt-3">
                <span>Ray-Ban RB5154 • Matte Black</span>
                <span className="font-bold text-accent-500 text-sm">₹7,490</span>
              </div>
            </div>

            <div className="hidden sm:block absolute -bottom-4 -right-2 bg-white text-slate-900 rounded-2xl p-3.5 shadow-float border border-slate-100 max-w-[210px]">
              <div className="flex items-center gap-1.5 text-brand-700 font-bold text-xs">
                <Sparkles className="w-4 h-4 text-brand-600" />
                <span>Independent Shops</span>
              </div>
              <p className="text-[11px] text-slate-600 mt-1">
                Compare prices across verified local opticians &amp; save up to{' '}
                <strong className="text-brand-700 text-sm">40%</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Item Trust Strip overlapping hero edge */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-card border border-slate-200/80 px-4 py-3.5 grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm font-medium text-slate-700">
          {[
            { icon: ShieldCheck, text: 'Verified Products' },
            { icon: Store, text: 'Trusted Optical Shops' },
            { icon: Eye, text: 'Prescription Support' },
            { icon: Scale, text: 'Transparent Price Comparison' },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center justify-center gap-2 py-1">
              <Icon className="w-4 h-4 text-brand-600 shrink-0" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Category Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-10">
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {categories.map(({ label, to, icon: Icon, tint }) => (
            <Link
              key={label}
              to={to}
              className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white border border-slate-200/80 hover:border-brand-500 hover:shadow-card transition-all text-center group"
            >
              <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${tint}`}>
                <Icon className="w-5 h-5" />
              </span>
              <span className="text-xs font-semibold text-slate-700 group-hover:text-brand-700">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Frames */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded-full bg-accent-500" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Trending Frames</h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-800"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Value Picks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-14">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded-full bg-emerald-500" />
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Value Picks Under ₹3,500
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Affordable daily frames &amp; computer glasses from local opticians
              </p>
            </div>
          </div>
          <Link
            to="/shop?maxPrice=3500"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-800"
          >
            Explore Deals <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {valuePicks.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Featured Verified Optical Shops */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-14">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded-full bg-brand-600" />
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Verified Optical Shops
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Independent optical retailers verified by LensLoop
              </p>
            </div>
          </div>
          <Link
            to="/shops"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-800"
          >
            All Shops <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {verifiedShops.map((shop) => (
            <div
              key={shop.id}
              className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-slate-900 text-base">{shop.name}</h3>
                      <BadgeCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    </div>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-600" />
                      {shop.area}, {shop.city} — {shop.pincode}
                    </p>
                  </div>
                  {shop.hasFeaturedAddon && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-brand-50 text-brand-700 border border-brand-100">
                      Featured
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {shop.rating} ({shop.reviewCount} reviews)
                  </span>
                  <span className="text-emerald-700 font-medium">GST Verified</span>
                </div>
              </div>

              <Link
                to={`/shop?shopId=${shop.id}`}
                className="mt-4 inline-flex items-center justify-center gap-1.5 w-full rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 font-semibold text-xs py-2.5 transition-colors"
              >
                Browse Shop Catalogue <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
