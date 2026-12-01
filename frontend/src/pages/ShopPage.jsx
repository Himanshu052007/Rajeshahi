import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiFilter, FiX, FiChevronDown } from 'react-icons/fi';
import api from '../api/axios';
import ProductCard from '../components/product/ProductCard';

const categories = ['Kurta', 'Sherwani', 'Nehru Jacket', 'Indo-Western', 'Dhoti', 'Pajama Set', 'Accessories', 'Wedding Collection'];
const occasions = ['Casual', 'Wedding', 'Festival', 'Party', 'Formal'];
const fabrics = ['Cotton', 'Silk', 'Linen', 'Rayon', 'Velvet', 'Brocade', 'Georgette', 'Blended'];
const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    occasion: searchParams.get('occasion') || '',
    fabric: searchParams.get('fabric') || '',
    sort: searchParams.get('sort') || 'newest',
    search: searchParams.get('search') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
  });

  useEffect(() => {
    fetchProducts();
  }, [filters, page]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = { page, pageSize: 12, ...filters };
      Object.keys(params).forEach((k) => !params[k] && delete params[k]);
      const res = await api.get('/products', { params });
      setProducts(res.data.products);
      setTotalProducts(res.data.total);
      setTotalPages(res.data.pages);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({ category: '', occasion: '', fabric: '', sort: 'newest', search: '', minPrice: '', maxPrice: '' });
    setPage(1);
  };

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="text-sm font-bold text-maroon tracking-widest uppercase mb-3">Category</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="category" value="" checked={!filters.category} onChange={() => updateFilter('category', '')} className="accent-maroon" />
            <span className="text-sm text-gray-600">All</span>
          </label>
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="category" value={cat} checked={filters.category === cat} onChange={() => updateFilter('category', cat)} className="accent-maroon" />
              <span className="text-sm text-gray-600">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Occasion */}
      <div>
        <h3 className="text-sm font-bold text-maroon tracking-widest uppercase mb-3">Occasion</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="occasion" value="" checked={!filters.occasion} onChange={() => updateFilter('occasion', '')} className="accent-maroon" />
            <span className="text-sm text-gray-600">All</span>
          </label>
          {occasions.map((occ) => (
            <label key={occ} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="occasion" value={occ} checked={filters.occasion === occ} onChange={() => updateFilter('occasion', occ)} className="accent-maroon" />
              <span className="text-sm text-gray-600">{occ}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-sm font-bold text-maroon tracking-widest uppercase mb-3">Price Range</h3>
        <div className="flex gap-2">
          <input type="number" placeholder="Min ₹" value={filters.minPrice} onChange={(e) => updateFilter('minPrice', e.target.value)} className="w-full border border-gray-200 px-2 py-1.5 text-sm focus:outline-none focus:border-gold" />
          <input type="number" placeholder="Max ₹" value={filters.maxPrice} onChange={(e) => updateFilter('maxPrice', e.target.value)} className="w-full border border-gray-200 px-2 py-1.5 text-sm focus:outline-none focus:border-gold" />
        </div>
      </div>

      {/* Fabric */}
      <div>
        <h3 className="text-sm font-bold text-maroon tracking-widest uppercase mb-3">Fabric</h3>
        <div className="space-y-2">
          {fabrics.map((fab) => (
            <label key={fab} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={filters.fabric === fab} onChange={(e) => updateFilter('fabric', e.target.checked ? fab : '')} className="accent-maroon" />
              <span className="text-sm text-gray-600">{fab}</span>
            </label>
          ))}
        </div>
      </div>

      <button onClick={clearFilters} className="w-full border border-maroon text-maroon py-2 text-sm tracking-widest uppercase hover:bg-maroon hover:text-gold transition-colors">
        Clear All Filters
      </button>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Shop Men's Ethnic Wear — Rajeshahi</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-maroon mb-1">
            {filters.category || 'All Products'}
          </h1>
          <p className="text-gray-500 text-sm">{totalProducts} products found</p>
        </div>

        <div className="flex gap-8">
          {/* Sidebar — Desktop */}
          <aside className="hidden lg:block w-56 shrink-0">
            <FilterSidebar />
          </aside>

          {/* Main */}
          <div className="flex-1">
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <button
                className="lg:hidden flex items-center gap-2 border border-maroon text-maroon px-4 py-2 text-sm"
                onClick={() => setFilterOpen(true)}
              >
                <FiFilter size={16} /> Filters
              </button>

              <select
                value={filters.sort}
                onChange={(e) => updateFilter('sort', e.target.value)}
                className="border border-gray-200 px-3 py-2 text-sm text-maroon focus:outline-none focus:border-gold ml-auto"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Products */}
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-200 aspect-[3/4] mb-3" />
                    <div className="bg-gray-200 h-4 mb-2" />
                    <div className="bg-gray-200 h-4 w-2/3" />
                  </div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center gap-2 mt-10">
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setPage(i + 1)}
                        className={`w-10 h-10 text-sm font-semibold border transition-colors ${
                          page === i + 1
                            ? 'bg-maroon text-gold border-maroon'
                            : 'border-gray-300 text-maroon hover:border-gold'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <p className="text-5xl mb-4">🔍</p>
                <p className="text-gray-500 text-lg">No products found</p>
                <button onClick={clearFilters} className="mt-4 btn-primary">Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {filterOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="bg-black/50 flex-1" onClick={() => setFilterOpen(false)} />
          <div className="bg-white w-72 p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-maroon tracking-widest">FILTERS</h2>
              <button onClick={() => setFilterOpen(false)}><FiX size={20} /></button>
            </div>
            <FilterSidebar />
          </div>
        </div>
      )}
    </>
  );
}
