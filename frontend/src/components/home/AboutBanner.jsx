import { Link } from 'react-router-dom';

export default function AboutBanner() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#4A1128] to-[#6B1A3A] relative overflow-hidden">
      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23C9A84C' fill-opacity='0.4' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <p className="text-gold/80 text-sm tracking-[0.4em] uppercase mb-3">✦ Our Story ✦</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Where Tradition<br />Meets Royalty
            </h2>
            <div className="h-px w-20 bg-gold mb-6" />
            <p className="text-white/80 text-base leading-relaxed mb-4">
              Rajeshahi was born from a passion for preserving the grandeur of Indian men's ethnic
              wear. Located in the heart of Jalgaon, we bring you handcrafted ensembles that
              celebrate India's rich textile heritage.
            </p>
            <p className="text-white/80 text-base leading-relaxed mb-8">
              From exquisite wedding sherwanis to everyday kurtas, every piece at Rajeshahi is
              curated to make you feel like royalty — because that's what you deserve.
            </p>
            <div className="flex gap-8 mb-8">
              <div>
                <p className="text-3xl font-bold text-gold">500+</p>
                <p className="text-white/60 text-sm tracking-wider">Products</p>
              </div>
              <div className="border-l border-gold/30 pl-8">
                <p className="text-3xl font-bold text-gold">1000+</p>
                <p className="text-white/60 text-sm tracking-wider">Happy Customers</p>
              </div>
              <div className="border-l border-gold/30 pl-8">
                <p className="text-3xl font-bold text-gold">10+</p>
                <p className="text-white/60 text-sm tracking-wider">Years Legacy</p>
              </div>
            </div>
            <Link to="/about" className="btn-primary">
              Read Our Story
            </Link>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 gap-4">
            {[
              { title: 'Tradition', desc: 'Rooted in centuries of Indian craftsmanship and textile artistry.' },
              { title: 'Elegance', desc: 'Every stitch, every fabric selected for its grace and refinement.' },
              { title: 'Royalty', desc: 'Dressed to make you feel like the king you are, every single day.' },
            ].map((val) => (
              <div key={val.title} className="border border-gold/30 p-6 hover:border-gold transition-colors bg-white/5">
                <h3 className="text-gold text-lg font-bold tracking-widest uppercase mb-2">
                  {val.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
