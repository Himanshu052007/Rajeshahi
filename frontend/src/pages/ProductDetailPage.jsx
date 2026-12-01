import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiStar, FiShoppingCart, FiTruck, FiShield, FiRotateCcw } from 'react-icons/fi';
import api from '../api/axios';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const addToCart = useCartStore((s) => s.addToCart);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${slug}`);
        setProduct(res.data.product);
      } catch {
        navigate('/shop');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  const handleAddToCart = async () => {
    if (!isAuthenticated()) {
      toast.error('Please login to add to cart');
      navigate('/login');
      return;
    }
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    await addToCart(product._id, selectedSize, quantity);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-[3/4] bg-gray-200" />
          <div className="space-y-4">
            <div className="h-8 bg-gray-200" />
            <div className="h-6 bg-gray-200 w-1/2" />
            <div className="h-20 bg-gray-200" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const discount =
    product.discountPrice > 0
      ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
      : 0;

  return (
    <>
      <Helmet>
        <title>{product.name} — Rajeshahi</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-gray-400 mb-6 tracking-wider">
          <span className="hover:text-gold cursor-pointer" onClick={() => navigate('/')}>Home</span>
          <span className="mx-2">/</span>
          <span className="hover:text-gold cursor-pointer" onClick={() => navigate('/shop')}>Shop</span>
          <span className="mx-2">/</span>
          <span className="text-maroon">{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="aspect-[3/4] bg-gray-100 mb-3 overflow-hidden">
              {product.images?.[selectedImage] ? (
                <img
                  src={product.images[selectedImage].url}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-maroon/20 to-gold/20 flex items-center justify-center">
                  <span className="text-8xl opacity-30">👘</span>
                </div>
              )}
            </div>
            {product.images?.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-20 overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? 'border-gold' : 'border-transparent'
                    }`}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <p className="text-gold text-xs tracking-widest uppercase mb-2">{product.category}</p>
            <h1 className="text-3xl font-bold text-maroon mb-3">{product.name}</h1>

            {/* Rating */}
            {product.numReviews > 0 && (
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    size={16}
                    className={i < Math.round(product.rating) ? 'text-gold fill-current' : 'text-gray-300'}
                  />
                ))}
                <span className="text-sm text-gray-500">({product.numReviews} reviews)</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-maroon">₹{price.toLocaleString('en-IN')}</span>
              {discount > 0 && (
                <>
                  <span className="text-lg text-gray-400 line-through">₹{product.price.toLocaleString('en-IN')}</span>
                  <span className="bg-red-100 text-red-600 text-sm px-2 py-0.5 font-semibold">{discount}% OFF</span>
                </>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            {/* Size Selection */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-maroon tracking-widest uppercase mb-3">
                Select Size
              </h3>
              <div className="flex gap-2 flex-wrap">
                {product.sizes?.map(({ size, stock }) => (
                  <button
                    key={size}
                    disabled={stock === 0}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border text-sm font-semibold transition-all ${
                      stock === 0
                        ? 'border-gray-200 text-gray-300 cursor-not-allowed line-through'
                        : selectedSize === size
                        ? 'border-maroon bg-maroon text-gold'
                        : 'border-gray-300 text-maroon hover:border-gold'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-maroon tracking-widest uppercase mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-gray-300 text-maroon hover:border-gold text-lg font-bold"
                >
                  −
                </button>
                <span className="w-12 text-center font-semibold text-maroon">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-gray-300 text-maroon hover:border-gold text-lg font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-3 bg-maroon text-gold py-4 font-bold tracking-widest uppercase text-sm hover:bg-maroon-dark transition-colors mb-4"
            >
              <FiShoppingCart size={18} />
              Add to Cart
            </button>

            {/* Product details */}
            <div className="border-t border-gray-100 pt-6 space-y-2">
              {product.fabric && (
                <p className="text-sm text-gray-600"><span className="font-semibold text-maroon">Fabric:</span> {product.fabric}</p>
              )}
              {product.occasion && (
                <p className="text-sm text-gray-600"><span className="font-semibold text-maroon">Occasion:</span> {product.occasion}</p>
              )}
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
              {[
                { icon: FiTruck, label: 'Free Shipping', sub: 'Above ₹999' },
                { icon: FiShield, label: 'Secure Payment', sub: 'Razorpay' },
                { icon: FiRotateCcw, label: 'Easy Returns', sub: '7 Days' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center">
                  <Icon className="text-gold mx-auto mb-1" size={20} />
                  <p className="text-xs font-semibold text-maroon">{label}</p>
                  <p className="text-xs text-gray-400">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        {product.reviews?.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-maroon mb-8 pb-4 border-b border-gold/20">
              Customer Reviews ({product.numReviews})
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {product.reviews.map((review) => (
                <div key={review._id} className="border border-gray-100 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        size={14}
                        className={i < review.rating ? 'text-gold fill-current' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm mb-3 italic">"{review.comment}"</p>
                  <p className="text-sm font-semibold text-maroon">{review.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
