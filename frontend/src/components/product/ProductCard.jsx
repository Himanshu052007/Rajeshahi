import { Link } from 'react-router-dom';
import { FiHeart, FiStar, FiShoppingCart } from 'react-icons/fi';
import useCartStore from '../../store/cartStore';
import useAuthStore from '../../store/authStore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const addToCart = useCartStore((s) => s.addToCart);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const navigate = useNavigate();

  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const discount =
    product.discountPrice > 0
      ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
      : 0;

  const handleQuickAdd = async (e) => {
    e.preventDefault();
    if (!isAuthenticated()) {
      toast.error('Please login to add to cart');
      navigate('/login');
      return;
    }
    // Quick add with first available size
    const availableSize = product.sizes?.find((s) => s.stock > 0);
    if (!availableSize) {
      toast.error('Out of stock');
      return;
    }
    await addToCart(product._id, availableSize.size, 1);
  };

  return (
    <div className="group relative">
      <Link to={`/product/${product.slug}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[3/4] bg-gray-100 mb-3">
          {product.images?.[0] ? (
            <img
              src={product.images[0].url}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-maroon/20 to-gold/20 flex items-center justify-center">
              <span className="text-5xl opacity-30">👘</span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNewArrival && (
              <span className="bg-green-600 text-white text-xs px-2 py-0.5 font-semibold tracking-wider">
                NEW
              </span>
            )}
            {discount > 0 && (
              <span className="bg-red-600 text-white text-xs px-2 py-0.5 font-semibold">
                -{discount}%
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-gold text-maroon text-xs px-2 py-0.5 font-semibold tracking-wider">
                BESTSELLER
              </span>
            )}
          </div>

          {/* Quick actions */}
          <div className="absolute bottom-0 left-0 right-0 bg-maroon/90 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-4">
            <button
              onClick={handleQuickAdd}
              className="flex items-center gap-2 text-gold text-xs font-semibold tracking-widest uppercase hover:text-white transition-colors"
            >
              <FiShoppingCart size={14} />
              Quick Add
            </button>
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-xs text-gold tracking-widest uppercase mb-1">{product.category}</p>
          <h3 className="text-sm font-semibold text-maroon leading-tight mb-1 line-clamp-2 group-hover:text-gold transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          {product.numReviews > 0 && (
            <div className="flex items-center gap-1 mb-1">
              <FiStar className="text-gold fill-current" size={12} />
              <span className="text-xs text-gray-500">
                {product.rating.toFixed(1)} ({product.numReviews})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-maroon font-bold">₹{price.toLocaleString('en-IN')}</span>
            {discount > 0 && (
              <span className="text-gray-400 text-xs line-through">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
