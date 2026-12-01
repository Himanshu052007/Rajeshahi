import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import ProductCard from '../product/ProductCard';

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('featured');

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/products/featured');
        setProducts(res.data);
      } catch {
        // Use empty array if API not ready yet
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const displayProducts =
    activeTab === 'featured'
      ? products.featured
      : activeTab === 'new'
      ? products.newArrivals
      : products.bestSellers;

  const tabs = [
    { id: 'featured', label: 'Featured' },
    { id: 'new', label: 'New Arrivals' },
    { id: 'best', label: 'Best Sellers' },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-2">✦ Handpicked ✦</p>
          <h2 className="section-title">Our Products</h2>
          <div className="ornament-line">
            <span className="h-px w-16 bg-gold/40" />
            <span className="text-gold text-xl">◆</span>
            <span className="h-px w-16 bg-gold/40" />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 text-sm tracking-widest uppercase font-semibold border transition-all ${
                activeTab === tab.id
                  ? 'bg-maroon text-gold border-maroon'
                  : 'bg-white text-maroon border-maroon hover:bg-cream'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 aspect-[3/4] rounded-sm mb-3" />
                <div className="bg-gray-200 h-4 rounded mb-2" />
                <div className="bg-gray-200 h-4 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : displayProducts?.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg mb-4">Products coming soon...</p>
            <Link to="/shop" className="btn-primary">
              Browse All
            </Link>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/shop" className="btn-outline">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
