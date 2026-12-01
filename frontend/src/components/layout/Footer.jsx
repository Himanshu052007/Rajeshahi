import { Link } from 'react-router-dom';
import { FiMapPin, FiPhone, FiMail, FiInstagram, FiFacebook } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-maroon-dark text-gold">
      {/* Top ornament */}
      <div className="border-b border-gold/30 py-4 text-center">
        <p className="text-sm tracking-[0.4em] uppercase opacity-80">
          ✦ Tradition. Elegance. Royalty. ✦
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="lg:col-span-1">
          <h3
            className="text-4xl font-bold mb-2"
            style={{ fontFamily: 'Noto Serif Devanagari, serif' }}
          >
            राजेशाही
          </h3>
          <p className="text-xs tracking-[0.3em] mb-4 text-gold/80">MEN'S ETHNIC STORE</p>
          <p className="text-sm text-gold/70 leading-relaxed">
            Celebrating the timeless elegance of Indian men's ethnic wear. Crafted with tradition,
            worn with royalty.
          </p>
          <div className="flex gap-3 mt-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 border border-gold/50 flex items-center justify-center hover:bg-gold hover:text-maroon transition-colors rounded-sm"
              aria-label="Instagram"
            >
              <FiInstagram size={16} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 border border-gold/50 flex items-center justify-center hover:bg-gold hover:text-maroon transition-colors rounded-sm"
              aria-label="Facebook"
            >
              <FiFacebook size={16} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm tracking-widest uppercase font-bold mb-5 border-b border-gold/30 pb-2">
            Quick Links
          </h4>
          <ul className="space-y-2">
            {[
              { label: 'Home', path: '/' },
              { label: 'Shop All', path: '/shop' },
              { label: 'About Us', path: '/about' },
              { label: 'Contact', path: '/contact' },
              { label: 'My Orders', path: '/orders' },
            ].map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-sm text-gold/70 hover:text-gold transition-colors tracking-wide"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-sm tracking-widest uppercase font-bold mb-5 border-b border-gold/30 pb-2">
            Collections
          </h4>
          <ul className="space-y-2">
            {['Kurta', 'Sherwani', 'Nehru Jacket', 'Indo-Western', 'Wedding Collection', 'Accessories'].map(
              (cat) => (
                <li key={cat}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    className="text-sm text-gold/70 hover:text-gold transition-colors tracking-wide"
                  >
                    {cat}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-sm tracking-widest uppercase font-bold mb-5 border-b border-gold/30 pb-2">
            Visit Us
          </h4>
          <ul className="space-y-3">
            <li className="flex gap-3 text-sm text-gold/70">
              <FiMapPin className="shrink-0 mt-0.5 text-gold" size={16} />
              <span>
                Shop No.1, Nikita Apartment,<br />
                Opp. Hans Handloom,<br />
                Baliram Peth, Jalgaon
              </span>
            </li>
            <li className="flex items-center gap-3 text-sm text-gold/70">
              <FiPhone className="shrink-0 text-gold" size={16} />
              <div>
                <a href="tel:8149610530" className="hover:text-gold block transition-colors">8149610530</a>
                <a href="tel:9225297110" className="hover:text-gold block transition-colors">9225297110</a>
              </div>
            </li>
            <li className="flex items-center gap-3 text-sm text-gold/70">
              <FiMail className="shrink-0 text-gold" size={16} />
              <a href="mailto:info@rajeshahi.com" className="hover:text-gold transition-colors">
                info@rajeshahi.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gold/20 py-4 text-center">
        <p className="text-xs text-gold/50 tracking-widest">
          © {new Date().getFullYear()} RAJESHAHI MEN'S ETHNIC STORE. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
