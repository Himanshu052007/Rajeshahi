import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FiMapPin, FiPhone, FiMail, FiSend, FiClock } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success('Message sent! We will get back to you shortly.');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setLoading(false);
    }, 1500);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us — Rajeshahi</title>
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#4A1128] to-[#6B1A3A] py-16 text-center">
        <p className="text-gold/80 text-sm tracking-[0.4em] uppercase mb-3">✦ Reach Out ✦</p>
        <h1 className="text-4xl font-bold text-white">Contact Us</h1>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <h2 className="text-2xl font-bold text-maroon mb-6">Get in Touch</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We'd love to hear from you. Whether you have a question about our products, need
              styling advice, or want to place a custom order — we're here for you.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: FiMapPin,
                  title: 'Store Address',
                  content: 'Shop No.1, Nikita Apartment, Opp. Hans Handloom, Baliram Peth, Jalgaon',
                },
                {
                  icon: FiPhone,
                  title: 'Phone',
                  content: '8149610530 / 9225297110',
                  link: 'tel:8149610530',
                },
                {
                  icon: FiMail,
                  title: 'Email',
                  content: 'info@rajeshahi.com',
                  link: 'mailto:info@rajeshahi.com',
                },
                {
                  icon: FiClock,
                  title: 'Store Hours',
                  content: 'Mon – Sat: 10 AM – 9 PM | Sun: 11 AM – 7 PM',
                },
              ].map(({ icon: Icon, title, content, link }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-10 h-10 bg-cream border border-gold/30 flex items-center justify-center shrink-0">
                    <Icon className="text-gold" size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-maroon tracking-widest uppercase mb-1">{title}</p>
                    {link ? (
                      <a href={link} className="text-sm text-gray-600 hover:text-gold transition-colors">{content}</a>
                    ) : (
                      <p className="text-sm text-gray-600">{content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-cream border border-gold/20 p-8">
            <h2 className="text-xl font-bold text-maroon mb-6 tracking-wide">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-maroon font-bold tracking-widest uppercase block mb-1">Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-xs text-maroon font-bold tracking-widest uppercase block mb-1">Phone</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon"
                    placeholder="Phone number"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-maroon font-bold tracking-widest uppercase block mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="text-xs text-maroon font-bold tracking-widest uppercase block mb-1">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label className="text-xs text-maroon font-bold tracking-widest uppercase block mb-1">Message *</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-gold bg-white text-maroon resize-none"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-maroon text-gold py-3 font-bold tracking-widest uppercase text-sm hover:bg-maroon-dark transition-colors disabled:opacity-60"
              >
                <FiSend size={16} />
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
