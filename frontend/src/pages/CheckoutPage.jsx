import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import api from '../api/axios';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';

export default function CheckoutPage() {
  const { items, getTotalAmount, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
  });

  const shippingPrice = getTotalAmount() >= 999 ? 0 : 99;
  const totalPrice = getTotalAmount() + shippingPrice;

  const handlePayment = async (e) => {
    e.preventDefault();
    if (items.length === 0) return toast.error('Your cart is empty');

    setLoading(true);
    try {
      // 1. Create Razorpay order
      const { data } = await api.post('/orders/create-razorpay-order', { amount: totalPrice });

      // 2. Open Razorpay checkout
      const options = {
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        name: 'Rajeshahi',
        description: 'Men\'s Ethnic Wear',
        order_id: data.orderId,
        handler: async (response) => {
          try {
            const orderItems = items.map((item) => ({
              product: item.product._id,
              name: item.product.name,
              image: item.product.images?.[0]?.url || '',
              price: item.price,
              size: item.size,
              quantity: item.quantity,
            }));

            const orderRes = await api.post('/orders', {
              orderItems,
              shippingAddress: address,
              paymentInfo: {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              itemsPrice: getTotalAmount(),
              shippingPrice,
              discountAmount: 0,
              totalPrice,
            });

            await clearCart();
            toast.success('Order placed successfully! 🎉');
            navigate(`/orders/${orderRes.data.order._id}`);
          } catch {
            toast.error('Order creation failed after payment');
          }
        },
        prefill: { name: user?.name, email: user?.email, contact: user?.phone },
        theme: { color: '#6B1A3A' },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', () => toast.error('Payment failed. Please try again.'));
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to initiate payment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Checkout — Rajeshahi</title>
      </Helmet>

      {/* Razorpay script */}
      <script src="https://checkout.razorpay.com/v1/checkout.js" />

      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-maroon mb-8">Checkout</h1>

        <form onSubmit={handlePayment}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Shipping Address */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-maroon mb-5 tracking-wide">Shipping Address</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 md:col-span-1">
                    <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Full Name *</label>
                    <input required value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })} className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold text-maroon" placeholder="Full name" />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Phone *</label>
                    <input required type="tel" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold text-maroon" placeholder="10-digit number" />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Address Line 1 *</label>
                    <input required value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold text-maroon" placeholder="House / Flat / Building No." />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Address Line 2</label>
                    <input value={address.line2} onChange={(e) => setAddress({ ...address, line2: e.target.value })} className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold text-maroon" placeholder="Area / Locality (optional)" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">City *</label>
                    <input required value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold text-maroon" placeholder="City" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">State *</label>
                    <input required value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold text-maroon" placeholder="State" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">PIN Code *</label>
                    <input required pattern="[0-9]{6}" value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold text-maroon" placeholder="6-digit PIN" />
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-cream border border-gold/20 p-6 sticky top-24">
                <h2 className="text-lg font-bold text-maroon mb-5">Order Summary</h2>
                <div className="space-y-3 mb-5">
                  {items.map((item) => (
                    <div key={item._id} className="flex justify-between text-sm">
                      <span className="text-gray-600 truncate flex-1">{item.product?.name} × {item.quantity}</span>
                      <span className="text-maroon font-semibold ml-2">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                  <div className="border-t border-gold/20 pt-3 space-y-2 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Shipping</span>
                      <span className={shippingPrice === 0 ? 'text-green-600 font-semibold' : ''}>{shippingPrice === 0 ? 'FREE' : `₹${shippingPrice}`}</span>
                    </div>
                    <div className="flex justify-between font-bold text-maroon text-base">
                      <span>Total</span>
                      <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-maroon text-gold py-3 font-bold tracking-widest uppercase text-sm hover:bg-maroon-dark transition-colors disabled:opacity-60"
                >
                  {loading ? 'Processing...' : `Pay ₹${totalPrice.toLocaleString('en-IN')}`}
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                  <span>🔒</span>
                  <span>Secured by Razorpay</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
