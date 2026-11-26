import React, { useState, useEffect } from 'react';
import { Plus, Trash2, FolderPlus, Tag } from 'lucide-react';
import api from '../../services/api';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  // New Category State
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catImage, setCatImage] = useState('');

  // New Brand State
  const [brandName, setBrandName] = useState('');
  const [brandLogo, setBrandLogo] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [catRes, brandRes] = await Promise.all([api.getCategories(), api.getBrands()]);
      if (catRes.success) setCategories(catRes.categories);
      if (brandRes.success) setBrands(brandRes.brands);
    } catch (err) {
      console.error('Failed to load categories/brands:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!catName.trim()) return;
    try {
      const res = await api.createCategory({
        name: catName.trim(),
        description: catDesc,
        image: catImage || 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600'
      });
      if (res.success) {
        setCatName('');
        setCatDesc('');
        setCatImage('');
        loadData();
      }
    } catch (err) {
      alert(err.message || 'Failed to add category');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      const res = await api.deleteCategory(id);
      if (res.success) {
        setCategories(prev => prev.filter(c => c.id !== id));
      }
    } catch (err) {
      alert(err.message || 'Failed to delete category');
    }
  };

  const handleAddBrand = async (e) => {
    e.preventDefault();
    if (!brandName.trim()) return;
    try {
      const res = await api.createBrand({
        name: brandName.trim(),
        logo: brandLogo || 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=300'
      });
      if (res.success) {
        setBrandName('');
        setBrandLogo('');
        loadData();
      }
    } catch (err) {
      alert(err.message || 'Failed to add brand');
    }
  };

  const handleDeleteBrand = async (id) => {
    if (!window.confirm('Delete this brand?')) return;
    try {
      const res = await api.deleteBrand(id);
      if (res.success) {
        setBrands(prev => prev.filter(b => b.id !== id));
      }
    } catch (err) {
      alert(err.message || 'Failed to delete brand');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Taxonomy & Brands</h1>
        <p className="text-xs text-slate-500 mt-1">Organize your store by product categories and manufacturer brands</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Categories Section */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <FolderPlus className="w-4 h-4 text-purple-600" /> Add New Category
            </h2>
            <form onSubmit={handleAddCategory} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Category Name (e.g. Gaming Gear)"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
              <input
                type="text"
                placeholder="Description"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
              <input
                type="url"
                placeholder="Image Banner URL"
                value={catImage}
                onChange={(e) => setCatImage(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-colors"
              >
                Create Category
              </button>
            </form>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Existing Categories</h3>
            <div className="divide-y divide-slate-100">
              {categories.map((c) => (
                <div key={c.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <img src={c.image} alt="" className="w-8 h-8 rounded-lg object-cover" />
                    <div>
                      <span className="font-bold text-slate-800">{c.name}</span>
                      <span className="text-[10px] text-slate-400 block">{c.product_count || 0} products</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteCategory(c.id)}
                    className="text-slate-400 hover:text-rose-600 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Brands Section */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Tag className="w-4 h-4 text-purple-600" /> Add New Brand
            </h2>
            <form onSubmit={handleAddBrand} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Brand Name (e.g. Dell)"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
              <input
                type="url"
                placeholder="Logo Image URL"
                value={brandLogo}
                onChange={(e) => setBrandLogo(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-colors"
              >
                Create Brand
              </button>
            </form>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Existing Brands</h3>
            <div className="divide-y divide-slate-100">
              {brands.map((b) => (
                <div key={b.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <img src={b.logo} alt="" className="w-8 h-8 rounded-lg object-cover" />
                    <div>
                      <span className="font-bold text-slate-800">{b.name}</span>
                      <span className="text-[10px] text-slate-400 block">{b.product_count || 0} products</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteBrand(b.id)}
                    className="text-slate-400 hover:text-rose-600 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
