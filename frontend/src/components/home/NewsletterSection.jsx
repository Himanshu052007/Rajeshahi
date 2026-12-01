import { useState } from 'react';
import toast from 'react-hot-toast';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast.success('Thank you for subscribing!');
      setEmail('');
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <p className="text-gold text-sm tracking-[0.4em] uppercase mb-2">✦ Stay Updated ✦</p>
        <h2 className="text-3xl font-bold text-maroon mb-3">Join the Royal Circle</h2>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          Subscribe to receive exclusive offers, new collection alerts, and styling tips delivered
          to your inbox.
        </p>
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="flex-1 border border-gold/40 px-4 py-3 text-sm focus:outline-none focus:border-gold text-maroon"
          />
          <button type="submit" className="bg-maroon text-gold px-6 py-3 text-sm font-semibold tracking-widest uppercase hover:bg-maroon-dark transition-colors whitespace-nowrap">
            Subscribe
          </button>
        </form>
        <p className="text-xs text-gray-400 mt-3">No spam. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
