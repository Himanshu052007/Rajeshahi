import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiTrash2, FiShoppingBag, FiArrowLeft } from 'react-icons/fi';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';

export default function CartPage() {
  const { items, updateItem, removeItem, getTotalAmount } = useCartStore();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const navigate = useNavigate();

  if (!isAuthenticated()) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <FiShoppingBag size={60} className="text-gold mb-4" />
        <h2 className="text-2xl font-bold text-maroon mb-2">Your Cart Awaits</h2>
        <p className="text-gray-500 mb-6">Please login to view your cart</p>
        <Link to="/login" className="btn-primary">Login</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <FiShoppingBag size={60} className="text-gold mb-4" />
        <h2 className="text-2xl font-bold text-maroon mb-2">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-6">Discover our royal collection and add items to cart</p>
        <Link to="/shop" className="btn-primary">Shop Now</Link>
      </div>
    );
  }

  const shippingPrice = getTotalAmount() >= 999 ? 0 : 99;
  const totalAmount = getTotalAmount();
  const grandTotal = totalAmount + shippingPrice;

  return (
    <>
      <Helmet>
        <title>Your Cart — Rajeshahi</title>
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate(-1)} className="text-gold hover:text-maroon transition-colors">
            <FiArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold text-maroon">Your Cart ({items.length} items)</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item._id} className="flex gap-4 bg-white border border-gray-100 p-4 hover:border-gold/30 transition-colors">
                {/* Image */}
                <div className="w-24 h-32 bg-gray-100 shrink-0 overflow-hidden">
                  {item.product?.images?.[0] ? (
                    <img src={item.product.images[0].url} alt={item.product?.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl">👘</div>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1">
                  <Link
                    to={`/product/${item.product?.slug}`}
                    className="font-semibold text-maroon hover:text-gold transition-colors text-sm leading-tight block mb-1"
                  >
                    {item.product?.name}
                  </Link>
                  <p className="text-xs text-gray-400 mb-1">{item.product?.category}</p>
                  <p className="text-xs text-gray-500 mb-3">Size: <span className="font-semibold text-maroon">{item.size}</span></p>

                  <div className="flex items-center justify-between flex-wrap gap-3">
                    {/* Quantity */}
                    <div className="flex items-center border border-gray-200">
                      <button onClick={() => updateItem(item._id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-maroon hover:bg-cream transition-colors font-bold">−</button>
                      <span className="w-10 text-center text-sm font-semibold text-maroon">{item.quantity}</span>
                      <button onClick={() => updateItem(item._id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-maroon hover:bg-cream transition-colors font-bold">+</button>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-bold text-maroon">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                      <button onClick={() => removeItem(item._id)} className="text-red-400 hover:text-red-600 transition-colors">
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div>
            <div className="bg-cream border border-gold/20 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-maroon mb-5 tracking-wide">Order Summary</h2>
              <div className="space-y-3 text-sm mb-5">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className={shippingPrice === 0 ? 'text-green-600 font-semibold' : ''}>
                    {shippingPrice === 0 ? 'FREE' : `₹${shippingPrice}`}
                  </span>
                </div>
                {shippingPrice > 0 && (
                  <p className="text-xs text-gray-400">Add ₹{(999 - totalAmount).toLocaleString('en-IN')} more for free shipping</p>
                )}
                <div className="border-t border-gold/20 pt-3 flex justify-between font-bold text-maroon text-base">
                  <span>Total</span>
                  <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full block text-center bg-maroon text-gold py-3 font-bold tracking-widest uppercase text-sm hover:bg-maroon-dark transition-colors"
              >
                Proceed to Checkout
              </Link>

              <Link to="/shop" className="block text-center mt-3 text-sm text-gold hover:text-maroon transition-colors">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
