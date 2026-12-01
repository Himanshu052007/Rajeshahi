import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const slides = [
  {
    id: 1,
    title: 'The Royal Sherwani',
    subtitle: 'Wedding Collection 2026',
    description: 'Adorned with intricate zari work, our sherwanis bring out the groom in you.',
    cta: 'Explore Sherwanis',
    link: '/shop?category=Sherwani',
    bg: 'from-[#4A1128] to-[#6B1A3A]',
  },
  {
    id: 2,
    title: 'Kurta Elegance',
    subtitle: 'Festival & Casual Wear',
    description: 'Handcrafted kurtas for every occasion — from daily wear to festive celebrations.',
    cta: 'Shop Kurtas',
    link: '/shop?category=Kurta',
    bg: 'from-[#2C1A0E] to-[#5C3317]',
  },
  {
    id: 3,
    title: 'The Nehru Jacket',
    subtitle: 'Modern Ethnic Fusion',
    description: 'Timeless Nehru jackets that blend tradition with contemporary style.',
    cta: 'Discover Now',
    link: '/shop?category=Nehru Jacket',
    bg: 'from-[#0A2340] to-[#1A4A7A]',
  },
];

export default function HeroSection() {
  return (
    <section className="relative">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-[85vh] min-h-[500px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className={`h-full bg-gradient-to-br ${slide.bg} flex items-center relative overflow-hidden`}>
              {/* Decorative pattern overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />

              <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="max-w-2xl">
                  <p className="text-gold/80 text-sm tracking-[0.4em] uppercase mb-4 animate-pulse">
                    ✦ {slide.subtitle} ✦
                  </p>
                  <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-white/80 text-lg mb-8 leading-relaxed max-w-lg">
                    {slide.description}
                  </p>
                  <div className="flex gap-4 flex-wrap">
                    <Link to={slide.link} className="btn-primary">
                      {slide.cta}
                    </Link>
                    <Link to="/shop" className="btn-outline">
                      View All
                    </Link>
                  </div>
                </div>
              </div>

              {/* Gold decorative corner */}
              <div className="absolute bottom-0 right-0 w-64 h-64 opacity-20">
                <svg viewBox="0 0 200 200" className="w-full h-full text-gold fill-current">
                  <path d="M100,0 L200,100 L100,200 L0,100 Z" />
                </svg>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
