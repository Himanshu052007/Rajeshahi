import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiSearch, FiPhone } from 'react-icons/fi';
import useAuthStore from '../../store/authStore';
import useCartStore from '../../store/cartStore';

const categories = ['Kurta', 'Sherwani', 'Nehru Jacket', 'Indo-Western', 'Wedding Collection'];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, logout, isAdmin } = useAuthStore();
  const totalItems = useCartStore((s) => s.getTotalItems());
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Top bar */}
      <div className="bg-maroon text-gold text-xs py-2 px-4 text-center tracking-widest">
        <span className="flex items-center justify-center gap-2">
          <FiPhone size={12} />
          Free shipping on orders above ₹999 &nbsp;|&nbsp; 8149610530 / 9225297110
        </span>
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-lg' : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center leading-none">
            <span
              className="text-3xl font-bold text-maroon"
              style={{ fontFamily: 'Noto Serif Devanagari, serif' }}
            >
              राजेशाही
            </span>
            <span className="text-xs tracking-[0.3em] text-gold uppercase font-semibold">
              Tradition. Elegance. Royalty.
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-sm tracking-widest uppercase font-semibold transition-colors ${
                  isActive ? 'text-gold' : 'text-maroon hover:text-gold'
                }`
              }
            >
              Home
            </NavLink>

            {/* Shop Dropdown */}
            <div className="relative group">
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  `text-sm tracking-widest uppercase font-semibold transition-colors ${
                    isActive ? 'text-gold' : 'text-maroon hover:text-gold'
                  }`
                }
              >
                Shop
              </NavLink>
              <div className="absolute top-full left-0 mt-2 w-52 bg-white shadow-xl border-t-2 border-gold invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 z-50">
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    className="block px-4 py-2 text-sm text-maroon hover:bg-cream hover:text-gold tracking-wide"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-sm tracking-widest uppercase font-semibold transition-colors ${
                  isActive ? 'text-gold' : 'text-maroon hover:text-gold'
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-sm tracking-widest uppercase font-semibold transition-colors ${
                  isActive ? 'text-gold' : 'text-maroon hover:text-gold'
                }`
              }
            >
              Contact
            </NavLink>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-maroon hover:text-gold transition-colors"
              aria-label="Search"
            >
              <FiSearch size={20} />
            </button>

            <Link to="/cart" className="relative text-maroon hover:text-gold transition-colors" aria-label="Cart">
              <FiShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-maroon text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative group">
                <button className="text-maroon hover:text-gold transition-colors" aria-label="Account">
                  <FiUser size={20} />
                </button>
                <div className="absolute right-0 top-full mt-2 w-44 bg-white shadow-xl border-t-2 border-gold invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 z-50">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-xs text-gray-500">Signed in as</p>
                    <p className="text-sm font-semibold text-maroon truncate">{user.name}</p>
                  </div>
                  <Link to="/profile" className="block px-4 py-2 text-sm text-maroon hover:bg-cream hover:text-gold">
                    My Profile
                  </Link>
                  <Link to="/orders" className="block px-4 py-2 text-sm text-maroon hover:bg-cream hover:text-gold">
                    My Orders
                  </Link>
                  {isAdmin() && (
                    <Link to="/admin" className="block px-4 py-2 text-sm text-gold font-semibold hover:bg-cream">
                      Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-sm bg-maroon text-gold px-4 py-2 tracking-widest uppercase font-semibold hover:bg-maroon-dark transition-colors hidden md:block"
              >
                Login
              </Link>
            )}

            <button
              className="md:hidden text-maroon hover:text-gold"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="border-t border-gray-100 bg-cream px-4 py-3">
            <form onSubmit={handleSearch} className="max-w-xl mx-auto flex gap-2">
              <input
                type="text"
                placeholder="Search kurtas, sherwanis, jackets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 border border-gold bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold text-maroon"
                autoFocus
              />
              <button
                type="submit"
                className="bg-maroon text-gold px-6 py-2 text-sm font-semibold hover:bg-maroon-dark transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4">
            <div className="flex flex-col gap-3 pt-3">
              <Link to="/" className="text-sm tracking-widest uppercase font-semibold text-maroon py-2 border-b border-gray-100" onClick={() => setMenuOpen(false)}>Home</Link>
              <Link to="/shop" className="text-sm tracking-widest uppercase font-semibold text-maroon py-2 border-b border-gray-100" onClick={() => setMenuOpen(false)}>Shop</Link>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  to={`/shop?category=${encodeURIComponent(cat)}`}
                  className="text-xs tracking-wider text-gray-600 pl-4 py-1"
                  onClick={() => setMenuOpen(false)}
                >
                  — {cat}
                </Link>
              ))}
              <Link to="/about" className="text-sm tracking-widest uppercase font-semibold text-maroon py-2 border-b border-gray-100" onClick={() => setMenuOpen(false)}>About</Link>
              <Link to="/contact" className="text-sm tracking-widest uppercase font-semibold text-maroon py-2 border-b border-gray-100" onClick={() => setMenuOpen(false)}>Contact</Link>
              {!user && (
                <Link to="/login" className="btn-primary text-center mt-2" onClick={() => setMenuOpen(false)}>Login / Register</Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
