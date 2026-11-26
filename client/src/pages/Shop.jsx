import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Filter,
  SlidersHorizontal,
  Search,
  X,
  ChevronDown,
  LayoutGrid,
  List,
  RotateCcw
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 12, totalPages: 1 });

  // Filter States
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || 'all');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync state when URL params change
  useEffect(() => {
    const urlCategory = searchParams.get('category') || 'all';
    const urlSearch = searchParams.get('search') || '';
    const urlBrand = searchParams.get('brand') || 'all';
    const urlSort = searchParams.get('sort') || 'newest';

    setSelectedCategory(urlCategory);
    setSearch(urlSearch);
    setSelectedBrand(urlBrand);
    setSort(urlSort);
  }, [searchParams]);

  // Load Categories & Brands once
  useEffect(() => {
    async function loadMeta() {
      try {
        const [catRes, brandRes] = await Promise.all([
          api.getCategories(),
          api.getBrands()
        ]);
        if (catRes.success) setCategories(catRes.categories);
        if (brandRes.success) setBrands(brandRes.brands);
      } catch (err) {
        console.error('Failed to load filter metadata:', err);
      }
    }
    loadMeta();
  }, []);

  // Fetch Products based on current filters
  useEffect(() => {
    async function fetchFiltered() {
      setLoading(true);
      try {
        const params = {
          search: search.trim() || undefined,
          category: selectedCategory !== 'all' ? selectedCategory : undefined,
          brand: selectedBrand !== 'all' ? selectedBrand : undefined,
          minPrice: minPrice || undefined,
          maxPrice: maxPrice || undefined,
          inStock: inStockOnly ? 'true' : undefined,
          sort,
          page: searchParams.get('page') || 1,
          limit: 12
        };

        const res = await api.getProducts(params);
        if (res.success) {
          setProducts(res.products);
          setPagination(res.pagination);
        }
      } catch (err) {
        console.error('Failed to fetch filtered products:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchFiltered();
  }, [selectedCategory, selectedBrand, sort, minPrice, maxPrice, inStockOnly, search, searchParams]);

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    updateQueryParam('category', slug === 'all' ? null : slug);
  };

  const handleBrandChange = (slug) => {
    setSelectedBrand(slug);
    updateQueryParam('brand', slug === 'all' ? null : slug);
  };

  const handleSortChange = (newSort) => {
    setSort(newSort);
    updateQueryParam('sort', newSort);
  };

  const handlePageChange = (newPage) => {
    updateQueryParam('page', newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setInStockOnly(false);
    setSort('newest');
    setSearchParams({});
  };

  const updateQueryParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Product Catalog
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Showing <strong className="text-slate-900">{products.length}</strong> of{' '}
            <strong className="text-slate-900">{pagination.total}</strong> products available
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden px-4 py-2 bg-white border border-slate-200 text-xs font-semibold rounded-xl flex items-center gap-2 shadow-sm"
          >
            <Filter className="w-4 h-4 text-slate-500" /> Filters
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 hidden sm:inline">Sort:</span>
            <select
              value={sort}
              onChange={(e) => handleSortChange(e.target.value)}
              className="bg-white border border-slate-200 text-xs font-semibold text-slate-800 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            >
              <option value="newest">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="hidden sm:flex items-center bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-white text-sky-600 shadow-sm' : 'text-slate-400 hover:text-slate-700'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-white text-sky-600 shadow-sm' : 'text-slate-400 hover:text-slate-700'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-8">
        {/* Left Sidebar Filter (Desktop) */}
        <aside className={`lg:block ${mobileFilterOpen ? 'block' : 'hidden'} space-y-6`}>
          {/* Active Filter Chips */}
          {(selectedCategory !== 'all' || selectedBrand !== 'all' || search || minPrice || maxPrice || inStockOnly) && (
            <div className="p-4 bg-slate-100/80 rounded-2xl space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Active Filters</span>
                <button onClick={resetFilters} className="text-sky-600 hover:underline text-[11px]">
                  Clear All
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedCategory !== 'all' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-200 rounded-full text-[11px] font-semibold text-slate-800">
                    Category: {selectedCategory}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => handleCategoryChange('all')} />
                  </span>
                )}
                {selectedBrand !== 'all' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-200 rounded-full text-[11px] font-semibold text-slate-800">
                    Brand: {selectedBrand}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => handleBrandChange('all')} />
                  </span>
                )}
                {search && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-200 rounded-full text-[11px] font-semibold text-slate-800">
                    Search: "{search}"
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSearch('')} />
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Search Box */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Search Keywords</h3>
            <div className="relative">
              <input
                type="text"
                placeholder="Product name, spec..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Categories Filter */}
          <div className="space-y-2.5 border-t border-slate-200 pt-5">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Categories</h3>
            <div className="space-y-1 text-xs">
              <button
                onClick={() => handleCategoryChange('all')}
                className={`w-full text-left px-3 py-1.5 rounded-xl font-medium transition-colors flex items-center justify-between ${
                  selectedCategory === 'all'
                    ? 'bg-sky-50 text-sky-700 font-bold'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>All Categories</span>
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleCategoryChange(c.slug)}
                  className={`w-full text-left px-3 py-1.5 rounded-xl font-medium transition-colors flex items-center justify-between ${
                    selectedCategory === c.slug
                      ? 'bg-sky-50 text-sky-700 font-bold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>{c.name}</span>
                  {c.product_count !== undefined && (
                    <span className="text-[10px] text-slate-400">({c.product_count})</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Brands Filter */}
          <div className="space-y-2.5 border-t border-slate-200 pt-5">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Brands</h3>
            <div className="space-y-1 text-xs">
              <button
                onClick={() => handleBrandChange('all')}
                className={`w-full text-left px-3 py-1.5 rounded-xl font-medium transition-colors flex items-center justify-between ${
                  selectedBrand === 'all'
                    ? 'bg-sky-50 text-sky-700 font-bold'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>All Brands</span>
              </button>
              {brands.map((b) => (
                <button
                  key={b.id}
                  onClick={() => handleBrandChange(b.slug)}
                  className={`w-full text-left px-3 py-1.5 rounded-xl font-medium transition-colors flex items-center justify-between ${
                    selectedBrand === b.slug
                      ? 'bg-sky-50 text-sky-700 font-bold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>{b.name}</span>
                  {b.product_count !== undefined && (
                    <span className="text-[10px] text-slate-400">({b.product_count})</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-2.5 border-t border-slate-200 pt-5">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Price Range (₹)</h3>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none"
              />
              <span className="text-slate-400 text-xs">-</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => { setMinPrice(''); setMaxPrice('5000'); }}
                className="px-2.5 py-1 bg-slate-100 hover:bg-sky-50 hover:text-sky-700 text-[11px] font-semibold text-slate-600 rounded-lg transition-colors"
              >
                Under ₹5,000
              </button>
              <button
                type="button"
                onClick={() => { setMinPrice('5000'); setMaxPrice('25000'); }}
                className="px-2.5 py-1 bg-slate-100 hover:bg-sky-50 hover:text-sky-700 text-[11px] font-semibold text-slate-600 rounded-lg transition-colors"
              >
                ₹5,000 – ₹25,000
              </button>
              <button
                type="button"
                onClick={() => { setMinPrice('25000'); setMaxPrice(''); }}
                className="px-2.5 py-1 bg-slate-100 hover:bg-sky-50 hover:text-sky-700 text-[11px] font-semibold text-slate-600 rounded-lg transition-colors"
              >
                ₹25,000+
              </button>
            </div>
          </div>

          {/* Stock Filter */}
          <div className="border-t border-slate-200 pt-5">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-800">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              <span>In-Stock Only</span>
            </label>
          </div>
        </aside>

        {/* Right Products Content */}
        <main className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-slate-200 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="p-12 text-center bg-white border border-slate-200 rounded-3xl space-y-3">
              <RotateCcw className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">No matching products found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try adjusting your search keywords, clear category or brand filters, or broaden your price range.
              </p>
              <button
                onClick={resetFilters}
                className="mt-4 px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div
              className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1'
              }`}
            >
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12 pt-6 border-t border-slate-200">
              <button
                disabled={pagination.page <= 1}
                onClick={() => handlePageChange(pagination.page - 1)}
                className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                Previous
              </button>
              {Array.from({ length: pagination.totalPages }).map((_, idx) => {
                const p = idx + 1;
                return (
                  <button
                    key={p}
                    onClick={() => handlePageChange(p)}
                    className={`w-9 h-9 rounded-xl text-xs font-bold transition-colors ${
                      pagination.page === p
                        ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30'
                        : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
              <button
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => handlePageChange(pagination.page + 1)}
                className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
