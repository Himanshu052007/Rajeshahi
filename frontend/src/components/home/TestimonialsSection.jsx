import { FiStar } from 'react-icons/fi';

const testimonials = [
  {
    id: 1,
    name: 'Rahul Sharma',
    location: 'Jalgaon',
    rating: 5,
    comment:
      'Bought a sherwani for my wedding from Rajeshahi. The quality and craftsmanship were absolutely outstanding. Got so many compliments!',
    occasion: 'Wedding',
  },
  {
    id: 2,
    name: 'Pradeep Patil',
    location: 'Aurangabad',
    rating: 5,
    comment:
      'The Nehru jacket I ordered fits perfectly. The fabric quality is premium and delivery was on time. Will definitely order again!',
    occasion: 'Festival',
  },
  {
    id: 3,
    name: 'Akash Deshmukh',
    location: 'Nashik',
    rating: 5,
    comment:
      'Best ethnic store I have visited. The collection is vast and the staff is very helpful. The kurta I bought looks royal!',
    occasion: 'Casual',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 bg-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-2">✦ Testimonials ✦</p>
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="ornament-line">
            <span className="h-px w-16 bg-gold/40" />
            <span className="text-gold text-xl">◆</span>
            <span className="h-px w-16 bg-gold/40" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-gold/20 p-6 hover:border-gold/50 transition-colors hover:shadow-lg"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <FiStar key={i} className="text-gold fill-current" size={16} />
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{t.comment}"</p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-maroon rounded-full flex items-center justify-center text-gold font-bold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-maroon text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.location} · {t.occasion}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
