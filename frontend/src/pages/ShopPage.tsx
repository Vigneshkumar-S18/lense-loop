import React, { useMemo, useState } from 'react';
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useAppState } from '../app/AppStateContext';
import { ProductCard } from '../components/ProductCard';
import { FrameCategory, FrameMaterial, FrameShape, GenderAudience } from '../types/domain';

export const ShopPage: React.FC = () => {
  const { publicProducts, shops } = useAppState();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') ?? 'All');
  const [selectedAudience, setSelectedAudience] = useState<string>(searchParams.get('audience') ?? 'All');
  const [selectedShape, setSelectedShape] = useState<string>('All');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(Number(searchParams.get('maxPrice')) || 12000);
  const [sortBy, setSortBy] = useState<'popularity' | 'price_asc' | 'price_desc' | 'rating'>('popularity');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const selectedShopId = searchParams.get('shopId') ?? '';

  const brands = useMemo(() => Array.from(new Set(publicProducts.map((p) => p.brand))), [publicProducts]);
  const colors = useMemo(
    () => Array.from(new Set(publicProducts.flatMap((p) => p.variants.map((v) => v.colorName)))),
    [publicProducts]
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = publicProducts.filter((p) => {
      if (selectedShopId && p.shopId !== selectedShopId) return false;
      if (selectedCategory !== 'All' && p.category !== (selectedCategory as FrameCategory)) return false;
      if (selectedAudience !== 'All' && p.audience !== (selectedAudience as GenderAudience)) return false;
      if (selectedShape !== 'All' && p.shape !== (selectedShape as FrameShape)) return false;
      if (selectedMaterial !== 'All' && p.material !== (selectedMaterial as FrameMaterial)) return false;
      if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;
      if (selectedColor !== 'All' && !p.variants.some((v) => v.colorName === selectedColor)) return false;
      if (p.variants[0].price > maxPrice) return false;
      if (q) {
        const match =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shape.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.variants[0].price - b.variants[0].price;
      if (sortBy === 'price_desc') return b.variants[0].price - a.variants[0].price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isSponsored ? 1 : 0) - (a.isSponsored ? 1 : 0) || b.views - a.views;
    });
  }, [
    publicProducts,
    selectedShopId,
    selectedCategory,
    selectedAudience,
    selectedShape,
    selectedMaterial,
    selectedBrand,
    selectedColor,
    maxPrice,
    query,
    sortBy,
  ]);

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedAudience('All');
    setSelectedShape('All');
    setSelectedMaterial('All');
    setSelectedBrand('All');
    setSelectedColor('All');
    setMaxPrice(12000);
    setSearchParams({});
  };

  const activeShop = shops.find((s) => s.id === selectedShopId);

  const FilterPanel = () => (
    <div className="space-y-5 text-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-900 flex items-center gap-2">
          <Filter className="w-4 h-4 text-brand-600" /> Filters
        </h3>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-semibold text-brand-600 hover:underline"
        >
          Reset All
        </button>
      </div>

      {/* Price Slider */}
      <div>
        <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
          <span>Max Price</span>
          <span className="text-brand-700">₹{maxPrice.toLocaleString('en-IN')}</span>
        </div>
        <input
          type="range"
          min={1000}
          max={12000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-brand-600"
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">Category</label>
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Eyeglasses', 'Sunglasses', 'Blue Light', 'Contact Lens'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                selectedCategory === cat
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Audience */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">Audience</label>
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Men', 'Women', 'Kids', 'Unisex'].map((aud) => (
            <button
              key={aud}
              type="button"
              onClick={() => setSelectedAudience(aud)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                selectedAudience === aud
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'
              }`}
            >
              {aud}
            </button>
          ))}
        </div>
      </div>

      {/* Frame Type / Shape */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">Frame Shape</label>
        <select
          value={selectedShape}
          onChange={(e) => setSelectedShape(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white"
        >
          {['All', 'Wayfarer', 'Round', 'Rectangle', 'Aviator', 'Cat-Eye', 'Rimless'].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Material */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">Material</label>
        <select
          value={selectedMaterial}
          onChange={(e) => setSelectedMaterial(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white"
        >
          {['All', 'Acetate', 'Titanium', 'TR90', 'Stainless Steel', 'Polycarbonate'].map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Brand */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">Brand</label>
        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white"
        >
          <option value="All">All Brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* Color */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">Colour</label>
        <select
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white"
        >
          <option value="All">All Colours</option>
          {colors.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {activeShop ? activeShop.name : 'Eyewear Catalogue'}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Showing {filteredProducts.length} verified listings across independent optical shops
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brand, shape, frame..."
              className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700"
          >
            <option value="popularity">Sort: Popularity</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3 rounded-2xl bg-white border border-slate-200/80 p-5 shadow-card sticky top-28">
          <FilterPanel />
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center">
              <p className="font-bold text-slate-800 text-lg">No matching frames found</p>
              <p className="text-sm text-slate-500 mt-1">
                Try broadening your price range or clearing a few filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-5 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-semibold"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end lg:hidden">
          <div className="w-80 max-w-full bg-white h-full p-5 overflow-y-auto">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterPanel />
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-sm"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
