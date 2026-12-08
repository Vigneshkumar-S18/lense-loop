import React, { useState } from 'react';
import { ArrowRight, BadgeCheck, MapPin, Phone, Search, Star, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppState } from '../app/AppStateContext';

export const ShopsDirectoryPage: React.FC = () => {
  const { shops, publicProducts } = useAppState();
  const [cityFilter, setCityFilter] = useState('All');
  const [search, setSearch] = useState('');

  const verifiedShops = shops.filter(
    (s) => s.verificationStatus === 'verified' && s.subscriptionStatus === 'active'
  );
  const cities = ['All', ...Array.from(new Set(verifiedShops.map((s) => s.city)))];

  const filtered = verifiedShops.filter((s) => {
    if (cityFilter !== 'All' && s.city !== cityFilter) return false;
    if (
      search.trim() &&
      !s.name.toLowerCase().includes(search.toLowerCase()) &&
      !s.area.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Verified Optical Shops
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Independent optical retailers verified for GST, authentic inventory, and fulfilment reliability.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search shop or locality..."
              className="rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm"
            />
          </div>
          <div className="flex gap-1.5">
            {cities.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCityFilter(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                  cityFilter === c
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((shop) => {
          const listingCount = publicProducts.filter((p) => p.shopId === shop.id).length;
          return (
            <div
              key={shop.id}
              className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-700 flex items-center justify-center">
                    <Store className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {shop.hasFeaturedAddon && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-100 text-brand-700">
                        Featured Shop
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700">
                      <BadgeCheck className="w-3.5 h-3.5" /> Verified
                    </span>
                  </div>
                </div>

                <h2 className="mt-4 text-lg font-extrabold text-slate-900">{shop.name}</h2>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                  {shop.area}, {shop.city} — {shop.pincode}
                </p>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  {shop.phone}
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 font-bold text-slate-800">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {shop.rating} ({shop.reviewCount})
                  </span>
                  <span className="font-semibold text-brand-700">{listingCount} active frames</span>
                </div>
              </div>

              <Link
                to={`/shop?shopId=${shop.id}`}
                className="mt-5 inline-flex items-center justify-center gap-2 w-full rounded-xl bg-brand-700 hover:bg-brand-600 text-white text-sm font-semibold py-2.5 transition-colors"
              >
                View Shop Catalogue <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};
