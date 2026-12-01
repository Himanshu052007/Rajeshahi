import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft } from 'react-icons/fi';
import api from '../../api/axios';
import toast from 'react-hot-toast';
import useAuthStore from '../../store/authStore';

const CATEGORIES = ['Kurta', 'Sherwani', 'Nehru Jacket', 'Indo-Western', 'Dhoti', 'Pajama Set', 'Accessories', 'Wedding Collection'];
const FABRICS = ['Cotton', 'Silk', 'Linen', 'Rayon', 'Velvet', 'Brocade', 'Georgette', 'Blended'];
const OCCASIONS = ['Casual', 'Wedding', 'Festival', 'Party', 'Formal'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];

const emptyForm = {
  name: '', description: '', price: '', discountPrice: '', category: 'Kurta',
  fabric: 'Cotton', occasion: 'Casual', isFeatured: false, isNewArrival: false,
  isBestSeller: false, imageUrl: '', tags: '',
  sizes: SIZES.map(s => ({ size: s, stock: 0 })),
};

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const { isAdmin } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin()) { navigate('/'); return; }
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products?pageSize=100');
      setProducts(res.data.products);
    } catch { toast.error('Failed to load products'); }
    finally { setLoading(false); }
  };

  const handleSizeStock = (size, stock) => {
    setForm(prev => ({
      ...prev,
      sizes: prev.sizes.map(s => s.size === size ? { ...s, stock: Number(stock) } : s),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        discountPrice: Number(form.discountPrice) || 0,
        images: form.imageUrl ? [{ url: form.imageUrl, public_id: 'manual' }] : [],
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        sizes: form.sizes.filter(s => s.stock > 0),
      };
      delete payload.imageUrl;

      if (editId) {
        await api.put(`/products/${editId}`, payload);
        toast.success('Product updated!');
      } else {
        await api.post('/products', payload);
        toast.success('Product added!');
      }
      setShowForm(false);
      setEditId(null);
      setForm(emptyForm);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save product');
    } finally { setSaving(false); }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name, description: product.description,
      price: product.price, discountPrice: product.discountPrice || '',
      category: product.category, fabric: product.fabric || 'Cotton',
      occasion: product.occasion || 'Casual',
      isFeatured: product.isFeatured, isNewArrival: product.isNewArrival,
      isBestSeller: product.isBestSeller,
      imageUrl: product.images?.[0]?.url || '',
      tags: product.tags?.join(', ') || '',
      sizes: SIZES.map(s => {
        const found = product.sizes?.find(ps => ps.size === s);
        return { size: s, stock: found ? found.stock : 0 };
      }),
    });
    setEditId(product._id);
    setShowForm(true);
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product removed');
      fetchProducts();
    } catch { toast.error('Failed to remove'); }
  };

  return (
    <>
      <Helmet><title>Manage Products — Rajeshahi Admin</title></Helmet>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Link to="/admin" className="text-gold hover:text-maroon"><FiArrowLeft size={20} /></Link>
            <h1 className="text-2xl font-bold text-maroon">Manage Products</h1>
          </div>
          <button onClick={() => { setShowForm(!showForm); setEditId(null); setForm(emptyForm); }}
            className="flex items-center gap-2 bg-maroon text-gold px-4 py-2 text-sm font-bold tracking-widest uppercase hover:bg-maroon-dark transition-colors">
            <FiPlus size={16} /> Add Product
          </button>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div className="bg-cream border border-gold/30 p-6 mb-8">
            <h2 className="text-lg font-bold text-maroon mb-5">{editId ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Product Name *</label>
                  <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon"
                    placeholder="e.g. Royal Silk Sherwani" />
                </div>
                <div>
                  <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Image URL *</label>
                  <input required value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon"
                    placeholder="https://... (paste image link)" />
                </div>
              </div>

              {/* Image Preview */}
              {form.imageUrl && (
                <div className="w-24 h-32 overflow-hidden border border-gold/30">
                  <img src={form.imageUrl} alt="preview" className="w-full h-full object-cover"
                    onError={e => e.target.style.display = 'none'} />
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Description *</label>
                <textarea required rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                  className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon resize-none"
                  placeholder="Describe the product..." />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Price (₹) *</label>
                  <input required type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon" placeholder="1299" />
                </div>
                <div>
                  <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Discount Price (₹)</label>
                  <input type="number" value={form.discountPrice} onChange={e => setForm({ ...form, discountPrice: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon" placeholder="0 = no discount" />
                </div>
                <div>
                  <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Tags</label>
                  <input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon" placeholder="kurta, cotton, festive" />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Category *</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon">
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Fabric</label>
                  <select value={form.fabric} onChange={e => setForm({ ...form, fabric: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon">
                    {FABRICS.map(f => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Occasion</label>
                  <select value={form.occasion} onChange={e => setForm({ ...form, occasion: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon">
                    {OCCASIONS.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>

              {/* Sizes & Stock */}
              <div>
                <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-2">Sizes & Stock</label>
                <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
                  {form.sizes.map(({ size, stock }) => (
                    <div key={size} className="text-center">
                      <p className="text-xs font-bold text-maroon mb-1">{size}</p>
                      <input type="number" min="0" value={stock}
                        onChange={e => handleSizeStock(size, e.target.value)}
                        className="w-full border border-gray-200 px-2 py-1.5 text-sm text-center focus:outline-none focus:border-gold bg-white text-maroon" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Flags */}
              <div className="flex gap-6">
                {[['isFeatured', 'Featured'], ['isNewArrival', 'New Arrival'], ['isBestSeller', 'Best Seller']].map(([key, label]) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form[key]} onChange={e => setForm({ ...form, [key]: e.target.checked })} className="accent-maroon w-4 h-4" />
                    <span className="text-sm text-maroon font-semibold">{label}</span>
                  </label>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={saving}
                  className="bg-maroon text-gold px-8 py-2.5 text-sm font-bold tracking-widest uppercase hover:bg-maroon-dark transition-colors disabled:opacity-60">
                  {saving ? 'Saving...' : editId ? 'Update Product' : 'Add Product'}
                </button>
                <button type="button" onClick={() => { setShowForm(false); setEditId(null); setForm(emptyForm); }}
                  className="border border-maroon text-maroon px-6 py-2.5 text-sm font-bold tracking-widest uppercase hover:bg-cream transition-colors">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Products Table */}
        {loading ? (
          <div className="text-center py-12 text-gold">Loading products...</div>
        ) : (
          <div className="bg-white border border-gray-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-cream">
                <tr>
                  {['Image', 'Name', 'Category', 'Price', 'Stock', 'Flags', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-bold text-maroon tracking-widest uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product._id} className="border-t border-gray-50 hover:bg-cream/30">
                    <td className="px-4 py-3">
                      <div className="w-12 h-14 bg-gray-100 overflow-hidden">
                        {product.images?.[0] ? (
                          <img src={product.images[0].url} alt={product.name} className="w-full h-full object-cover" />
                        ) : <div className="w-full h-full flex items-center justify-center text-xl">👘</div>}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-maroon max-w-xs">
                      <p className="truncate">{product.name}</p>
                      <p className="text-xs text-gray-400">{product.fabric}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{product.category}</td>
                    <td className="px-4 py-3">
                      <p className="font-bold text-maroon">₹{product.price.toLocaleString('en-IN')}</p>
                      {product.discountPrice > 0 && <p className="text-xs text-green-600">↓ ₹{product.discountPrice.toLocaleString('en-IN')}</p>}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {product.sizes?.reduce((a, s) => a + s.stock, 0) || 0} units
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1">
                        {product.isFeatured && <span className="text-xs bg-gold/20 text-maroon px-1.5 py-0.5 rounded font-semibold w-fit">Featured</span>}
                        {product.isNewArrival && <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-semibold w-fit">New</span>}
                        {product.isBestSeller && <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-semibold w-fit">Bestseller</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(product)} className="text-blue-500 hover:text-blue-700 transition-colors"><FiEdit2 size={16} /></button>
                        <button onClick={() => handleDelete(product._id)} className="text-red-400 hover:text-red-600 transition-colors"><FiTrash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
