import { Link } from 'react-router-dom';

const categories = [
  { name: 'Kurta', icon: '👘', desc: 'Casual & Festive', color: 'from-amber-800 to-amber-600' },
  { name: 'Sherwani', icon: '🤵', desc: 'Wedding Royalty', color: 'from-[#4A1128] to-[#6B1A3A]' },
  { name: 'Nehru Jacket', icon: '🧥', desc: 'Modern Classic', color: 'from-slate-700 to-slate-500' },
  { name: 'Indo-Western', icon: '✨', desc: 'Fusion Style', color: 'from-emerald-800 to-emerald-600' },
  { name: 'Wedding Collection', icon: '💍', desc: 'Complete Bridal Wear', color: 'from-rose-800 to-rose-600' },
  { name: 'Accessories', icon: '🎀', desc: 'Complete the Look', color: 'from-yellow-700 to-yellow-500' },
];

export default function CategorySection() {
  return (
    <section className="py-16 bg-cream">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-12">
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-2">✦ Explore ✦</p>
          <h2 className="section-title">Our Collections</h2>
          <div className="ornament-line">
            <span className="h-px w-16 bg-gold/40" />
            <span className="text-gold text-xl">◆</span>
            <span className="h-px w-16 bg-gold/40" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group text-center"
            >
              <div
                className={`bg-gradient-to-br ${cat.color} aspect-square rounded-sm flex flex-col items-center justify-center p-4 mb-3 group-hover:scale-105 transition-transform duration-300 shadow-md`}
              >
                <span className="text-4xl mb-2">{cat.icon}</span>
                <span className="text-white text-xs font-bold tracking-widest uppercase">
                  {cat.name}
                </span>
              </div>
              <p className="text-xs text-gray-500 tracking-wider">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
