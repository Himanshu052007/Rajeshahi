import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FiMapPin, FiPhone, FiClock } from 'react-icons/fi';

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us — Rajeshahi Men's Ethnic Store</title>
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#4A1128] to-[#6B1A3A] py-20 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative z-10">
          <p className="text-gold/80 text-sm tracking-[0.4em] uppercase mb-4">✦ Our Story ✦</p>
          <h1
            className="text-6xl font-bold text-white mb-3"
            style={{ fontFamily: 'Noto Serif Devanagari, serif' }}
          >
            राजेशाही
          </h1>
          <p className="text-gold tracking-[0.4em] text-sm uppercase">
            TRADITION. ELEGANCE. ROYALTY.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-maroon mb-4">About Rajeshahi</h2>
            <div className="ornament-line">
              <span className="h-px w-16 bg-gold/40" />
              <span className="text-gold text-xl">◆</span>
              <span className="h-px w-16 bg-gold/40" />
            </div>
          </div>

          <div className="prose max-w-none text-gray-600 leading-relaxed space-y-5 text-base">
            <p>
              <strong className="text-maroon">Rajeshahi</strong> is more than just a men's ethnic
              store — it is a celebration of India's magnificent textile heritage and the timeless
              artistry of its craftsmen. Founded with a vision to make premium ethnic wear accessible
              to every man, Rajeshahi has grown into a trusted name in Jalgaon and beyond.
            </p>
            <p>
              Our store is built on three pillars — <strong className="text-maroon">Tradition</strong>,
              which anchors us to the centuries-old craft of Indian weaving and embroidery;
              <strong className="text-maroon"> Elegance</strong>, which guides our curation of only the
              finest fabrics and designs; and <strong className="text-maroon">Royalty</strong>, our
              promise that every man who wears Rajeshahi should feel like a king.
            </p>
            <p>
              From handloom kurtas perfect for everyday festivity to opulent wedding sherwanis
              adorned with intricate zari and embroidery, every piece in our collection is carefully
              selected. We work directly with skilled artisans and weavers to bring you authentic
              craftsmanship at honest prices.
            </p>
            <p>
              Whether you are dressing for a wedding, a festival, or simply want to embrace the
              grace of Indian ethnic fashion, Rajeshahi is your destination. Visit us at our store
              in Baliram Peth, Jalgaon, or shop online — the experience of royalty is now just a
              click away.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-cream">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Values</h2>
            <div className="ornament-line">
              <span className="h-px w-16 bg-gold/40" />
              <span className="text-gold text-xl">◆</span>
              <span className="h-px w-16 bg-gold/40" />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Tradition',
                icon: '🏛️',
                desc: 'We honour centuries of Indian craftsmanship. Every fabric, every pattern, every stitch carries the soul of a tradition passed down through generations.',
              },
              {
                title: 'Elegance',
                icon: '✨',
                desc: 'We believe true elegance is effortless. Our collections are curated to offer grace, poise, and refined style for every man, every occasion.',
              },
              {
                title: 'Royalty',
                icon: '👑',
                desc: 'You are royalty. Our designs are crafted to remind you of that — to make you stand taller, feel grander, and walk with the confidence of a king.',
              },
            ].map((val) => (
              <div key={val.title} className="text-center bg-white p-8 border border-gold/20 hover:border-gold transition-colors hover:shadow-lg">
                <div className="text-5xl mb-4">{val.icon}</div>
                <h3 className="text-xl font-bold text-maroon mb-3 tracking-widest uppercase">{val.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Info */}
      <section className="py-16 bg-gradient-to-br from-[#4A1128] to-[#6B1A3A]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gold/80 text-sm tracking-[0.4em] uppercase mb-3">✦ Find Us ✦</p>
          <h2 className="text-3xl font-bold text-white mb-10">Visit Our Store</h2>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              {
                icon: FiMapPin,
                title: 'Address',
                info: 'Shop No.1, Nikita Apartment, Opp. Hans Handloom, Baliram Peth, Jalgaon',
              },
              {
                icon: FiPhone,
                title: 'Phone',
                info: '8149610530\n9225297110',
              },
              {
                icon: FiClock,
                title: 'Hours',
                info: 'Mon – Sat: 10 AM – 9 PM\nSunday: 11 AM – 7 PM',
              },
            ].map(({ icon: Icon, title, info }) => (
              <div key={title} className="border border-gold/30 p-6 hover:border-gold transition-colors">
                <Icon className="text-gold mx-auto mb-3" size={28} />
                <h3 className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{title}</h3>
                <p className="text-white/70 text-sm whitespace-pre-line">{info}</p>
              </div>
            ))}
          </div>

          <Link to="/contact" className="btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-2">✦ The Team ✦</p>
          <h2 className="section-title mb-4">The Faces Behind Rajeshahi</h2>
          <div className="ornament-line mb-10">
            <span className="h-px w-16 bg-gold/40" />
            <span className="text-gold text-xl">◆</span>
            <span className="h-px w-16 bg-gold/40" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Mr. Ajay Shamrao Patil', role: 'Founder & Director' },
              { name: 'Mr. Ankit Rajendra Birla', role: 'Co-Founder & Operations' },
              { name: 'Mr. Nikhil Chandrakant Pawar', role: 'Co-Founder & Design' },
            ].map((person) => (
              <div key={person.name} className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-maroon to-maroon-dark flex items-center justify-center text-gold text-2xl font-bold mx-auto mb-4">
                  {person.name.charAt(4)}
                </div>
                <h3 className="font-bold text-maroon">{person.name}</h3>
                <p className="text-sm text-gold tracking-wider">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
